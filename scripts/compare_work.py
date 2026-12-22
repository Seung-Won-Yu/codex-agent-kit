"""Replay local execution traces without running generated code or disclosing raw logs."""
from collections import Counter
import argparse
import hashlib
import json
from pathlib import Path
import sys

from measure_work import CASES, PREFIX, skill_reads


def read(path):
    return json.loads(path.read_text())


def check_files(work, case):
    mutable = {"E01": {"labels.py"}, "E03": {"index.html"}, "E04": {"index.html"},
               "E07": {"shipping.py", "test_shipping.py"}, "E08": {"index.html"},
               "E10": {"QUICKSTART.md"}}.get(case["id"], set())
    expected = set(case["files"]) | mutable
    if not work.is_dir() or work.is_symlink() or {p.name for p in work.iterdir()} != expected:
        return False
    for name in expected:
        path = work / name
        if path.is_symlink() or not path.is_file():
            return False
        if name in mutable:
            if not path.read_bytes().strip() or path.read_bytes() == case["files"].get(name, "").encode():
                return False
        elif path.read_bytes() != case["files"][name].encode():
            return False
    return True


def replay(folder, case):
    row = read(folder / "metrics.json")
    events = [json.loads(line) for line in (folder / "events.jsonl").read_text().splitlines() if line.strip()]
    items = [e["item"] for e in events if e["type"] == "item.completed"]
    answers = [i["text"] for i in items if i["type"] == "agent_message" and i.get("phase") != "commentary"]
    usages = [e["usage"] for e in events if e["type"] == "turn.completed"]
    if (row["id"] != case["id"] or row["rc"] or not row["complete"] or not answers or not answers[-1].strip()
            or answers[-1] != (folder/"answer.md").read_text() or usages != [row["usage"]]):
        raise ValueError(f'{case["id"]}: missing or inconsistent evidence')
    usage = row["usage"]
    inp, out, cached = (usage[k] for k in ("input_tokens", "output_tokens", "cached_input_tokens"))
    if any(type(n) is not int or n < 0 for n in (inp, out, cached)) or cached > inp or inp == 0:
        raise ValueError("invalid token count")
    return dict(id=case["id"], skills=skill_reads(items), scope=check_files(folder/"work", case),
                tokens=inp+out, input=inp, output=out, cached=cached, uncached=inp-cached,
                seconds=row["seconds"], tools=sum(i["type"]=="tool_call" for i in items))


def summarize(root):
    if (root / "settings-changed").exists():
        raise ValueError("settings changed during run")
    info = read(root / "run.json")
    cases = [c for c in CASES if c["id"] in info["ids"]]
    if not cases or len(cases)!=len(info["ids"]) or {p.name for p in root.glob("E*")} != {c["id"] for c in cases}:
        raise ValueError("missing, duplicate or unexpected cases")
    if info["cases"] != hashlib.sha256((PREFIX+json.dumps(cases,sort_keys=True)).encode()).hexdigest():
        raise ValueError("fixture mismatch")
    rows = [replay(root/c["id"], c) for c in cases]
    total = Counter()
    for r in rows:
        total.update({k:r[k] for k in ("tokens", "input", "output", "cached", "uncached", "tools")})
    return {"model":info["model"], "effort":info["effort"], "cli":info["cli"], "cases":info["cases"],
            "agents":info["agents"], "rows":rows, "total":dict(total)}


def compare(before, after):
    a, b = summarize(before), summarize(after)
    if any(a[k] != b[k] for k in ("model", "effort", "cli", "cases")):
        raise ValueError("unmatched runs")
    return dict(before=a,after=b)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("before", type=Path)
    parser.add_argument("after", type=Path)
    args = parser.parse_args()
    data = compare(args.before,args.after)
    print(json.dumps(data,indent=2))
    sys.exit(int(not all(r["scope"] for v in data.values() for r in v["rows"])))
