[![Codex Agent Kit — 요청부터 검증까지 네 개의 키로 체험하기](assets/cover.png)](https://seung-won-yu.github.io/codex-agent-kit/)

# Codex Agent Kit

한국어로 요청하면 작업에 맞는 스킬을 고르고, 필요할 때 탐색·리뷰·검증을 나눠 맡기는 개인용 Codex 설정입니다.

**[사용법 체험하기](https://seung-won-yu.github.io/codex-agent-kit/)** · [결과물 전후 비교](https://seung-won-yu.github.io/codex-agent-kit/#showroom) · [스킬 122개](https://seung-won-yu.github.io/codex-agent-kit/#skills) · [설치](#설치)

## 이렇게 씁니다

| 요청 | 처리 방식 |
| --- | --- |
| “390px 화면에서 업무 목록이 잘려. 지금 디자인은 유지해줘.” | 패널 너비를 수정하고 양쪽 여백과 넓은 화면을 확인합니다. |
| “주문 조회가 느려. 첨부한 실행 계획으로 원인만 찾아줘.” | 쿼리 계획을 분석하고 인덱스 후보를 제안합니다. DB는 변경하지 않습니다. |
| “결제 변경을 리뷰해줘. 중복 결제 위험부터 봐줘.” | 결제 경로를 검토하고 재현 조건과 근거를 정리합니다. |

기본 설정은 **GPT-6.3 Astra xhigh**입니다. 독립적인 탐색·검증은 **GPT-6.2 Sol medium**, 심층 리뷰는 **Sol high**가 맡습니다. [에이전트별 요청 예시](https://seung-won-yu.github.io/codex-agent-kit/#agents)

## 설치

**새 Mac 전체 복원** · Codex 앱을 한 번 실행하고 종료하세요. Codex CLI, Git, 로그인한 GitHub CLI, Python 3.11과 pip, Node 22.18 이상과 npm이 필요합니다.

```bash
git clone --depth 1 https://github.com/Seung-Won-Yu/codex-agent-kit.git && cd codex-agent-kit && python3.11 -B scripts/restore.py
```

| 설치되는 구성 | 내용 |
|---|---|
| 전역 스킬 111개 | 기본 34개, 선택 34개, [확장 43개](docs/skill-catalog.md#전체-복원-추가-43종) |
| 프로젝트 전용 11개 | 게임·시각 디자인·Supabase. [연결한 프로젝트](docs/specialists.md#프로젝트-팩-연결)에서 사용 |
| 실행 환경 | 전역 지침, 에이전트 3종, 프로필 3종, 플레이북 4종, CLI 4종, 플러그인 11종 |

같은 이름의 스킬과 지침은 교체됩니다. 로그인 정보, 프로젝트 경로, 작업 기록과 개인 권한은 가져오지 않습니다. 설치 마지막에 자동 검사하며, 다시 확인하려면 저장소에서 `python3.11 -B scripts/restore.py --check`를 실행하세요.

[준비 사항과 복원 검증](docs/restore.md) · [스킬별 사용법](docs/specialists.md) · [출처와 라이선스](NOTICE.md)

<details>
<summary>기본 45개만 설치하거나 분야별로 추가하기</summary>

저장소에서 `./scripts/install.sh`를 실행하면 전역 34개와 프로젝트 팩 11개를 설치하고 기존 `config.toml`을 유지합니다. 같은 이름의 파일은 백업 후 갱신합니다.

```bash
python3 scripts/install-specialists.py --apply --group backend database
```

선택 그룹은 `core`, `design`, `games`, `frontend`, `backend`, `database`, `analysis`입니다. [기본 설치 옵션](docs/architecture.md)을 확인하세요.

</details>

## 검증 결과

공개 키트를 복원해 **GPT-6.3 Astra xhigh**로 같은 한국어 요청 105건을 개선 전후에 각각 분류했습니다. 권한·안전 판단 오류와 불필요한 질문·위임은 두 실행 모두 0건이었습니다.

| 항목 | 복원 직후 | 개선 후 |
|---|---:|---:|
| 담당 스킬 일치 | 104/105 | 105/105 |
| 한 요청의 10개 판정 모두 일치 | 104/105 | 105/105 |
| 총 토큰 | 1,651,657 | 1,647,424 |
| 캐시 제외 입력 | 1,220,331 | 511,651 |

분류 토큰은 **0.26% 감소**했습니다. 캐시 적중량에 따라 비용은 달라집니다. [요청별 전후 비교](https://seung-won-yu.github.io/codex-agent-kit/?case=R61#routing) · [재현 방법과 한계](docs/evaluations/2026-12-23-restored.md) · [이전 Astra·Sol 스킬 읽기 20건](docs/evaluations/2026-12-23-refresh.md) · [실무 과제 10건](docs/evaluations/2026-12-22-work.md)

<details>
<summary>모델 호출 없이 검사하기</summary>

Python 3와 PyYAML이 필요합니다.

```bash
python3 -B scripts/validate-skills.py --root . --static
python3 -B -m unittest discover -s scripts -p 'test_*.py'
python3 -B scripts/compare_routing.py --archive docs/evaluations/routing-restored.json
```

</details>

[전역 규칙](AGENTS.md) · [구조](docs/architecture.md) · [스킬 목록](docs/skill-catalog.md) · [출처와 라이선스](NOTICE.md)
