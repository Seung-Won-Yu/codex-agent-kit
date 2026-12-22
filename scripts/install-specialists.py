#!/usr/bin/env python3
"""Install reviewed, pinned instruction files. Never overwrite existing skills."""
import argparse
import hashlib
import json
import os
import re
import subprocess
import tempfile
from pathlib import Path

LOCK = Path(__file__).resolve().with_name("specialists.lock.json")


def install(name, spec, root):
    if not re.fullmatch(r"[a-z0-9-]+", name) or "SKILL.md" not in spec["files"]:
        raise ValueError(f"invalid skill: {name}")
    if root.resolve() == (Path.home()/".codex/skills").resolve():
        shared = Path.home()/".agents/skills"/name
        if shared.exists() or shared.is_symlink():
            print(f"skip existing shared skill: {name}")
            return
    target = root / name
    if target.exists() or target.is_symlink():
        print(f"skip existing: {name}")
        return
    root.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=root, prefix=".stage-") as folder:
        stage = Path(folder) / name
        for rel, digest in spec["files"].items():
            dest = stage / rel
            if ".." in Path(rel).parts or Path(rel).is_absolute() or dest.suffix not in {".md", ".json", ".yaml"}:
                raise ValueError(f"unexpected path: {rel}")
            endpoint = f'repos/{spec["repo"]}/contents/{spec["path"]}/{rel}?ref={spec["ref"]}'
            data = subprocess.check_output(["gh", "api", endpoint, "-H", "Accept: application/vnd.github.raw+json"], timeout=60)
            if hashlib.sha256(data).hexdigest() != digest:
                raise ValueError(f"source mismatch: {name}/{rel}")
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_bytes(data)
        entry = stage / "SKILL.md"
        text = entry.read_text()
        if name == "tdd":
            start = text.index("**Test only at pre-agreed seams.")
            end = text.index("When the shape", start)
            text = text[:start] + ("Use the agreed public behavior and existing contract. Ask only if a material ambiguity remains.\n\n") + text[end:]
            text = text.replace("the `code-review` skill", "the `code-review-and-quality` skill")
        entry.write_text(text)
        (stage / "SOURCE.md").write_text(f'https://github.com/{spec["repo"]}/tree/{spec["ref"]}/{spec["path"]}\n'
                                         + ("Kit adaptation: reuse agreed test scope and the installed review skill.\n" if name == "tdd" else ""))
        stage.rename(target)
        print(f"installed: {name}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--apply", action="store_true", help="download and install missing skills")
    parser.add_argument("--dest", type=Path, default=Path(os.environ.get("CODEX_HOME", Path.home()/".codex"))/"skills")
    args = parser.parse_args()
    for name, spec in json.loads(LOCK.read_text()).items():
        if args.apply:
            install(name, spec, args.dest)
        else:
            print(name, spec["repo"], spec["ref"])
