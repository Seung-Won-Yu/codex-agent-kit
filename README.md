[![Codex Agent Kit — 요청부터 검증까지 네 개의 키로 체험하기](assets/cover.png)](https://seung-won-yu.github.io/codex-agent-kit/)

# Codex Agent Kit

한국어로 요청하면 작업에 맞는 스킬을 고르고, 필요할 때 탐색·리뷰·검증을 나눠 맡기는 개인용 Codex 설정입니다.

**[사용법 체험하기](https://seung-won-yu.github.io/codex-agent-kit/)** · [결과물 전후 비교](https://seung-won-yu.github.io/codex-agent-kit/#showroom) · [스킬 79개](https://seung-won-yu.github.io/codex-agent-kit/#skills) · [설치](#설치)

## 이렇게 씁니다

| 요청 | 처리 방식 |
| --- | --- |
| “390px 화면에서 업무 목록이 잘려. 지금 디자인은 유지해줘.” | 패널 너비를 수정하고 양쪽 여백과 넓은 화면을 확인합니다. |
| “주문 조회가 느려. 첨부한 실행 계획으로 원인만 찾아줘.” | 쿼리 계획을 분석하고 인덱스 후보를 제안합니다. DB는 변경하지 않습니다. |
| “결제 변경을 리뷰해줘. 중복 결제 위험부터 봐줘.” | 결제 경로를 검토하고 재현 조건과 근거를 정리합니다. |

기본 설정은 **GPT-6.3 Astra xhigh**입니다. 독립적인 탐색·검증은 **GPT-6.2 Sol medium**, 심층 리뷰는 **Sol high**가 맡습니다. [에이전트별 요청 예시](https://seung-won-yu.github.io/codex-agent-kit/#agents)

## 설치

macOS에서 Codex를 설치한 뒤 실행하세요. 기본 설치는 개인 설정에 병합합니다. 같은 이름의 파일은 백업 후 갱신하고 기존 `config.toml`은 유지합니다.

```bash
git clone https://github.com/Seung-Won-Yu/codex-agent-kit.git
cd codex-agent-kit
./scripts/install.sh
codex --profile astra
```

기본 스킬 **34개**와 프로젝트용 **11개**가 포함됩니다. 프로젝트 팩은 [연결한 저장소](docs/specialists.md)에서만 보입니다. 선택 스킬 **34개**는 Python 3와 로그인한 GitHub CLI로 필요한 분야만 추가하세요.

```bash
python3 scripts/install-specialists.py --apply --group backend database
```

<details>
<summary>모델, 스킬 그룹과 설치 옵션</summary>

- `codex --profile astra`와 `codex --profile sol`은 각각 high로 시작합니다. 모델 접근은 계정에 따라 달라집니다.
- `--group`은 `core`, `design`, `games`, `frontend`, `backend`, `database`, `analysis`를 조합할 수 있습니다. [분야별 목록과 출처](docs/specialists.md)
- `./scripts/install.sh --with-config`는 기존 설정을 백업하고 Astra xhigh와 `workspace-write`가 설정된 [기본 파일](config/codex.config.sample.toml)로 교체합니다.
- `--plugins`는 플러그인 10개를 설치합니다. `--exact`는 기존 개인 에이전트·스킬·팩을 옮기고 교체하므로 새 환경에만 권장합니다.

</details>

## 검증 결과

개인 설치본을 포함한 환경에서 Astra가 한국어 요청 **105/105**건의 담당을 맞혔고, **104/105**건에서 10개 판정이 모두 일치했습니다. 두 모델이 각각 10개 과제를 수행한 별도 실험에서는 **20/20**건에서 예상 스킬을 읽었습니다.

분류 토큰은 이전 1,649,942개에서 1,715,309개로 3.96% 늘었습니다. [측정 조건과 한계](docs/evaluations/2026-12-23-refresh.md) · [실무 결과물 10건](docs/evaluations/2026-12-22-work.md)

<details>
<summary>모델 호출 없이 검사하기</summary>

Python 3와 PyYAML이 필요합니다.

```bash
python3 -B scripts/validate-skills.py --root . --static
python3 -B -m unittest discover -s scripts -p 'test_*.py'
python3 -B scripts/compare_routing.py --refresh
```

</details>

[전역 규칙](AGENTS.md) · [구조](docs/architecture.md) · [스킬 목록](docs/skill-catalog.md) · [출처와 라이선스](NOTICE.md)
