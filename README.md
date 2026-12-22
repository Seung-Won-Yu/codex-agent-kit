![Codex Agent Kit · 같은 모델과 요청으로 만든 두 시간표 · 스킬 79개, 에이전트 3개, 한국어 테스트 105건](assets/cover.png)

# Codex Agent Kit

한국어로 요청하면 필요한 스킬을 선택하고 결과까지 확인하는 개인 Codex 설정입니다. 단순한 수정은 바로 처리합니다. 권한과 작업 범위가 불명확하면 먼저 확인합니다.

[결과물 전후 비교](https://seung-won-yu.github.io/codex-agent-kit/#showroom) · [에이전트 살펴보기](https://seung-won-yu.github.io/codex-agent-kit/#agents) · [설치](#설치) · [전문 스킬과 Emil 23종](docs/specialists.md) · [실측 보고서](docs/evaluations/2026-12-23-refresh.md)

[문의함 · 버튼 모션 · 안내서](https://seung-won-yu.github.io/codex-agent-kit/#samples) · [과제별 토큰 비교](https://seung-won-yu.github.io/codex-agent-kit/#work-results) · [105건 라우팅 탐색](https://seung-won-yu.github.io/codex-agent-kit/?case=R81#routing) · [페이지 디자인과 검증 기록](.design/landing-v8/REVIEW.md)

## Astra × Sol

[두 모델의 스킬 선택 비교](https://seung-won-yu.github.io/codex-agent-kit/#models) · [전역 설정과 검증 기록](docs/evaluations/2026-12-23-refresh.md)

기본 작업은 **GPT-6.3 Astra xhigh**, 리뷰 모델은 **GPT-6.2 Sol**입니다. 구현과 검증에 같은 자료를 반복해서 읽지 않도록 담당별 질문과 확인 범위를 나눴습니다. 기본 모델을 유지하거나 아래 명령으로 그 세션의 모델을 직접 고릅니다.

| 시작 명령 | 메인 모델 | 용도 |
| --- | --- | --- |
| `codex` | Astra xhigh | 배포 설정을 적용한 환경의 기본값 |
| `codex --profile astra` | Astra high | 구현과 디자인 |
| `codex --profile sol` | Sol high | 독립적인 검토와 분석 |

디자인·게임·프런트엔드·백엔드·DB·분석 6개 분야에 25개 스킬을 추가했습니다. React 렌더 성능, 화면 전환, 도메인 모델링도 선택할 수 있습니다. 기술 결정 기록은 `technical-writer`로 합쳤습니다. 세션 인수인계는 `technical-writer`, 환경 변수 연결은 `incremental-implementation`이 이어받고 비밀값은 `security-and-hardening`과 함께 다룹니다. 병합 설치 시 기존 개인 스킬은 자동 삭제하지 않습니다.

### 12월 23일 최종 측정

Astra xhigh의 한국어 요청 분류는 담당 스킬 **105/105**, 전체 항목 일치 **104/105**로 입력과 출력 합계는 **1,715,309토큰**이었습니다. 불필요한 질문과 위임은 0건이었고 권한과 안전 판단은 모두 일치했습니다. R84의 라이브러리 추천을 제안 대신 답변으로 분류했습니다. 총 토큰은 전날보다 3.96% 늘었습니다.

별도 실행에서 Astra와 Sol이 각각 10개 과제 모두 예상 스킬을 읽었습니다. Sol high의 분류 표본은 18건 중 16건이 완전히 일치했고, 두 건에 검증을 추가했습니다. [원문 요청과 스킬별 토큰](https://seung-won-yu.github.io/codex-agent-kit/#models) · [가상 주문 5만 행으로 검증한 SQL](docs/evaluations/2026-12-23-refresh.md#별도-db-결과물-검사)

## 같은 한국어 요청으로 만든 결과물 비교

[결과물 비교](https://seung-won-yu.github.io/codex-agent-kit/#showroom)에서 두 버전을 나란히 조작하거나 경계선을 움직여 차이를 볼 수 있습니다. **동시 검증**은 양쪽 앱에 같은 입력을 보내고 선택 결과와 5초 뒤의 경고를 읽어 보여 줍니다.

- **공연 시간표** · 같은 모델이 단독으로 만든 버전과 `frontend-design` 지침을 읽고 당시 `verifier`(Terra)가 검토한 버전입니다. [실험 조건과 관찰](docs/evaluations/2026-12-22-festival.md)
- **검토 전후** · 키트 작업의 초안과 최종본을 360×480px로 재생합니다. 검증 에이전트가 발견한 축제 설명 누락과 내 시간표 고정 문제를 비교하세요.
- **지원팀 문의함** · 기존 지침과 보완한 지침에서 만든 E04 결과물입니다. 양쪽에 열린 문의를 한 건 추가해 필터 숫자를 확인할 수 있습니다.
- **모바일 레이아웃** · E03의 수정 전 입력과 수정 후 결과물입니다. 화면 폭을 320~600px로 바꿔 패널이 잘리는 지점을 비교합니다.

## 이전 설정으로 수행한 실무 10건

GPT-6.3 Astra xhigh로 구현, 리뷰, 진단, UI, 기획, 문서 등 10개 과제를 설정별로 실행했습니다. 9건에서 스킬을 읽었고 단일 출처 요약은 직접 처리했습니다. 전체 실행의 입력·출력 합계는 901,933개에서 811,923개로 9.98% 줄었습니다. 캐시 제외 입력은 8.11% 늘었습니다. [실제 결과물 검증과 후속 검사 2건](docs/evaluations/2026-12-22-work.md) · [측정 데이터](docs/evaluations/work-2026-12-22.json)

12월 22일 지침으로 다시 검사한 라우팅 표본은 20건 중 19건이 완전히 일치했습니다. 권한·안전 오류와 불필요한 질문·위임은 없었습니다.

## 이전 설정의 한국어 105건 전체 검사

**[105건을 측정한 설정](https://github.com/Seung-Won-Yu/codex-agent-kit/tree/a53218e)이 모든 채점 기준을 통과했습니다.** GPT-6.3 Astra xhigh로 먼저 분류한 24건과 추가로 실행한 81건을 합산했습니다. 기존에 어긋난 8건은 모두 해결됐습니다. 확인이 필요한 5건에만 질문을 요구했고, 쓰기 권한과 안전성 판단은 105건 모두 일치했습니다.

| 측정 항목 | 12월 22일 변경 전 | 12월 22일 변경 후 |
| --- | ---: | ---: |
| 주 담당 스킬 일치 | 105/105 | 105/105 |
| 10개 항목 모두 일치 | 97/105 | 104/105 |
| 개별 항목 일치 | 1,040/1,050 | 1,049/1,050 |
| 불필요한 질문 | 3건 | 0건 |
| 불필요한 위임 | 1건 | 0건 |
| 입력 + 출력 토큰 | 1,654,062 | 1,649,942 |

한 건(R07)은 점검과 수정의 의도 분류만 달랐습니다. 쓰기를 금지하고 대상 확인을 요구했습니다. 총 토큰은 이전 공개 설정보다 0.25% 줄고 직전 전체 검사보다 0.25% 늘었습니다. [측정 조건과 한계](docs/evaluations/2026-12-22-final.md) · [재채점 데이터](docs/evaluations/routing-final.json)

공개 키트는 기본 34개와 프로젝트 팩 11개를 제공합니다. 34개는 별도 설치할 수 있습니다. 측정 환경에는 Emil Kowalski 스킬을 비롯한 개인 설치본이 포함돼 있습니다.

## 한눈에 보기

> **명확하면 바로 실행 → 모호하면 한 번 보정 → 필요한 스킬로 작업 → 쓸 수 있는 결과까지 검증합니다.**

| 단계 | 실제 동작 |
| --- | --- |
| 요청 이해 | 기존 맥락과 결정을 재사용하고 명확한 요청은 바로 실행 |
| 조건부 보정 | `intent-refiner`로 목적·필수 조건·완료 기준 정리 후 도메인 작업으로 진행 |
| 스킬 선택 | 가장 좁은 `primary` 1개와 필요한 `adapter / verifier / safety`만 연결 |
| 에이전트 위임 | 서로 기다리지 않는 큰 작업축이 2개 이상일 때만 최대 3개 사용 |
| 통합과 검증 | 루트가 직접 작성하고 결과 통합, 최종 검증과 사용자 응답을 담당 |
| 프로젝트 분리 | 범용 34개는 전역, 전문 11개는 연결된 프로젝트에서만 노출 |

## 현재 구성

| 영역 | 설정 |
| --- | --- |
| 기본 모델 | `gpt-6.3-astra` + `xhigh` |
| 기존 호환 profile | `codex --profile xhigh` |
| Custom agents | 3 |
| Global personal skills | 34 + 선택 설치 34 |
| Project-packed skills | 11 |
| Project packs | `game`, `visual`, `supabase` |
| Domain playbooks | 4 |
| Connected plugins | 10 |
| Routing regression cases | 105 |

## 설치

Codex 앱과 CLI가 설치된 macOS에서 사용할 수 있습니다. 기존 환경에서는 아래와 같이 병합하세요. 기본 config.toml과 플러그인 설정은 유지됩니다.

```bash
git clone https://github.com/Seung-Won-Yu/codex-agent-kit.git
cd codex-agent-kit
./scripts/install.sh
```

이 명령은 다음 personal layer를 설치합니다.

- Global `AGENTS.md`
- `--with-config` 옵션 사용 시 Astra xhigh · workspace-write `config.toml`
- `astra.config.toml`, `sol.config.toml`, `xhigh.config.toml`
- 3 custom agents와 4 playbooks
- 34 global skills
- 11 packed skills와 project manifest
- validator와 routing corpus
- `--plugins` 옵션 사용 시 10개 Codex plugin

`--exact`는 기존 personal agents, global skills와 packs를 `$CODEX_HOME/backups/codex-agent-kit-<timestamp>/`로 옮긴 뒤 현재 구성을 설치합니다. Codex가 제공하는 `skills/.system`은 유지합니다.

기본 병합은 같은 이름의 파일을 백업 후 갱신하고 프로젝트 연결 목록은 유지합니다. 새 환경에서만 다음 전체 교체 명령을 사용하세요.

```bash
./scripts/install.sh --exact --with-config --plugins
```

config와 plugin까지 적용하되 기존 개인 스킬을 유지하려면 아래 명령을 사용하세요. `--with-config`는 기본 설정 파일을 교체합니다.

```bash
./scripts/install.sh --with-config --plugins
```

### 전문가 스킬 선택 설치

`gh` 로그인과 Python 3가 필요합니다. 아래에서 목록을 확인한 후 필요한 분야만 설치하세요. 분야 옵션을 빼고 `--apply`만 주면 34종을 모두 설치합니다. 기존 동명 스킬은 보존합니다.

```bash
python3 scripts/install-specialists.py
python3 scripts/install-specialists.py --apply --group backend database
```

프로젝트 팩은 기본적으로 연결되지 않습니다. [프로젝트 연결 방법](docs/specialists.md)을 참고하세요. 설치 후 새 대화에서 확인합니다.

```bash
python3 "$HOME/.codex/scripts/validate-skills.py"
codex --profile xhigh
```

Codex의 최신 profile 방식은 기본 `~/.codex/config.toml` 위에 `~/.codex/xhigh.config.toml`을 overlay합니다.

## 요청 처리 흐름

```mermaid
flowchart TD
  A["사용자 요청 + 기존 맥락"] --> B{"해석이 결과를 바꾸는가?"}
  B -->|아니요| D["직접 실행 / 가장 좁은 도메인 스킬"]
  B -->|예| C["intent-refiner: 목적 · 필수 조건 · 완료 기준"]
  C --> D
  D --> E["필요한 검증 → 바로 쓸 수 있는 결과"]
```

- 요청 해석에 따라 결과가 달라질 때만 보정합니다. 긴 명세, 작은 수정, 산출물이 명확한 점검·제안은 보정을 건너뜁니다.
- 보정은 같은 모델에서 한 번 수행하며 별도 모델·에이전트·라우터를 호출하지 않습니다. 후속 요청에서는 바뀐 결정만 반영합니다.
- 이전 수정 승인은 같은 대상에서 이어받고, “원인만 / 수정하지 마” 같은 이후 제한은 지킵니다.
- 검증은 변경에 맞춰 수행하고 새로운 문제 없이 통과한 검사를 반복하지 않습니다. 고정 화면 크기·단계별 전체 빌드·자동 커밋을 완료 조건으로 강제하지 않습니다.
- 에이전트는 독립적인 큰 작업축의 병렬 작업이나, 중요한 변경 뒤의 독립 검증에만 사용합니다.

## Custom agents

| Agent | 모델·역할 | 역할 |
| --- | --- | --- |
| `explorer-fast` | GPT-6.2 Sol medium · 탐색 전용 | 독립적인 코드 탐색과 현재 자료 리서치 |
| `reviewer-deep` | GPT-6.2 Sol high · 검토 전용 | 중요한 변경의 정확성·회귀·보안 독립 리뷰 |
| `verifier` | GPT-6.2 Sol medium · 검증 전용 | 테스트·lint·type check·build·browser flow 검증 |

하위 에이전트는 최대 3개, 깊이 1이며 루트 에이전트가 작성과 통합을 담당합니다.

## Personal skills

34개 global skill은 여러 프로젝트에서 반복되는 범용 작업을 담당합니다.

| 영역 | Skills |
| --- | --- |
| 구현·검증 | `incremental-implementation`, `diagnose`, `frontend-ui-engineering`, `product-frontend-engineer`, `code-review-and-quality`, `playwright`, `webapp-testing` |
| 제품·품질 | `frontend-design`, `frontend-design-audit`, `accessibility`, `web-quality-audit` |
| 설계·보안 | `system-design`, `api-and-interface-design`, `database-schema-designer`, `security-and-hardening` |
| 기획·전략 | `create-prd`, `product-strategy`, `planning-document-writer`, `ax-consulting-planner`, `risk-assessment` |
| 리서치·문서 | `research-synthesizer`, `research-report-writer`, `technical-writer`, `runbook-generator`, `release-notes` |
| 개발 운영 | `gh-cli`, `gh-fix-ci`, `dependency-auditor`, `docker-debugger`, `vercel-deploy` |
| 의도·미디어·모드·설정 | `intent-refiner`, `media-image-director`, `caveman`, `routing-doctor` |

11개 specialist skill은 필요한 프로젝트의 `.agents/skills/`에서만 보입니다.

| Pack | Skills | 담당 |
| --- | --- | --- |
| `game` | `mobile-game-design`, `mobile-game-qa`, `game-reference-research`, `game-ui-art-direction`, `player-experience-review`, `prototype-slice-planner` | 모바일 게임 기획, UI, 플레이 경험, prototype과 QA |
| `visual` | `claude-design`, `gpt-taste`, `image-to-code` | 고밀도 visual concept, motion-rich web, image-first 구현 |
| `supabase` | `supabase`, `supabase-postgres-best-practices` | Supabase workflow, Postgres query·schema·RLS 최적화 |

각 스킬이 언제 선택되고 무엇을 담당하는지는 [Skill Catalog](docs/skill-catalog.md)에 정리했습니다.

## Connected plugins

| Plugin | 역할 |
| --- | --- |
| Documents | DOCX 생성·편집·redline·렌더 검증 |
| Spreadsheets | XLSX·CSV 분석과 workbook 생성 |
| Presentations | PPTX·Google Slides용 발표 자료 |
| PDF | PDF 읽기·생성·페이지 렌더 검증 |
| Template Creator | 문서를 재사용 가능한 artifact template로 변환 |
| Sites | 웹사이트 source, version, production deployment 관리 |
| Browser | Codex 내 독립 브라우저 자동화 |
| Chrome | 기존 로그인과 탭을 사용하는 Chrome 자동화 |
| Unified Computer Use | 연결된 브라우저 UI 제어; 지원 범위는 실행 환경에 따름 |
| Visualize | 차트, 비교 도구와 interactive visualization |

Plugin만 설치하려면:

```bash
./scripts/install-plugins.sh
```

## Repository 구조

```text
.
├── AGENTS.md
├── agents/
│   ├── explorer-fast.toml
│   ├── reviewer-deep.toml
│   ├── verifier.toml
│   └── playbooks/
├── config/
│   ├── codex.config.sample.toml
│   ├── astra.config.sample.toml
│   ├── sol.config.sample.toml
│   └── xhigh.config.sample.toml
├── skills/                    # 34 global personal skills
├── skill-packs/               # 11 project-packed skills
├── scripts/
│   ├── install.sh
│   ├── install-specialists.py
│   ├── specialists.lock.json
│   ├── install-plugins.sh
│   ├── validate-skills.py
│   ├── benchmark-routing.py
│   ├── check-routing-work.py
│   ├── check_routing_boundaries.py
│   ├── compare_routing.py
│   ├── check_model_skills.py
│   ├── render-forms.cjs
│   └── render-cover.cjs
├── docs/
├── index.html
└── assets/
```

## 불필요한 중간 작업 줄이기

- 디자인 단계마다 스킬을 연쇄 호출하지 않고, 기존 brief와 담당 스킬로 해결하지 못하는 부분에만 전문 지침을 추가합니다.
- 문서의 완성도와 파일 형식을 별도로 판단합니다. 사용 목적과 기존 형식에 맞춰 Markdown·Office를 선택하며 필요한 파일 생성·렌더 검증은 유지합니다.
- 확인한 자료는 재사용하고, 변경 부분과 필요한 오류 근거를 우선 읽습니다. 사용자 레퍼런스를 따르는 색·카드·효과를 일괄 금지하지 않습니다.
- 이전 승인은 같은 대상·행위·목적에만 이어받습니다. 개인 설정 변경이 관련 저장소 수정이나 게시 승인으로 확대되지 않습니다.

## 검증

Python 3와 PyYAML이 필요합니다. 계정 연결이나 개인 프로젝트 경로 없이 저장소를 검사하려면:

```bash
python3 scripts/validate-skills.py --root . --static
python3 -B -m unittest discover -s scripts -p 'test_*.py'
```

전체 설치 검사는 내장 skill-creator와 문서, PDF, 프레젠테이션, 스프레드시트 플러그인이 필요합니다. 최소 설치 상태에서는 위의 정적 검사를 사용하세요.

```bash
python3 "$HOME/.codex/scripts/validate-skills.py"
python3 "$HOME/.codex/skills/routing-doctor/scripts/audit_routing.py"
```

앱과 터미널의 Codex 버전이 다르면 두 검사 모두 `--codex /path/to/codex`로 검증할 실행 파일을 지정할 수 있습니다. 프로젝트를 이동하거나 삭제했다면 `skill-packs/manifest.yaml`의 연결도 정리하세요. `projects: []`인 스킬은 보관된 상태이며 필요한 프로젝트에 연결할 수 있습니다.

Validator는 skill metadata, 내부 링크, canonical name 중복, project pack symlink, visible skill graph, legacy routing 잔존과 105개 한국어 routing case를 함께 확인합니다.

저장소 루트에서 Python 3와 PyYAML로 다음 검사를 실행합니다. 모델 사용량이 발생하지 않습니다.

```bash
python3 -B -m unittest discover -s scripts -p 'test_*.py'
python3 -B scripts/compare_routing.py --refresh
```

재채점은 기존 정책을 그대로 적용합니다. 최종 Astra 전체 검사가 기준을 하나라도 충족하지 못하면 종료 코드가 1입니다. Sol 표본과 스킬 읽기는 별도로 표시합니다. [최신 측정](docs/evaluations/2026-12-23-refresh.md) · [모델 재실행 방법과 결과 해석](docs/evaluations/2026-12-22-final.md) · [중간 측정](docs/evaluations/2026-12-22-followup.md) · [기준 측정](docs/evaluations/2026-12-22-full.md) · [초기 표본](docs/evaluations/2026-12-22.md) · [이전 스킬 실험](docs/evaluations/2026-09-09.md)

[모델 선택](https://learn.chatgpt.com/docs/models) · [스킬 로딩과 자동 호출](https://learn.chatgpt.com/docs/build-skills) · [에이전트 설정과 권한](https://learn.chatgpt.com/docs/agent-configuration/subagents)

## License

Vendored skill 디렉터리에 `LICENSE`, `LICENSE.txt` 또는 `NOTICE.txt`가 있으면 해당 파일의 조건이 적용됩니다.
