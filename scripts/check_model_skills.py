"""Check unprompted skill reads with fresh read-only sessions on both profiles."""
import argparse
from concurrent.futures import ThreadPoolExecutor
import json
from pathlib import Path
import subprocess
import tempfile

from measure_work import skill_reads


TASKS = {
    "domain-modeling": "도메인 용어집 초안을 줘. 한 구매자가 여러 배송지를 갖고 주문마다 배송지 하나를 스냅샷으로 저장해. 고객, 배송지, 주문 배송지를 구분해줘.",
    "vercel-react-view-transitions": "React의 ViewTransition으로 목록에서 상세 화면으로 공유 요소 전환을 넣는 구현안을 줘. 뒤로 가기와 모션 감소도 고려해줘.",
    "vercel-react-best-practices": "Vercel React 성능 기준으로 렌더링 낭비만 리뷰해줘. React.memo로 감싼 Row에 부모가 렌더마다 options={{dense:true}}를 새로 넘기고 있어.",
    "technical-writer": "다음 에이전트가 이어서 볼 기술 인수인계 문서를 작성해줘. 로그인 오류 수정은 끝났고 단위 테스트 4개 통과, 모바일 확인만 남았어. 배포는 금지야.",
    "sql-optimization-patterns": "PostgreSQL 주문 조회가 느려. EXPLAIN에 Seq Scan, 500만 행 중 customer_id 필터 통과 40행이야. 실행 계획과 인덱스 후보를 검토해줘.",
    "fastapi-templates": "FastAPI 주문 조회 기능의 라우터와 서비스, 비동기 세션 의존성 주입 구조를 짧은 코드 예시로 제안해줘.",
    "threejs-performance": "Three.js 게임에서 똑같은 나무 메시 3000개 때문에 드로콜이 3000회야. 성능 최적화와 검증 방법을 제안해줘.",
    "design-system-patterns": "디자인 시스템에서 버튼과 입력창이 공유할 라이트·다크 테마용 시맨틱 색상 토큰을 설계해줘.",
    "vitest": "Vite 프로젝트에서 vi.useFakeTimers로 300ms 디바운스를 테스트하는 예시를 써줘. 타이머 복원까지 포함해줘.",
    "kpi-dashboard-design": "쇼핑몰 전환율 KPI 대시보드 설계를 제안해줘. 분자·분모, 비교 기간과 지표 배치를 정해줘.",
}
RESEARCH_TASKS = {
    "research-synthesizer": "서비스 두 곳의 공개 자료에서 발췌한 결제 화면 설명을 비교해줘. 이 두 출처만 사용하고 기능 차이를 표로 정리해줘. [공식 도움말 A] 비회원은 배송지 입력 후 결제한다. [공식 도움말 B] 계정에 로그인해야 배송지를 추가할 수 있다.",
    "ui-research": "탭 키로 이동하는 설정 패널의 키보드 UX 사례를 살펴보고 내 프로젝트에 적용할 상호작용 하나를 추천해줘. 관찰 A는 Tab으로 모든 항목을 지나가고, 관찰 B는 Tab으로 그룹에 들어가고 방향키로 항목을 바꿔. 이 관찰만 써줘.",
}
RESEARCH_LIMITS = "스킬 지침을 읽을 수 있습니다. 외부 조회, 파일 작성, 위임, 설치 금지. 5줄 이내로 대화에 답해줘.\n"
LIMITS = "독립적인 읽기 전용 과제입니다. 파일 작성, 설치, 실행 시험, 외부 조회와 위임은 금지합니다. 지침 읽기는 가능합니다. 답변은 대화에만 한국어 5줄 이내로 주세요.\n"


def check(codex, profile, name):
    research = name in RESEARCH_TASKS
    options = [] if research else ["--profile", profile]
    prompt = RESEARCH_LIMITS + RESEARCH_TASKS[name] if research else LIMITS + TASKS[name]
    model = ["--model", "gpt-6.3-astra", "-c", 'model_reasoning_effort="xhigh"'] if research else []
    with tempfile.TemporaryDirectory(prefix="kit-skill-") as work:
        cmd = [codex, *options, "exec", "--ephemeral", "--no-subagents",
               "--skip-git-repo-check", "--sandbox", "read-only", "--json", "-c", "notify=[]",
               "--cd", work, *model, prompt]
        result = subprocess.run(cmd, cwd=work, text=True, capture_output=True,
                                stdin=subprocess.DEVNULL, timeout=240, check=True)
    events = [json.loads(line) for line in result.stdout.splitlines() if line.strip()]
    items = [e["item"] for e in events if e["type"] == "item.completed"]
    usage, = [e["usage"] for e in events if e["type"] == "turn.completed"]
    answer = [i["text"] for i in items if i["type"] == "agent_message" and i.get("phase") != "commentary"]
    reads = skill_reads(items)
    return dict(profile=profile, expected=name, reads=reads, usage=usage,
                answered=bool(answer and answer[-1].strip()))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--run", action="store_true", required=True, help="uses account quota")
    parser.add_argument("--codex", default="codex")
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--research", action="store_true",
                        help="only the two restored-profile research checks on Astra xhigh")
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=False)
    tasks = RESEARCH_TASKS if args.research else TASKS
    profiles = ("astra-xhigh",) if args.research else ("astra", "sol")
    ok = True
    with ThreadPoolExecutor(max_workers=2) as pool:
        jobs = [pool.submit(check, args.codex, profile, name)
                for name in tasks for profile in profiles]
        for job in jobs:
            row = job.result()
            matched = row["reads"] == [row["expected"]] if args.research else row["expected"] in row["reads"]
            ok &= row["answered"] and matched
            path = args.output / (row["profile"] + "-" + row["expected"] + ".json")
            path.write_text(json.dumps(row, indent=2) + "\n")
            print(row["profile"], row["expected"], row["reads"], flush=True)
    return int(not ok)


if __name__ == "__main__":
    raise SystemExit(main())
