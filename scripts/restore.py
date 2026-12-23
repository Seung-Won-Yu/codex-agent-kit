#!/usr/bin/env python3.11
"""Restore the portable macOS profile from a clean checkout, never from a user's home."""
import argparse
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
import os
from pathlib import Path
import re
import runpy
import shlex
import shutil
import subprocess
import sys
import tempfile


ROOT = Path(__file__).resolve().parents[1]
PROFILE = ROOT / "_profile"
HOME = Path(os.environ.get("CODEX_HOME", Path.home()/".codex")).expanduser().absolute()
LOCK = PROFILE / "manifest.json"


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def inventory():
    files = {}
    for folder in ("skills", "licenses", "tools"):
        for path in sorted((PROFILE / folder).rglob("*")):
            if path.is_symlink():
                raise ValueError(f"Linked source: {path}")
            if path.is_file() and path.name != ".DS_Store" and "__pycache__" not in path.parts:
                files[str(path.relative_to(PROFILE))] = digest(path)
    return files


def guard(home, relative):
    path = Path(relative)
    if path.is_absolute() or ".." in path.parts:
        raise ValueError(f"Invalid target: {relative}")
    target = home / path
    for part in (target, *target.parents):
        if part.is_symlink():
            raise ValueError(f"Linked target: {part}")
        if part == home:
            break
    return target


def run(*args, **kwargs):
    return subprocess.run(args, check=True, timeout=kwargs.pop("timeout", 360), **kwargs)


def prepare_tools(stage):
    tools = stage / "tools/kit"
    shutil.copytree(PROFILE/"tools", tools)
    lib = tools / "python"
    run(sys.executable, "-I", "-m", "pip", "install", "--disable-pip-version-check", "-q",
        "--require-hashes", "--only-binary=:all:", "--no-compile", "--target", lib,
        "-r", tools/"requirements.txt")
    sys.path.insert(0, str(lib))
    os.environ["PYTHONPATH"] = str(lib)
    for group in ("design", "rea"):
        run("npm", "ci", "--include=dev", "--ignore-scripts", "--no-audit", "--no-fund",
            "--loglevel=error", cwd=tools/group)
    (tools/"bin").mkdir()
    for name in ("21st", "astryx", "rea"):
        entry = tools / ("rea" if name == "rea" else "design") / "node_modules/.bin" / name
        if not entry.is_file() or not entry.resolve().is_relative_to(tools):
            raise ValueError(f"Invalid CLI entry: {name}")
        wrapper = tools/"bin"/name
        wrapper.write_text('#!/bin/sh\nexec ' + shlex.join([shutil.which("node"), str(HOME/entry.relative_to(stage))]) + ' "$@"\n')
        wrapper.chmod(0o700)
    for name, code in {
        "graphify": "from graphify.__main__ import main; sys.exit(main())",
        "doctor": "import runpy,os; os.environ['PYTHONPATH']=sys.path[0]; runpy.run_path(sys.argv.pop(1),run_name='__main__')"
    }.items():
        program = f"import sys; sys.path.insert(0,{str(HOME/'tools/kit/python')!r}); " + code
        cmd = [sys.executable, "-I", "-B", "-c", program]
        if name == "doctor":
            cmd += [str(HOME/"scripts/validate-skills.py")]
        wrapper = tools/"bin"/name
        wrapper.write_text("#!/bin/sh\nexport CODEX_HOME=" + shlex.quote(str(HOME)) + "\nexec " + shlex.join(cmd) + ' "$@"\n')
        wrapper.chmod(0o700)


def merge_config(original, home):
    import tomllib, tomlkit
    config = tomlkit.parse(original)
    sample = tomllib.loads((ROOT/"config/codex.config.sample.toml").read_text())
    sample["mcp_servers"]["rea"] = {"command":str(home/"tools/kit/bin/rea"), "args":["mcp"]}
    # Never transfer project trust, remote endpoints from the source Mac or approval overrides.
    def merge(dst, src):
        for k,v in src.items():
            if isinstance(v, dict):
                if k not in dst:
                    dst[k] = tomlkit.table()
                merge(dst[k], v)
            else:
                dst[k] = v
    for name, spec in sample["mcp_servers"].items():
        existing = config.get("mcp_servers", {}).get(name)
        if existing is not None and any(existing.get(k) != v for k,v in spec.items()):
            raise ValueError(f"MCP conflict: {name}")
    if config.get("sandbox_mode") == "read-only":
        sample.pop("sandbox_mode")
    merge(config, sample)
    result = tomlkit.dumps(config)
    tomllib.loads(result)
    return result


def prepare(stage):
    env = dict(os.environ, CODEX_HOME=str(stage))
    run("bash", ROOT/"scripts/install.sh", env=env, stdout=subprocess.DEVNULL)
    shutil.copytree(PROFILE/"skills", stage/"skills", dirs_exist_ok=True)
    shutil.copytree(PROFILE/"licenses", stage/"kit-licenses")
    shutil.copyfile(ROOT/"NOTICE.md", stage/"kit-licenses/NOTICE.md")
    installer = runpy.run_path(str(ROOT/"scripts/install-specialists.py"))
    locked = json.loads(installer["LOCK"].read_text())
    def fetch(name):
        installer["install"](name, locked[name], stage/"skills")
    with ThreadPoolExecutor(max_workers=4) as pool:
        list(pool.map(fetch, locked))
    print("Installing pinned runtimes…", flush=True)
    prepare_tools(stage)
    config = guard(HOME,"config.toml")
    (stage/"config.toml").write_text(merge_config(config.read_text() if config.exists() else "", HOME))
    run(sys.executable, "-B", stage/"scripts/validate-skills.py", "--root", stage, "--static")
    check_counts(stage)
    receipt = {str(p.relative_to(stage)):digest(p)
               for parent in ("agents", "skills", "skill-packs", "scripts", "kit-licenses")
               for p in (stage/parent).rglob("*")
               if p.is_file() and p.name != "manifest.yaml" and "__pycache__" not in p.parts}
    receipt.update({p.name:digest(p) for p in stage.iterdir() if p.is_file() and p.name != "config.toml"})
    (stage/"kit-files.json").write_text(json.dumps(receipt,sort_keys=True,indent=2)+"\n")


def check_counts(home):
    import yaml
    names = {p.parent.name for p in (home/"skills").glob("*/SKILL.md") if not p.parent.name.startswith(".")}
    manual = set()
    for name in names:
        meta = home/"skills"/name/"agents/openai.yaml"
        if meta.is_file() and (yaml.safe_load(meta.read_text()) or {}).get("policy",{}).get("allow_implicit_invocation") is False:
            manual.add(name)
    expected = json.loads(LOCK.read_text())
    if not set(expected["global"]).issubset(names) or manual.intersection(expected["global"]) != set(expected["manual"]):
        raise ValueError("Global skills or invocation policies differ from the manifest")
    if not set(expected["packs"]).issubset({p.parent.name for p in (home/"skill-packs").rglob("SKILL.md")}):
        raise ValueError("Incomplete project packs")


def publish(stage, home):
    # Commit only validated units. Preserve unrelated files, user project links and system skills.
    units = []
    for folder in ["skills","agents","scripts","tools"]:
        units.extend(p.relative_to(stage) for p in (stage/folder).iterdir())
    units.extend(p.relative_to(stage) for p in (stage/"skill-packs").glob("*/*") if p.is_dir())
    manifest = Path("skill-packs/manifest.yaml")
    if not guard(home, manifest).exists():
        units.append(manifest)
    units.append(Path("kit-licenses"))
    units.extend(p.relative_to(stage) for p in stage.iterdir() if p.is_file() and p.name!="config.toml")
    units.append(Path("config.toml"))
    previous = stage/"previous"
    for rel in units:
        target = guard(home, rel)
        if target.is_dir() and rel.parts[0] in {"skills", "skill-packs", "agents"}:
            for file in target.rglob("*"):
                if "__pycache__" in file.parts or file.name == ".DS_Store":
                    continue
                other = stage/rel/file.relative_to(target)
                if file.is_symlink() or (file.is_file() and not other.is_file()):
                    raise ValueError(f"Extra file in managed directory: {file}")
        if target.exists() and target.is_dir() != (stage/rel).is_dir():
            raise ValueError(f"Type conflict: {target}")
        if rel.parts[0]=="skills" and home == Path.home()/".codex":
            shared = Path.home()/".agents"/rel
            if shared.exists() or shared.is_symlink():
                raise ValueError(f"Shared skill already present: {shared.name}")
    moved = []
    try:
        for rel in units:
            target = guard(home, rel)
            target.parent.mkdir(parents=True, exist_ok=True)
            if target.exists():
                (previous/rel).parent.mkdir(parents=True, exist_ok=True)
                target.rename(previous/rel)
            moved.append(rel)
            (stage/rel).rename(target)
    except BaseException:
        for rel in reversed(moved):
            if (home/rel).exists():
                (home/rel).rename(stage/rel)
            if (previous/rel).exists():
                (previous/rel).rename(home/rel)
        raise


def verify(home, skip_plugins):
    import tomllib
    receipt = json.loads(guard(home,"kit-files.json").read_text())
    for rel, sha in receipt.items():
        path = guard(home, rel)
        if not path.is_file() or digest(path) != sha:
            raise ValueError(f"Changed or missing: {rel}")
    expected = json.loads(LOCK.read_text())
    for rel, sha in expected["files"].items():
        if rel.startswith("skills/") and receipt.get(rel) != sha:
            raise ValueError(f"Profile mismatch: {rel}")
    config = tomllib.loads((home/"config.toml").read_text())
    defaults = tomllib.loads((ROOT/"config/codex.config.sample.toml").read_text())
    for key in ("model","review_model","model_reasoning_effort"):
        if config.get(key) != defaults[key]:
            raise ValueError(f"Config drift: {key}")
    for key, value in defaults["agents"].items():
        if config.get("agents",{}).get(key) != value:
            raise ValueError(f"Agent config drift: {key}")
    if config.get("mcp_servers",{}).get("rea",{}).get("command") != str(home/"tools/kit/bin/rea"):
        raise ValueError("Missing REA integration")
    lib = home/"tools/kit/python"
    sys.path.insert(0,str(lib))
    os.environ["PYTHONPATH"] = str(lib)
    check_counts(home)
    for name, version in (("graphify","0.9.102"),("rea","6.7.0"),("21st","1.19.12"),("astryx","0.7.32")):
        out = run(home/"tools/kit/bin"/name,"--version",capture_output=True,text=True,timeout=40)
        if version not in out.stdout+out.stderr:
            raise ValueError(f"Version mismatch: {name}")
    print("Verified 4 CLI versions and",len(receipt),"managed files.")
    if not skip_plugins:
        listing = run("codex","plugin","list",capture_output=True,text=True,timeout=120).stdout
        enabled = set(re.findall(r"(?m)^(\S+)\s+installed,\s+enabled\b",listing))
        missing = set(defaults["plugins"]) - enabled
        if missing:
            raise ValueError(f"Plugins not enabled: {sorted(missing)}")
    with tempfile.TemporaryDirectory(prefix="kit-visible-") as work:
        audit = runpy.run_path(str(home/"skills/routing-doctor/scripts/audit_routing.py"))
        visible = audit["visible_skill_names"](Path(work))
        drift = (visible & set(expected["global"])) ^ (set(expected["global"]) - set(expected["manual"]))
        if drift:
            raise ValueError(f"Unexpected skill visibility: {sorted(drift)}")
        command = [home/"tools/kit/bin/doctor"]
        if skip_plugins:
            command.append("--static")
        try:
            result = run(*command,capture_output=True,text=True,cwd=work)
        except subprocess.CalledProcessError as exc:
            sys.exit(exc.stdout + exc.stderr)
        print(result.stdout.split("Advisories:")[0].strip())
    print("Verified 111 global skills (100 automatic + 11 explicit) and 11 project skills.")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true", help="verify managed files without installing")
    parser.add_argument("--skip-plugins", action="store_true")
    args = parser.parse_args()
    os.umask(0o077)
    if inventory() != json.loads(LOCK.read_text())["files"]:
        sys.exit("Profile integrity failure. Use a clean checkout.")
    if HOME.is_symlink() or HOME.resolve() in (Path.home().resolve(), Path("/")):
        sys.exit("Unsafe CODEX_HOME")
    os.environ["CODEX_HOME"] = str(HOME)
    if not args.check:
        if sys.version_info[:2] != (3, 11):
            sys.exit("Run with python3.11.")
        for cmd in ("git", "gh", "codex"):
            if not shutil.which(cmd):
                sys.exit(f"Missing {cmd}")
        if not args.skip_plugins and not (HOME/".tmp/bundled-marketplaces/openai-bundled/.agents/plugins/marketplace.json").is_file():
            sys.exit("Open Codex desktop once to initialize its plugins, or use --skip-plugins.")
        candidates = [shutil.which("node"), "/opt/homebrew/opt/node@22/bin/node",
                      "/usr/local/opt/node@22/bin/node"]
        for node in candidates:
            if not node or not Path(node).is_file():
                continue
            version = run(node,"-p","process.versions.node", text=True,capture_output=True).stdout.strip()
            if tuple(map(int, version.split(".")[:2])) >= (22,18):
                os.environ["PATH"] = str(Path(node).parent) + os.pathsep + os.environ["PATH"]
                break
        else:
            sys.exit("Use Node 22.18+ with npm on PATH.")
        if not shutil.which("npm"):
            sys.exit("Missing npm")
        run("gh","auth","status","--active","--hostname","github.com",stdout=subprocess.DEVNULL)
        HOME.mkdir(parents=True,exist_ok=True)
        before = guard(HOME, "config.toml")
        original = before.read_bytes() if before.exists() else None
        with tempfile.TemporaryDirectory(prefix=".restore-", dir=HOME) as tmp:
            stage = Path(tmp)
            prepare(stage)
            if original != (before.read_bytes() if before.exists() else None):
                sys.exit("config.toml changed during setup. Retry with the app closed.")
            publish(stage, HOME)
        if not args.skip_plugins:
            run("bash", ROOT/"scripts/install-plugins.sh")
    verify(HOME, args.skip_plugins)


if __name__ == "__main__":
    try:
        main()
    except (ValueError, OSError, subprocess.SubprocessError) as exc:
        sys.exit(f"Restore check failed: {exc}")
