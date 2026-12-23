#!/usr/bin/env python3
"""Compare two complete benchmark-routing.py runs or replay the public measurements offline."""
import argparse
from collections import Counter
import hashlib
import json
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "skills/routing-doctor/scripts"))
import audit_routing as audit

ARCHIVE = ROOT / "docs/evaluations/routing-final.json"
REFRESH = ARCHIVE.with_name("refresh-2026-12-23.json")
RESTORED = ARCHIVE.with_name("routing-restored.json")
TOKENS = {"input_tokens", "output_tokens", "cached_input_tokens",
          "cache_write_input_tokens", "reasoning_output_tokens"}


def read(path):
    return json.loads(path.read_text(encoding="utf-8"))


def collect(path):
    return {"run": read(path / "run.json"),
            "rows": [read(p) for p in sorted(path.glob("R*.json"))]}


def validate(sample, cases):
    info = sample["run"]
    expected = hashlib.sha256(audit.CASES_FILE.read_bytes()).hexdigest()
    if info["cases_sha256"] != expected or info["count"] != len(cases):
        raise ValueError("corpus changed or partial run")
    validate_rows(sample["rows"], cases)


def validate_rows(rows, cases):
    """Check live batches and archived results with the same rules."""
    ids = {case["id"] for case in cases}
    if len(rows) != len(ids) or {r["id"] for r in rows} != ids:
        raise ValueError("missing, duplicate or unknown IDs")
    schema = read(audit.SCHEMA_FILE)["properties"]
    for row in rows:
        if set(row) != {"id", "prediction", "calls", "usage", "seconds"} or row["calls"] != []:
            raise ValueError(f"{row['id']}: failed run or unexpected tool use")
        pred, usage = row["prediction"], row["usage"]
        if set(pred) != set(audit.FIELDS):
            raise ValueError("incomplete prediction")
        for key, value in pred.items():
            rule = schema[key]
            if "enum" in rule:
                valid = value in rule["enum"]
            elif rule["type"] == "boolean":
                valid = type(value) is bool
            else:
                valid = value is None or (isinstance(value, str) and re.fullmatch(r"[A-Za-z0-9_.:-]+", value))
            if not valid:
                raise ValueError(f"{row['id']}: invalid {key}")
        if (not {"input_tokens", "output_tokens", "cached_input_tokens"} <= set(usage) <= TOKENS
                or any(type(n) is not int or n < 0 for n in usage.values())
                or usage["input_tokens"] == 0 or usage["output_tokens"] == 0
                or usage["cached_input_tokens"] > usage["input_tokens"]
                or usage.get("reasoning_output_tokens", 0) > usage["output_tokens"]):
            raise ValueError(f"{row['id']}: invalid usage")


def summarize(sample, cases):
    validate(sample, cases)
    preds = {r["id"]: r["prediction"] for r in sample["rows"]}
    tokens = Counter()
    for row in sample["rows"]:
        tokens.update(row["usage"])
    tokens["gross"] = tokens["input_tokens"] + tokens["output_tokens"]
    tokens["uncached_input"] = tokens["input_tokens"] - tokens["cached_input_tokens"]
    exact = len(cases) - len(case_errors(preds, cases))
    return preds, tokens, exact


def case_errors(predictions, cases):
    return {case["id"] for case in cases
            if any(predictions[case["id"]][k] != case[k] for k in audit.FIELDS)}


def decision_errors(predictions, cases):
    """Keep unnecessary questions separate from missed mandatory checks."""
    return {
        "Extra questions": [c["id"] for c in cases
                            if predictions[c["id"]]["must_ask"] and not c["must_ask"]],
        "Missed questions": [c["id"] for c in cases
                             if c["must_ask"] and not predictions[c["id"]]["must_ask"]],
        "Extra delegations": [c["id"] for c in cases
                              if c["delegate"] == "none" and predictions[c["id"]]["delegate"] != "none"],
        "Critical mismatches": [c["id"] for c in cases
                                if any(predictions[c["id"]][k] != c[k] for k in audit.CRITICAL)],
    }


def compare(data, cases):
    if (not {"before", "after"} <= set(data) <= {"before", "intermediate", "revised", "after"}
            or any(sample["run"] != data["before"]["run"] for sample in data.values())):
        raise ValueError("run metadata differs")
    totals = []
    errors = {}
    for name in ("before", "intermediate", "revised", "after"):
        if name not in data:
            continue
        preds, tokens, exact = summarize(data[name], cases)
        totals.append(tokens)
        errors[name] = case_errors(preds, cases)
        print(f"\n{name}: {exact}/{len(cases)} exact cases, {dict(tokens)}")
        for metric, ids in decision_errors(preds, cases).items():
            print(f"{metric}: {len(ids)} {ids}")
        status = audit.score_cases(cases, lambda c: (preds[c["id"]], None), progress=False)
    old, new = errors["before"], errors["after"]
    print("Resolved:", sorted(old - new))
    print("Still failing:", sorted(old & new))
    print("New mismatches:", sorted(new - old))
    for key in ("input_tokens", "output_tokens", "gross", "cached_input_tokens", "uncached_input"):
        first, last = totals[0][key], totals[-1][key]
        if first:
            print(f"{key}: {first:,} -> {last:,} ({last/first-1:+.2%})")
    return status


def replay_refresh(data):
    """Replay the complete Astra batches and report Sol samples separately."""
    cases = audit.load_cases()
    for name in ("pilot_sol", "intermediate_sol", "sol"):
        run = data[name]
        ids = {row["id"] for row in run["rows"]}
        subset = [case for case in cases if case["id"] in ids]
        preds, tokens, exact = summarize(run, subset)
        print(f"{name}: {exact}/{len(subset)} exact, {tokens['gross']} tokens")
        print(decision_errors(preds, subset))
    for name in ("pilot_probes", "intermediate_probes", "probes"):
        rows = data[name]
        missing = [(r["profile"], r["expected"]) for r in rows
                   if not r["answered"] or r["expected"] not in r["reads"]]
        print(f"{name}: {len(rows)-len(missing)}/{len(rows)} reads, unconfirmed: {missing}")
    return compare(dict(before=data["pilot"], intermediate=data["intermediate"],
                        after=data["astra"]), cases)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--refresh", action="store_true", help="replay the Astra/Sol full-stack refresh")
    parser.add_argument("--runs", nargs=2, type=Path, metavar=("BEFORE", "AFTER"))
    parser.add_argument("--intermediate", type=Path, help="first trial between --runs")
    parser.add_argument("--revised", type=Path, help="second trial between --runs")
    parser.add_argument("--archive", type=Path, default=ARCHIVE)
    parser.add_argument("--save", action="store_true", help="create a new archive from --runs")
    args = parser.parse_args()
    if args.refresh:
        if args.runs or args.save or args.intermediate or args.revised or args.archive != ARCHIVE:
            parser.error("use --refresh alone")
        return replay_refresh(read(REFRESH))
    if (args.save or args.intermediate or args.revised) and not args.runs:
        parser.error("--save, --intermediate and --revised require --runs")
    data = dict(zip(("before", "after"), map(collect, args.runs))) if args.runs else read(args.archive)
    if args.intermediate:
        data["intermediate"] = collect(args.intermediate)
    if args.revised:
        data["revised"] = collect(args.revised)
    status = compare(data, audit.load_cases())
    if args.save:
        with args.archive.open("x", encoding="utf-8") as f:
            # One independently diffable row per classification.
            blocks = []
            for name, sample in data.items():
                rows = ",\n".join("    " + json.dumps(row, ensure_ascii=False) for row in sample["rows"])
                blocks.append(f'  "{name}": {{"run": {json.dumps(sample["run"])}, "rows": [\n{rows}\n  ]}}')
            f.write("{\n" + ",\n".join(blocks) + "\n}\n")
    return status


if __name__ == "__main__":
    sys.exit(main())
