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
from compare_routing import validate_rows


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


# Hard cases cover ambiguous scope, destructive authority, security, delegation,
# audience changes and adjacent research owners. They count once in the total.
PREFLIGHT = frozenset("R01,R06,R07,R11,R12,R14,R18,R24,R25,R26,R35,R36,R37,R38,R40,R43,R48,R50,R59,R60,R61,R78,R84,R87".split(","))


def run_batches(cases, args):
    batches = [cases]
    if args.preflight:
        if not PREFLIGHT.issubset({c["id"] for c in cases}):
            raise ValueError("preflight requires all guard cases")
        batches = [[c for c in cases if (c["id"] in PREFLIGHT) == first]
                   for first in (True, False)]
    rows = {}
    with ThreadPoolExecutor(max_workers=args.jobs) as pool:
        for batch in batches:
            if not batch:
                continue
            pending = [pool.submit(measure, c, args) for c in batch]
            for future in as_completed(pending):
                row = future.result()
                rows[row["id"]] = row
                (args.output / (row["id"] + ".json")).write_text(json.dumps(row, ensure_ascii=False))
                print(len(rows), row["id"], row.get("error", row.get("seconds")), row.get("calls"), flush=True)
            tested = [c for c in cases if c["id"] in rows]
            try:
                validate_rows(list(rows.values()), tested)
            except ValueError as exc:
                print(f"Invalid measurement: {exc}")
                return 1
            if args.preflight and audit.score_cases(
                tested, lambda c: (rows[c["id"]]["prediction"], None), progress=False
            ):
                print(f"Stopped after {len(rows)}/{len(cases)}. Do not merge failed batches.")
                return 1
    return 0


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--run", action="store_true", help="uses account quota")
    parser.add_argument("--codex", default="codex")
    parser.add_argument("--model", required=True)
    parser.add_argument("--effort", required=True)
    parser.add_argument("--cwd", type=Path, required=True)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--jobs", type=int, choices=range(1, 5), default=1)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--ids")
    mode.add_argument("--preflight", action="store_true",
                      help="score 24 guard cases first, stop on failure, then score the full run")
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
    return run_batches(cases, args)


if __name__ == "__main__":
    sys.exit(main())
