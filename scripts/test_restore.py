"""No live home, credential, model, npm or network needed."""
import json
from pathlib import Path
import re
import tempfile
import unittest
from unittest.mock import patch

import restore


class PortableProfile(unittest.TestCase):
    def test_inventory(self):
        data = json.loads(restore.LOCK.read_text())
        self.assertEqual(data["files"], restore.inventory())
        self.assertEqual(len(data["global"]), 111)
        self.assertEqual(len(data["manual"]), 11)
        self.assertEqual(len(data["packs"]), 11)
        self.assertTrue(set(data["manual"]) <= set(data["global"]))
        self.assertEqual(43, len(list((restore.PROFILE/"skills").glob("*/SKILL.md"))))
        for rel in data["files"]:
            path = restore.PROFILE/rel
            self.assertFalse(set(path.parts) & {".git", ".env", "auth.json", "sessions", "node_modules"})
            self.assertNotRegex(path.read_bytes(), rb"(?:/Users/[^/\s]+/|/private/var/folders/|gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[\w]{26,}|\bsk-[A-Za-z0-9_-]{24,}|BEGIN (?:RSA |OPENSSH )?PRIVATE KEY)")

    def test_tools_integrity(self):
        for folder in ("rea","design"):
            data = json.loads((restore.PROFILE/"tools"/folder/"package-lock.json").read_text())
            for path,package in data["packages"].items():
                if path:
                    self.assertTrue(package["resolved"].startswith("https://registry.npmjs.org/"))
                    self.assertTrue(package["integrity"].startswith("sha512-"))
        self.assertEqual(11, len(re.findall(r'^\[plugins\.',(restore.ROOT/"config/codex.config.sample.toml").read_text(),re.M)))

    def test_guard_rejects_escape_and_link(self):
        with tempfile.TemporaryDirectory() as folder:
            home = Path(folder)
            (home/"skills").symlink_to(home/"elsewhere")
            for name in ("../escape", "/absolute", "skills/a"):
                with self.assertRaises(ValueError):
                    restore.guard(home,name)

    def layout(self, root):
        home,stage = root/"home",root/"stage"
        for target in (home,stage):
            for folder in ("skills/demo","agents","scripts","tools","skill-packs","kit-licenses"):
                (target/folder).mkdir(parents=True)
            for file in ("skills/demo/SKILL.md","config.toml","AGENTS.md","skill-packs/manifest.yaml"):
                (target/file).write_text(target.name)
        return home,stage

    def test_link_stops_before_publish(self):
        with tempfile.TemporaryDirectory() as folder:
            home,stage = self.layout(Path(folder))
            (home/"config.toml").unlink()
            (home/"config.toml").symlink_to(home/"AGENTS.md")
            with self.assertRaises(ValueError):
                restore.publish(stage,home)
            self.assertEqual((home/"skills/demo/SKILL.md").read_text(),"home")

    def test_preserve_local_links_and_unrelated_files(self):
        with tempfile.TemporaryDirectory() as folder:
            home,stage = self.layout(Path(folder))
            (home/"skills/.system").mkdir()
            (home/"auth.json").write_text("sentinel")
            restore.publish(stage,home)
            self.assertEqual((home/"skill-packs/manifest.yaml").read_text(),"home")
            self.assertEqual((home/"auth.json").read_text(),"sentinel")
            self.assertTrue((home/"skills/.system").exists())
            self.assertEqual((home/"skills/demo/SKILL.md").read_text(),"stage")

    def test_publish_failure_rolls_back_all_changed_units(self):
        with tempfile.TemporaryDirectory() as folder:
            home,stage = self.layout(Path(folder))
            real = Path.rename
            def interrupt(src,dest):
                if src == stage/"config.toml":
                    raise OSError("test interrupted move")
                return real(src,dest)
            with patch.object(Path,"rename",new=interrupt), self.assertRaises(OSError):
                restore.publish(stage,home)
            for name in ("AGENTS.md","skills/demo/SKILL.md","config.toml"):
                self.assertEqual((home/name).read_text(),"home")
