"""Export public measurements for the static site, with no raw execution logs."""
import json
from pathlib import Path

from compare_routing import ARCHIVE, REFRESH, audit, read, summarize

ROOT = Path(__file__).resolve().parents[1]
TARGET = ROOT / 'assets/showcase-data.js'


def build():
    cases = audit.load_cases()
    refresh = read(REFRESH)
    archive = refresh["astra"]
    prompts = refresh["prompts"]
    probes = {}
    for row in refresh["probes"]:
        skill = row["expected"]
        trace = probes.setdefault(skill, {"prompt": prompts[skill]})
        trace[row["profile"]] = dict(reads=row["reads"], tokens=sum(
            row["usage"][k] for k in ("input_tokens", "output_tokens")))
    assert set(probes) == set(prompts) and len(refresh["probes"]) == len(prompts)*2
    assert all(set(t) == {"prompt", "astra", "sol"} for t in probes.values())
    predictions, _, _ = summarize(archive, cases)
    runs = read(ARCHIVE.with_name("work-2026-12-22.json"))
    tokens = {r["id"]: r["usage"]["input_tokens"] + r["usage"]["output_tokens"] for r in archive["rows"]}
    routes = []
    for case in cases:
        key = case['id']
        pred = predictions[key]
        routes.append(dict(id=key, prompt=case["prompt"], tokens=tokens[key],
                           errors=[k for k in audit.FIELDS if pred[k] != case[k]],
                           expected={k:case[k] for k in audit.FIELDS if pred[k] != case[k]}, **pred))
    tasks = []
    for old, new in zip(runs["baseline"]["rows"], runs["full"]["rows"]):
        assert old["id"] == new["id"]
        tasks.append(dict(id=new["id"], skills=new["skills"],
                          **{key:[old[key],new[key]] for key in ("tokens","uncached","tools")}))
    assert len(tasks) == 10 and len(routes) == 105
    return 'window.KIT_RESULTS = ' + json.dumps(dict(routes=routes,tasks=tasks,probes=probes),ensure_ascii=False,indent=1) + ';\n'


if __name__ == "__main__":
    TARGET.write_text(build(),encoding="utf-8")
