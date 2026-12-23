# 작업에 맞는 스킬 선택

한 요청에서 결과를 책임지는 스킬을 하나 정합니다. 같은 분야의 다른 스킬은 필요한 규칙이나 검증 방법이 빠진 경우에만 해당 부분을 봅니다. 스킬을 찾기 위해 별도 모델을 호출하지 않습니다.

## 선택 설치 34종

```bash
python3 scripts/install-specialists.py
python3 scripts/install-specialists.py --apply
```

Python 3와 로그인한 GitHub CLI가 필요합니다. [설치 목록](../scripts/specialists.lock.json)에 커밋과 파일별 SHA-256을 고정했습니다. 설치기는 Markdown과 메타데이터만 받아 해시를 대조하고 스킬 단위로 설치합니다. 같은 이름이 있으면 건너뜁니다. 별도 경로에서 먼저 확인하려면 `--dest`로 빈 경로를 지정합니다.

| 요청 예시 | 담당 | 확인할 결과 |
| --- | --- | --- |
| 테스트부터 쓰고 이 버그를 고쳐줘 | `tdd` | 같은 공개 동작을 검증하는 테스트의 실패와 통과 |
| 이 모듈이 구현을 너무 많이 노출해. 개선안만 줘 | `codebase-design` | 호출자가 알아야 하는 정보와 테스트 경계의 변화 |
| React 컴포넌트 옵션이 너무 많아 | `vercel-composition-patterns` | 사용 예, 조합 방식, 기존 호출부 호환성 |
| Vercel 기준으로 UI 코드만 점검해줘 | `web-design-guidelines` | 번들에 포함된 규칙과 파일별 근거 |
| Next.js 요청이 느린 원인만 찾아줘 | `next-performance` | 서버와 브라우저 중 어느 구간이 느린지 보여주는 측정값 |
| 첫 화면 JS 묶음에 중복된 모듈이 있나 봐줘 | `next-bundle-optimizer` | 초기 로드에 포함되는 의존성과 경로별 근거 |

[Matt Pocock의 엔지니어링 스킬](https://github.com/mattpocock/skills/tree/6634aff3416b6cd9cc6ac825ab68349096ff35eb/skills/engineering), [Vercel Agent Skills](https://github.com/vercel-labs/agent-skills/tree/18e8440f8e9eebe072fe1617bf19af957e942a97/skills), [Next.js 공식 저장소](https://github.com/vercel/next.js/tree/0c4f257d5b5e752c3d1d64e2be25c0006d4b6956/skills)에서 가져옵니다. TDD는 합의된 테스트 범위를 재사용하도록 조정합니다. Next.js는 프로젝트 버전이 제공하는 명령부터 확인합니다. 진단만 요청받으면 기존 증거를 사용하고 자료가 부족하면 한계를 밝힙니다.

### 이번에 추가한 선택 스킬

| 요청 | 담당 | 확인할 경계 |
| --- | --- | --- |
| React 목록에서 상세로 공유 요소 전환 | `vercel-react-view-transitions` | 프레임워크 지원, 뒤로 이동, 모션 감소 |
| React.memo가 있는데도 다시 렌더되는 원인 | `vercel-react-best-practices` | 객체 참조, 비용 측정, 버전 호환성 |
| 주문과 배송 용어를 도메인 용어집으로 정리 | `domain-modeling` | 코드와 용어의 일치, 독립 ADR과 구분 |

[React 성능](https://github.com/vercel-labs/agent-skills/tree/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/react-best-practices) · [화면 전환](https://github.com/vercel-labs/agent-skills/tree/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/react-view-transitions) · [도메인 모델링](https://github.com/mattpocock/skills/tree/6634aff3416b6cd9cc6ac825ab68349096ff35eb/skills/engineering/domain-modeling)

세 스킬에는 짧은 진입 지침과 원문 `UPSTREAM.md`가 있습니다. 필요한 규칙만 따로 읽습니다. React 성능은 기존 개인 설치본의 70개 규칙과 대조했으며 공개 키트에서도 설치할 수 있게 했습니다. 설치할 대상을 고르려면 `python3 scripts/install-specialists.py --apply --only domain-modeling vercel-react-view-transitions`처럼 이름을 나열하세요.

## 풀스택 분야별 선택 설치

저장소에서 `python3 scripts/install-specialists.py --apply --group backend database`처럼 필요한 분야를 조합합니다. `core`는 위 9개를 선택합니다. 동일한 스킬은 다시 설치하지 않습니다.

별은 2026-12-23 확인한 GitHub 원본 저장소 전체 기준입니다. 개별 스킬의 사용량이나 품질 순위로 해석하지 않습니다. 링크는 설치 버전으로 고정했습니다.

| 분야 | 스킬과 출처 | 쓰임새 | 저장소 별 |
| --- | --- | --- | ---: |
| 디자인 · `design` | [design-system-patterns](https://github.com/wshobson/agents/tree/1421b78781bfd63caf90358cfbe8fa18d37589bc/plugins/ui-design/skills/design-system-patterns) | 디자인 토큰과 테마 | 44,028 |
| 디자인 · `design` | [interaction-design](https://github.com/wshobson/agents/tree/1421b78781bfd63caf90358cfbe8fa18d37589bc/plugins/ui-design/skills/interaction-design) | 로딩부터 실패·재시도까지 피드백 설계 | 44,028 |
| 디자인 · `design` | [tailwind-design-system](https://github.com/wshobson/agents/tree/1421b78781bfd63caf90358cfbe8fa18d37589bc/plugins/frontend-mobile-development/skills/tailwind-design-system) | Tailwind 컴포넌트와 변형 규칙 | 44,028 |
| 게임 · `games` | [godot-gdscript-patterns](https://github.com/wshobson/agents/tree/1421b78781bfd63caf90358cfbe8fa18d37589bc/plugins/game-development/skills/godot-gdscript-patterns) | Godot 씬과 신호 연결 | 44,028 |
| 게임 · `games` | [unity-ecs-patterns](https://github.com/wshobson/agents/tree/1421b78781bfd63caf90358cfbe8fa18d37589bc/plugins/game-development/skills/unity-ecs-patterns) | Unity ECS와 작업 순서 | 44,028 |
| 게임 · `games` | [threejs-interaction](https://github.com/CloudAI-X/threejs-skills/tree/208aaaf983468db1eb9d110ad3cb53afbd0039eb/skills/threejs-interaction) | Three.js 오브젝트 선택과 드래그 | 5,539 |
| 게임 · `games` | [threejs-performance](https://github.com/CloudAI-X/threejs-skills/tree/208aaaf983468db1eb9d110ad3cb53afbd0039eb/skills/threejs-performance) | Three.js 프레임·GPU 병목 | 5,539 |
| 게임 · `games` | [threejs-animation](https://github.com/CloudAI-X/threejs-skills/tree/208aaaf983468db1eb9d110ad3cb53afbd0039eb/skills/threejs-animation) | 3D 골격 애니메이션과 블렌딩 | 5,539 |
| 프런트엔드 · `frontend` | [vite](https://github.com/antfu/skills/tree/33347c73b1227a4e15ee653fc4d617ac2e820b86/skills/vite) | Vite 설정과 빌드 | 6,166 |
| 프런트엔드 · `frontend` | [vitest](https://github.com/antfu/skills/tree/33347c73b1227a4e15ee653fc4d617ac2e820b86/skills/vitest) | Vitest 테스트 격리와 타이머 | 6,166 |
| 프런트엔드 · `frontend` | [vue](https://github.com/antfu/skills/tree/33347c73b1227a4e15ee653fc4d617ac2e820b86/skills/vue) | Vue 반응성과 컴포넌트 | 6,166 |
| 프런트엔드 · `frontend` | [web-performance-investigation](https://github.com/github/awesome-copilot/tree/162f673bfd07588d9b5ae48517b5327cbe93dc54/skills/web-performance-investigation) | 브라우저 트레이스와 성능 실험 | 42,348 |
| 백엔드 · `backend` | [nodejs-backend-patterns](https://github.com/wshobson/agents/tree/1421b78781bfd63caf90358cfbe8fa18d37589bc/plugins/javascript-typescript/skills/nodejs-backend-patterns) | Node.js 요청 처리와 미들웨어 | 44,028 |
| 백엔드 · `backend` | [fastapi-templates](https://github.com/wshobson/agents/tree/1421b78781bfd63caf90358cfbe8fa18d37589bc/plugins/api-scaffolding/skills/fastapi-templates) | FastAPI 의존성·검증·비동기 처리 | 44,028 |
| 백엔드 · `backend` | [openapi-spec-generation](https://github.com/wshobson/agents/tree/1421b78781bfd63caf90358cfbe8fa18d37589bc/plugins/documentation-generation/skills/openapi-spec-generation) | OpenAPI 명세와 실제 응답 대조 | 44,028 |
| 백엔드 · `backend` | [distributed-tracing](https://github.com/wshobson/agents/tree/1421b78781bfd63caf90358cfbe8fa18d37589bc/plugins/observability-monitoring/skills/distributed-tracing) | 분산 트레이싱과 요청 지연 분석 | 44,028 |
| 데이터베이스 · `database` | [sql-optimization-patterns](https://github.com/wshobson/agents/tree/1421b78781bfd63caf90358cfbe8fa18d37589bc/plugins/developer-essentials/skills/sql-optimization-patterns) | SQL 실행 계획·인덱스 최적화 | 44,028 |
| 데이터베이스 · `database` | [postgresql-table-design](https://github.com/wshobson/agents/tree/1421b78781bfd63caf90358cfbe8fa18d37589bc/plugins/database-design/skills/postgresql-table-design) | PostgreSQL 자료형·제약·파티션 | 44,028 |
| 데이터베이스 · `database` | [vector-index-tuning](https://github.com/wshobson/agents/tree/1421b78781bfd63caf90358cfbe8fa18d37589bc/plugins/llm-application-dev/skills/vector-index-tuning) | 벡터 검색 재현율·지연·메모리 | 44,028 |
| 데이터베이스 · `database` | [upstash-redis](https://github.com/github/awesome-copilot/tree/162f673bfd07588d9b5ae48517b5327cbe93dc54/skills/upstash-redis) | Upstash Redis 캐시·TTL·무효화 | 42,348 |
| 데이터베이스 · `database` | [prisma-client-api](https://github.com/prisma/skills/tree/92986ad575a33dfb0ed511d7d8a388598d34e2c0/prisma-client-api) | Prisma 관계 조회와 트랜잭션 | 87 |
| 분석 · `analysis` | [dbt-transformation-patterns](https://github.com/wshobson/agents/tree/1421b78781bfd63caf90358cfbe8fa18d37589bc/plugins/data-engineering/skills/dbt-transformation-patterns) | dbt 증분 모델·계보 | 44,028 |
| 분석 · `analysis` | [kpi-dashboard-design](https://github.com/wshobson/agents/tree/1421b78781bfd63caf90358cfbe8fa18d37589bc/plugins/business-analytics/skills/kpi-dashboard-design) | KPI 정의와 대시보드 | 44,028 |
| 분석 · `analysis` | [data-quality-frameworks](https://github.com/wshobson/agents/tree/1421b78781bfd63caf90358cfbe8fa18d37589bc/plugins/data-engineering/skills/data-quality-frameworks) | 데이터 품질과 이상치 검증 | 44,028 |
| 분석 · `analysis` | [ab-testing](https://github.com/coreyhaines31/marketingskills/tree/52e78c716af775e50b80f72025413872aa0b09b5/skills/ab-testing) | A/B 실험 설계와 결과 해석 | 67,773 |

## 디자인과 모션

기본 설치에는 `frontend-design`, `product-frontend-engineer`, `frontend-ui-engineering`, `frontend-design-audit`가 들어 있습니다. 이전 `design-flow`의 통합 구현은 제품 담당이 이어받습니다. 병합 설치에서는 사용자가 수정한 이전 스킬을 자동 삭제하지 않습니다.

[전체 복원](restore.md)은 아래 도구를 포함해 확장 스킬 43개를 설치합니다. [전체 목록과 역할](skill-catalog.md#전체-복원-추가-43종)을 확인하세요.

| 작업 | 선택 기준 |
| --- | --- |
| 시각 방향 | Hallmark를 지정하면 `hallmark`, 기존 디자인 정돈은 `impeccable`, 획일적인 화면의 개성 회복은 `unslop` |
| 인터랙션 | 단일 효과는 `animate`, 여러 요소의 순서는 `choreograph`, 손가락 추적은 `gestures`, Expo는 `animate-expo` |
| 고장 진단 | 프레임 저하는 `animation-performance`, 도중 재입력은 `interrupt-ui`, 위치 밀림은 `fix-layout-shift` |
| 모션 검토 | 용어는 `animation-vocabulary`, 누락 후보는 `find-animation-opportunities`, 계획 파일은 `improve-animations`, 제거는 `remove-animations` |
| UI 품질 | 극단 데이터는 `break-ui`, 모바일 웹은 `mobile-native`, 디테일은 `emil-design-eng`, 사례 조사는 `ui-research` |
| 도구별 작업 | Sonner는 `ask-sonner`, Swift는 `write-swift`, Hairline은 신규 `hairline-create`와 SVG 변환 `hairline-adopt` 구분 |

### Emil Kowalski 스킬 23종

[공식 저장소](https://github.com/emilkowalski/skills)의 목록을 개인 설치본과 이름 기준으로 대조했습니다. 전체 복원에 23개가 포함됩니다. 이 중 아래 18개를 요청에 따라 자동 선택합니다.

- 디자인과 조사에는 `emil-design-eng`, `apple-design`, `ui-research`, `ask-sonner`를 사용합니다.
- 구현에는 `animate`, `animate-expo`, `choreograph`, `gestures`, `mobile-native`, `write-swift`를 사용합니다.
- 진단에는 `animation-performance`, `break-ui`, `fix-layout-shift`, `interrupt-ui`를 사용합니다.
- 검토와 계획에는 `animation-vocabulary`, `find-animation-opportunities`, `improve-animations`, `remove-animations`를 사용합니다.

나머지 5개는 아래 명시 호출 목록의 앞 다섯 항목입니다. 예를 들어 버튼 반응을 Emil 관점에서 제안해 달라고 하면 `emil-design-eng`가 담당합니다. 기존 애니메이션의 엄격한 검토를 요청할 때는 `$review-animations`를 지정합니다. 제안만 요청한 경우 계획 파일을 만들지 않습니다.

### 명시 호출 11종

`$prototype`, `$review-animations`, `$ask-emil`, `$learn-taste`, `$pick-ui-library`, `$astryx`, `$21st`, `$21st-ai`, `$21st-video`, `$21st-registry`, `$21st-design-sync`는 개인 설정에서 명시적으로 호출합니다. 도구 선택은 공개 게시, 외부 업로드 또는 유료 생성에 대한 허가를 포함하지 않습니다.

전체 복원 시 이미 적용됩니다. 수동으로 같은 정책을 적용할 때는 해당 스킬의 `agents/openai.yaml`에 기존 interface 설정을 유지하고 아래 항목을 병합합니다. [Codex 스킬 설정](https://learn.chatgpt.com/docs/build-skills)에 맞춰 다른 도구의 `disable-model-invocation` 키를 대체합니다. 부가 정보인 `argument-hint`, `version`은 SKILL.md의 `metadata` 아래로 옮깁니다.

```yaml
policy:
  allow_implicit_invocation: false
```

## 프로젝트 팩 연결

프로젝트 루트에서 필요한 스킬만 연결합니다. 아래 예시는 개인용 Codex 기본 경로를 사용합니다.

```bash
mkdir -p .agents/skills
ln -s "$HOME/.codex/skill-packs/game/mobile-game-design" .agents/skills/mobile-game-design
```

설치된 `~/.codex/skill-packs/manifest.yaml`에서 `scan_roots`에 프로젝트 상위 경로를, 해당 스킬의 `projects`에 프로젝트 루트 경로를 추가합니다. 다른 항목과 사용자 경로는 유지합니다. 새 대화에서 확인합니다. R24는 등록한 첫 게임 프로젝트를 사용합니다.

## 검증 범위

- 저장소 검사는 Python 3와 PyYAML로 실행합니다. 모델 호출이나 개인 프로젝트가 필요 없습니다.
- 설치 검사는 Codex, 내장 skill-creator, 문서·PDF·프레젠테이션·스프레드시트 플러그인을 전제로 합니다. 선택 스킬이 없으면 해당 사례를 건너뛰며 명시적으로 지정한 사례가 누락되면 오류가 납니다.
- 자동 호출을 끈 스킬은 메타데이터만 검사합니다. 실제 활성화는 새 대화에서 이름을 명시한 뒤 읽은 스킬과 수행 결과를 확인합니다.
- `--run`은 계정 사용량을 소비합니다. 기본 모델과 추론 수준을 그대로 쓰며 `--ids`로 표본을 지정할 수 있습니다. 전체 105건의 전후 비교와 실행 조건은 [실측 보고서](evaluations/2026-12-23-restored.md)에 있습니다.
