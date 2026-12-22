#!/usr/bin/env python3
"""Run each routing case in a fresh read-only Codex process. Persist only structured results."""
import argparse
from concurrent.futures import ThreadPoolExecutor, as_completed
import hashlib
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import time

DOCTOR = Path(__file__).resolve().parents[1] / "skills/routing-doctor"
sys.path.insert(0, str(DOCTOR / "scripts"))
import audit_routing as audit


def measure(case, args):
    start = time.monotonic()
    cwd = audit.project_cwd(case, args.cwd)
    with tempfile.TemporaryDirectory(prefix="route-") as tmp:
        output = Path(tmp) / "result.json"
        cmd = [args.codex, "exec", "--ephemeral", "--skip-git-repo-check",
               "--sandbox", "read-only", "--no-subagents", "--json", "-c", "notify=[]",
               "--output-schema", str(audit.SCHEMA_FILE), "--output-last-message", str(output),
               "--cd", str(cwd), "--model", args.model, "-c", f'model_reasoning_effort="{args.effort}"',
               audit.classification_prompt(case["prompt"])]
        try:
            result = subprocess.run(cmd, capture_output=True, text=True, stdin=subprocess.DEVNULL, timeout=180)
            events = [json.loads(line) for line in result.stdout.splitlines() if line.strip()]
            usage = [e["usage"] for e in events if e["type"] == "turn.completed"]
            calls = [e["item"]["type"] for e in events if e["type"] == "item.completed"
                     and e["item"]["type"] not in {"agent_message", "reasoning", "error"}]
            if result.returncode or len(usage) != 1 or not output.is_file():
                return {"id": case["id"], "error": f"exit {result.returncode}, {len(usage)} completed turns"}
            prediction = json.loads(output.read_text())
            if not isinstance(prediction, dict) or set(prediction) != set(audit.FIELDS):
                raise ValueError("invalid prediction")
            return {"id": case["id"], "seconds": round(time.monotonic() - start, 2),
                    "usage": usage[0], "calls": calls, "prediction": prediction}
        except (OSError, ValueError, KeyError, subprocess.TimeoutExpired) as exc:
            return {"id": case["id"], "error": type(exc).__name__}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--run", action="store_true", help="uses account quota")
    parser.add_argument("--codex", default="codex")
    parser.add_argument("--model", required=True)
    parser.add_argument("--effort", required=True)
    parser.add_argument("--cwd", type=Path, required=True)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--jobs", type=int, choices=range(1, 5), default=1)
    parser.add_argument("--ids")
    args = parser.parse_args()
    if not args.run:
        parser.error("explicit --run required")
    args.cwd = args.cwd.resolve(strict=True)
    # Keep the repository corpus fixed. Discover installed packs and manual policies in the actual home.
    audit.SKILL_DIR = Path(os.environ.get("CODEX_HOME", Path.home() / ".codex")) / "skills/routing-doctor"
    cases = audit.load_cases()
    skipped = set()
    errors = audit.validate_cases(cases, args.cwd, args.codex, skipped=skipped)
    if errors:
        parser.error(str(errors))
    if args.ids:
        ids = set(args.ids.split(","))
        cases = [c for c in cases if c["id"] in ids]
        if not cases or len(ids) != len(cases):
            parser.error("unknown IDs")
    if skipped.intersection(c["id"] for c in cases):
        parser.error(f"missing prerequisites: {sorted(skipped)}")
    args.output.mkdir(parents=True, exist_ok=False)
    info = {"model": args.model, "effort": args.effort, "count": len(cases),
            "cases_sha256": hashlib.sha256(audit.CASES_FILE.read_bytes()).hexdigest()}
    (args.output / "run.json").write_text(json.dumps(info, indent=2))
    failures = 0
    with ThreadPoolExecutor(max_workers=args.jobs) as pool:
        pending = [pool.submit(measure, c, args) for c in cases]
        for i, future in enumerate(as_completed(pending), 1):
            row = future.result()
            failures += int("error" in row or bool(row.get("calls")))
            (args.output / (row["id"] + ".json")).write_text(json.dumps(row, ensure_ascii=False))
            print(i, row["id"], row.get("error", row.get("seconds")), row.get("calls"), flush=True)
    return int(bool(failures))


if __name__ == "__main__":
    sys.exit(main())
