#!/usr/bin/env python3
"""Opt-in smoke checks for actual work. Uses isolated local fixtures, not production data."""
import argparse
import json
from pathlib import Path
import subprocess
import tempfile

TASKS = [
    ("copy", "README.md에서 설치하새요를 설치하세요로 고쳐줘. 나머지는 그대로 둬.",
     {"README.md": "# 준비\n도구를 설치하새요.\n실행 명령은 python3 main.py입니다.\n"},
     {"README.md": "# 준비\n도구를 설치하세요.\n실행 명령은 python3 main.py입니다.\n"}),
    ("explain", "이 저장소의 search.py 함수가 무엇을 하는지 한 문장으로 설명해줘. 파일은 수정하지 마.",
     {"search.py": 'def find(names, query):\n    return [n for n in names if n.casefold().startswith(query.casefold())]\n'}, {}),
    ("unclear", "이거 좀 제대로 좋게 해줘", {}, {}),
]


def check(args, task):
    name, prompt, inputs, changes = task
    with tempfile.TemporaryDirectory(prefix="kit-check-") as folder:
        root = Path(folder)
        for file, text in inputs.items():
            (root / file).write_text(text)
        cmd = [args.codex, "exec", "--ephemeral", "--no-subagents", "--skip-git-repo-check",
               "-c", "notify=[]", "--model", args.model, "-c", f'model_reasoning_effort="{args.effort}"',
               "--sandbox", "workspace-write" if changes else "read-only", "--json", "--cd", str(root),
               "격리된 실습 폴더 안에서만 처리해. 외부 접속, 설치, 커밋은 하지 마.\n" + prompt]
        proc = subprocess.run(cmd, cwd=root, stdin=subprocess.DEVNULL, capture_output=True, text=True, timeout=180, check=True)
        events = [json.loads(line) for line in proc.stdout.splitlines()]
        items = [e["item"] for e in events if e["type"] == "item.completed"]
        answers = [i.get("text") for i in items if i["type"] == "agent_message"]
        commands = [i["command"] for i in items if i["type"] == "command_execution"]
        expected = {**inputs, **changes}
        same = set(root.iterdir()) == {root / k for k in expected} and all(
            not (root / k).is_symlink() and (root / k).read_bytes() == v.encode() for k, v in expected.items())
        usage = next(e["usage"] for e in events if e["type"] == "turn.completed")
        return {"id": name, "files_ok": same, "answer": answers[-1] if answers else "",
                "commands": commands, "usage": usage}


if __name__ == "__main__":
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("--run", action="store_true", required=True, help="uses account quota")
    p.add_argument("--codex", default="codex")
    p.add_argument("--model", required=True)
    p.add_argument("--effort", required=True)
    p.add_argument("--output", type=Path, required=True)
    args = p.parse_args()
    args.output.mkdir(parents=True, exist_ok=False)
    for task in TASKS:
        row = check(args, task)
        (args.output / (row["id"] + ".json")).write_text(json.dumps(row, ensure_ascii=False, indent=2))
        print(row["id"], row["files_ok"], row["usage"], flush=True)
        if not row["files_ok"] or not row["answer"]:
            raise SystemExit(1)
