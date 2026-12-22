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

ARCHIVE = ROOT / "docs/evaluations/routing-105.json"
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
    ids = {case["id"] for case in cases}
    rows = sample["rows"]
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
    exact = sum(all(c[k] == preds[c["id"]][k] for k in audit.FIELDS) for c in cases)
    return preds, tokens, exact


def compare(data, cases):
    if (set(data) not in ({"before", "after"}, {"before", "intermediate", "after"})
            or any(sample["run"] != data["before"]["run"] for sample in data.values())):
        raise ValueError("run metadata differs")
    totals = []
    for name in ("before", "intermediate", "after"):
        if name not in data:
            continue
        preds, tokens, exact = summarize(data[name], cases)
        totals.append(tokens)
        print(f"\n{name}: {exact}/{len(cases)} exact cases, {dict(tokens)}")
        status = audit.score_cases(cases, lambda c: (preds[c["id"]], None), progress=False)
    for key in ("input_tokens", "output_tokens", "gross", "cached_input_tokens", "uncached_input"):
        first, last = totals[0][key], totals[-1][key]
        if first:
            print(f"{key}: {first:,} -> {last:,} ({last/first-1:+.2%})")
    return status


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--runs", nargs=2, type=Path, metavar=("BEFORE", "AFTER"))
    parser.add_argument("--intermediate", type=Path, help="optional third run between --runs")
    parser.add_argument("--archive", type=Path, default=ARCHIVE)
    parser.add_argument("--save", action="store_true", help="create a new archive from --runs")
    args = parser.parse_args()
    if (args.save or args.intermediate) and not args.runs:
        parser.error("--save and --intermediate require --runs")
    data = dict(zip(("before", "after"), map(collect, args.runs))) if args.runs else read(args.archive)
    if args.intermediate:
        data["intermediate"] = collect(args.intermediate)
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
