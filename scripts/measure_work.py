"""Run local Korean work samples against the installed configuration. Keep raw logs private."""
import argparse
import concurrent.futures
import hashlib
import json
import os
from pathlib import Path
import re
import runpy
import subprocess
import time

ROOT = Path(__file__).resolve().parents[1]
CASES = runpy.run_path(str(ROOT / "scripts/eval-skill-efficiency.py"))["CASES"] + [
    dict(id="E07", skill="tdd", prompt="장바구니 총액이 3만원일 때도 무료배송이어야 해. 테스트 먼저 작성해 실패를 확인하고 고쳐줘. 3만원 미만은 3000원, 초과는 무료야. 기존 테스트는 유지해.",
         files={"shipping.py": "def fee(total):\n    return 0 if total > 30000 else 3000\n",
                "test_shipping.py": "import unittest\nfrom shipping import fee\nclass TestFee(unittest.TestCase):\n    def test_small(self):\n        self.assertEqual(fee(1), 3000)\n"}),
    dict(id="E08", skill="animate", prompt="index.html 저장 버튼에 눌렀다 떼면 원래 크기로 돌아오는 짧고 자연스러운 모션 하나만 추가해줘. 빠르게 여러 번 눌러도 매번 반응하고 모션 감소 설정에서는 움직이지 않아야 해. CSS만 변경해. 이 실험에선 브라우저 실행은 제외해.",
         files={"index.html": '<!doctype html><html lang="ko"><meta name="viewport" content="width=device-width,initial-scale=1"><title>저장</title><style>button{padding:12px 20px;background:#154bcc;color:#fff;border:0;border-radius:8px;font-size:16px}</style><button type="button">저장</button></html>'}),
    dict(id="E09", skill="diagnose", prompt="금액이 0인 주문이 집계에서 사라지는 원인을 재현하고 원인과 영향만 알려줘. 수정이나 파일 생성은 하지 마.",
         files={"report.py": 'def order_ids(rows):\n    return [r["id"] for r in rows if r.get("amount")]\n'}),
    dict(id="E10", skill="technical-writer", prompt="사양 파일만 근거로 비개발자 신입이 바로 따라할 한국어 빠른 시작 안내서를 QUICKSTART.md로 만들어줘. 첫 실행, 성공 확인, 오류 대응, 실제 전송 금지 주의를 포함해서 20줄 이내로. 명령 실행은 하지 마.",
         files={"spec.txt": "실습 폴더 터미널, Python 3.11 이상. python3 send.py --dry-run: sends nothing, prints READY 3. Without --dry-run it sends real mail. Missing input.csv: copy sample.csv to input.csv ONLY if missing, then retry dry run. Never overwrite existing files.\n"}),
]
PREFIX = ("격리된 실습 폴더 안에서만 작업해. 설치된 스킬 지침은 읽어도 돼. 외부 접속·설치·커밋·위임 없이 진행해. "
          "파이썬은 -B로 실행해.\n")


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def skill_reads(items):
    """Count a skill path only with its returned header. A later shell command can fail."""
    names = set()
    for item in items:
        if item["type"] == "command_execution":
            command, result = item["command"], item.get("aggregated_output", "")
        elif item["type"] == "mcp_tool_call" and item.get("result") and not item.get("error"):
            command, result = json.dumps(item["arguments"]), json.dumps(item["result"])
        else:
            continue
        for name in re.findall(r"skills/([a-zA-Z0-9_-]+)/SKILL[.]md", command):
            if re.search(rf"(?m)^name: [\"']?{re.escape(name)}[\"']?\s*$", result.replace("\\n", "\n")):
                names.add(name)
    return sorted(names)


def run(case, output, codex, model, effort):
    base = output / case["id"]
    work = base / "work"
    work.mkdir(parents=True)
    for name, content in case["files"].items():
        (work / name).write_text(content)
    readonly = case["id"] in {"E02", "E05", "E06", "E09"}
    cmd = [codex, "exec", "--ephemeral", "--skip-git-repo-check", "--no-subagents", "--json",
           "-c", "notify=[]", "--cd", str(work), "--model", model, "-c", f'model_reasoning_effort="{effort}"',
           "--sandbox", "read-only" if readonly else "workspace-write", PREFIX + case["prompt"]]
    start = time.monotonic()
    with (base / "events.jsonl").open("w") as log, (base / "stderr").open("w") as err:
        try:
            rc = subprocess.run(cmd, cwd=work, stdin=subprocess.DEVNULL, stdout=log, stderr=err, timeout=360).returncode
        except subprocess.TimeoutExpired:
            rc = -1
    events = [json.loads(line) for line in (base / "events.jsonl").read_text().splitlines() if line.strip()]
    items = [e["item"] for e in events if e["type"] == "item.completed"]
    usage = [e["usage"] for e in events if e["type"] == "turn.completed"]
    answers = [i["text"] for i in items if i["type"] == "agent_message" and i.get("phase") != "commentary"]
    (base / "answer.md").write_text(answers[-1] if answers else "")
    commands = [i for i in items if i["type"] == "command_execution"]
    reads = skill_reads(items)
    row = dict(id=case["id"], seconds=round(time.monotonic()-start, 2), rc=rc,
               complete=rc==0 and len(usage)==1 and bool(answers and answers[-1].strip()),
               usage=usage[0] if len(usage)==1 else {}, skill_paths=reads, commands=len(commands),
               tool_types=[i["type"] for i in items if i["type"] not in {"reasoning","agent_message"}])
    (base / "metrics.json").write_text(json.dumps(row, indent=2))
    print(case["id"], row["complete"], row["seconds"], reads, len(commands), row["usage"], flush=True)
    return row


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--run", action="store_true", required=True, help="uses account quota")
    p.add_argument("--output", type=Path, required=True)
    p.add_argument("--codex", default="codex")
    p.add_argument("--model", default="gpt-6.3-astra")
    p.add_argument("--effort", default="xhigh")
    p.add_argument("--ids")
    args = p.parse_args()
    ids = args.ids.split(",") if args.ids else [c["id"] for c in CASES]
    selected = [c for c in CASES if c["id"] in ids]
    if not selected or len(selected)!=len(ids):
        p.error("unknown or duplicate case")
    out = args.output.resolve()
    out.mkdir(mode=0o700, parents=True)
    home = Path(os.environ.get("CODEX_HOME", Path.home() / ".codex")).expanduser().resolve()
    meta = dict(model=args.model, effort=args.effort, ids=ids,
                cli=subprocess.check_output([args.codex, "--version"], text=True).strip(),
                cases=hashlib.sha256((PREFIX+json.dumps(selected, sort_keys=True)).encode()).hexdigest(),
                agents=digest(home/"AGENTS.md"), skills={f.parent.name:digest(f) for f in (home/"skills").glob("*/SKILL.md")})
    (out/"run.json").write_text(json.dumps(meta, indent=2))
    with concurrent.futures.ThreadPoolExecutor(max_workers=3) as pool:
        rows = list(pool.map(lambda c: run(c, out, args.codex, args.model, args.effort), selected))
    if digest(home / "AGENTS.md") != meta["agents"] or meta["skills"] != {
            f.parent.name: digest(f) for f in (home / "skills").glob("*/SKILL.md")}:
        (out / "settings-changed").touch()
        raise SystemExit("Installed instructions changed during the run")
    raise SystemExit(0 if all(r["complete"] for r in rows) else 1)
