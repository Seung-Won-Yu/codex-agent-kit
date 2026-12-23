"""Offline regression tests for the kit's active behavior and update path."""
import hashlib
import importlib.util
import json
import os
import re
from pathlib import Path
import subprocess
import tempfile
import unittest
from unittest.mock import patch

import yaml

ROOT = Path(__file__).resolve().parents[1]


def load(path):
    spec = importlib.util.spec_from_file_location("module", ROOT / path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


audit = load("skills/routing-doctor/scripts/audit_routing.py")
specialists = load("scripts/install-specialists.py")


class KitTests(unittest.TestCase):
    def test_catalog(self):
        cases = audit.load_cases()
        self.assertEqual(105, len(cases))
        self.assertEqual(39, len({c["primary"] for c in cases[66:]}))
        locked = json.loads(specialists.LOCK.read_text())
        groups = {n:v["group"] for n,v in locked.items() if v.get("group")}
        self.assertEqual(len(groups), 25)
        for name, group in groups.items():
            self.assertIn(group, specialists.GROUPS)
            self.assertTrue(locked[name]["ko"])
            self.assertTrue(locked[name]["guide"])
            self.assertTrue(locked[name]["description"])
            self.assertTrue(locked[name]["stars"] > 0)
        self.assertEqual(set(groups.values()), specialists.GROUPS)
        names = re.findall(r'name: "([^"]+)"', (ROOT/"assets/skills.js").read_text())
        actual = {p.parent.name for d in ("skills", "skill-packs", "_profile/skills") for p in (ROOT/d).rglob("SKILL.md")}
        self.assertCountEqual(names, actual | set(locked))
        self.assertEqual(len(names), 122)
        self.assertEqual(set(locked), set(groups) | {c["primary"] for c in cases[99:]} | set(specialists.FOCUS))
        self.assertFalse((ROOT / "skills/design-flow").exists())
        for spec in locked.values():
            self.assertRegex(spec["ref"], "^[a-f0-9]{40}$")
            self.assertIn("SKILL.md", spec["files"])
            for digest in spec["files"].values():
                self.assertRegex(digest, "^[a-f0-9]{64}$")

    def test_group_selection_and_reference_install(self):
        script = ROOT/"scripts/install-specialists.py"
        lock = json.loads(specialists.LOCK.read_text())
        result = subprocess.check_output(["python3", str(script), "--group", "database", "games"], text=True)
        self.assertCountEqual([line.split()[0] for line in result.splitlines()],
                              [n for n, spec in lock.items() if spec.get("group") in {"games", "database"}])
        raw = b"---\nname: original\ndescription: upstream\n---\n"
        spec = dict(lock["vitest"], files={"SKILL.md": hashlib.sha256(raw).hexdigest()})
        with tempfile.TemporaryDirectory() as tmp, patch.object(subprocess, "check_output", return_value=raw):
            specialists.install("vitest", spec, Path(tmp))
            folder = Path(tmp)/"vitest"
            self.assertEqual((folder/"UPSTREAM.md").read_bytes(), raw)
            self.assertIn(spec["guide"], (folder/"SKILL.md").read_text())
            self.assertIn(spec["ref"], (folder/"SOURCE.md").read_text())

    def test_specialist_integrity_and_no_overwrite(self):
        data = b"---\nname: example\ndescription: example\n---\n"
        spec = dict(repo="org/repo", ref="a"*40, path="skills/example",
                    files={"SKILL.md": hashlib.sha256(data).hexdigest()})
        with tempfile.TemporaryDirectory() as tmp, patch.object(subprocess, "check_output") as get:
            root = Path(tmp)
            get.return_value = b"unexpected"
            with self.assertRaises(ValueError):
                specialists.install("example", spec, root)
            self.assertEqual(list(root.iterdir()), [])
            get.return_value = data
            specialists.install("example", spec, root)
            (root / "example/SKILL.md").write_text("local changes")
            specialists.install("example", spec, root)
            self.assertEqual((root / "example/SKILL.md").read_text(), "local changes")
            self.assertEqual(get.call_count, 2)

    def test_missing_optional_and_hidden_installed_are_distinct(self):
        cases = audit.load_cases()
        names = {c[k] for c in cases for k in ("intake", "primary", "adapter", "verifier", "safety")}
        with tempfile.TemporaryDirectory() as tmp, patch.object(audit, "SKILL_DIR", Path(tmp)/"routing-doctor"), \
             patch.object(audit, "visible_skill_names", return_value=names-{"gestures","prototype"}), \
             patch.object(Path, "home", return_value=Path(tmp)):
            skipped = set()
            self.assertEqual(audit.validate_cases(cases, ROOT, skipped=skipped), [])
            self.assertEqual(skipped, {"R67", "R85"})
            for name in ("gestures", "prototype"):
                folder = Path(tmp)/name
                (folder/"agents").mkdir(parents=True)
                (folder/"SKILL.md").touch()
                (folder/"agents/openai.yaml").write_text("policy: {allow_implicit_invocation: false}")
            errors = audit.validate_cases(cases, ROOT)
            self.assertEqual(len(errors), 1)
            self.assertIn("R67", errors[0])

    def test_classifier_default_uses_active_effort(self):
        with patch.object(subprocess, "run", return_value=subprocess.CompletedProcess([], 1, "", "failed")) as mock:
            audit.run_case({"prompt": "test"}, ROOT, None, None)
            cmd = mock.call_args.args[0]
            self.assertIn("read-only", cmd)
            self.assertIn("--no-subagents", cmd)
            self.assertNotIn("model_reasoning_effort", str(cmd))
            audit.run_case({"prompt": "test"}, ROOT, None, "high")
            self.assertIn('model_reasoning_effort="high"', mock.call_args.args[0])

    def test_linked_target_stops_before_any_write(self):
        for path in ("AGENTS.md", "config.toml", "sol.config.toml", "astra.config.toml", "skills/diagnose/SKILL.md"):
            with self.subTest(path=path), tempfile.TemporaryDirectory() as tmp:
                home = Path(tmp)/"home"
                target = home/path
                target.parent.mkdir(parents=True)
                outside = Path(tmp)/"dotfile"
                outside.write_text("untouched")
                target.symlink_to(outside)
                result = subprocess.run(["bash", str(ROOT/"scripts/install.sh"), "--with-config"],
                                        env={**os.environ, "CODEX_HOME":str(home)}, capture_output=True)
                self.assertNotEqual(result.returncode, 0)
                self.assertEqual(outside.read_text(), "untouched")
                self.assertTrue(target.is_symlink())
                self.assertFalse((home/"backups").exists())

    def test_shared_install_is_not_duplicated(self):
        with tempfile.TemporaryDirectory() as tmp, patch.object(Path, "home", return_value=Path(tmp)), \
             patch.object(subprocess, "check_output") as get:
            (Path(tmp)/".agents/skills/tdd").mkdir(parents=True)
            specialists.install("tdd", {"files":{"SKILL.md":"unused"}}, Path(tmp)/".codex/skills")
            get.assert_not_called()

    def test_isolated_install_merge_and_exact(self):
        with tempfile.TemporaryDirectory() as tmp:
            home = Path(tmp)
            def install(*flags):
                subprocess.run(["bash", str(ROOT/"scripts/install.sh"), *flags],
                               env={**os.environ, "CODEX_HOME":tmp}, check=True, capture_output=True)
            install("--with-config")
            self.assertIn('gpt-6.3-astra', (home/"config.toml").read_text())
            self.assertEqual(len(list((home/"skills").glob("*/SKILL.md"))), 34)
            for profile, model in (("astra","gpt-6.3-astra"), ("sol","gpt-6.2-sol")):
                self.assertIn(f'model = "{model}"', (home/f"{profile}.config.toml").read_text())
            for role in ("explorer-fast", "reviewer-deep", "verifier"):
                self.assertIn('model = "gpt-6.2-sol"', (home/f"agents/{role}.toml").read_text())
            manifest = home/"skill-packs/manifest.yaml"
            self.assertFalse(yaml.safe_load(manifest.read_text())["scan_roots"])
            manifest.write_text("preserve my paths")
            (home/"skills/.system").mkdir()
            (home/"skills/.system/marker").touch()
            (home/"skills/personal").mkdir()
            (home/"skills/diagnose/SKILL.md").write_text("my version")
            install()
            self.assertTrue((home/"skills/personal").exists())
            self.assertEqual(manifest.read_text(), "preserve my paths")
            previous = next(home.glob("backups/*/skills/diagnose/SKILL.md"))
            self.assertEqual(previous.read_text(), "my version")
            install("--exact")
            self.assertTrue((home/"skills/.system/marker").exists())
            self.assertTrue(list(home.glob("backups/*/skills/personal")))
            self.assertFalse((home/"skills/personal").exists())


if __name__ == "__main__":
    unittest.main()
