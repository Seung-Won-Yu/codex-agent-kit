# Skill Catalog

전체 복원은 전역 111개와 프로젝트용 11개를 설치합니다. 전역은 기본 34개, 선택 34개, 확장 43개로 구성됩니다. 명확한 요청은 바로 처리하고, 해석이 결과를 바꿀 때만 `intent-refiner`를 먼저 읽습니다. 이후 가장 좁은 primary 하나에서 시작하고, 실제 산출물 형식이나 독립 검증이 필요할 때만 adapter와 verifier를 추가합니다.

[선택 설치 34종과 전체 복원에 포함된 Emil 스킬 23종의 사용법](specialists.md)도 확인할 수 있습니다.

## Global skills

| Skill | 담당 |
| --- | --- |
| `accessibility` | WCAG 2.2, 키보드, 스크린리더, 명도 대비와 시맨틱 개선 |
| `api-and-interface-design` | REST·GraphQL·모듈 경계와 타입 계약 설계·리뷰 |
| `ax-consulting-planner` | AI 도입, 자동화, PoC, 로드맵과 ROI 중심 AX 컨설팅 계획 |
| `caveman` | 사용자가 명시적으로 요청한 지속형 초압축 커뮤니케이션 모드 |
| `code-review-and-quality` | 완료된 변경·PR의 정확성, 회귀, 보안, 성능과 테스트 리뷰 |
| `create-prd` | 제품 목표, 사용자, 요구사항, 범위와 성공 조건을 갖춘 정식 PRD |
| `database-schema-designer` | SQL·NoSQL 스키마, 관계, 제약, 인덱스, ERD와 migration 설계 |
| `dependency-auditor` | npm 취약점, outdated·unused dependency 감사 |
| `frontend-design` | 랜딩 페이지의 구도, 타이포그래피와 시각 방향 |
| `diagnose` | 코드·로그 기반 원인 분리, 가능한 재현·검증, 승인 범위 안의 수정 |
| `docker-debugger` | Dockerfile, container, Compose와 image 최적화 문제 해결 |
| `frontend-design-audit` | 기존 UI의 사용성, 정보 위계, 일관성과 마찰 우선순위 감사 |
| `frontend-ui-engineering` | 정해진 화면·컴포넌트·상태·상호작용의 production 구현 |
| `gh-cli` | 인증된 GitHub CLI 기반 저장소·PR·이슈·API 작업 |
| `gh-fix-ci` | GitHub Actions 실패 진단, 수정 계획, 적용과 재검증 |
| `incremental-implementation` | 환경 변수 연결, 전용 스킬이 없는 큰 기능·리팩터링을 얇은 slice로 구현 |
| `intent-refiner` | 재작업 위험이 있는 요청만 목적·필수 조건·완료 기준으로 보정한 뒤 도메인 작업으로 진행 |
| `media-image-director` | 이미지 생성·편집·variation의 prompt와 critique-regenerate 지휘 |
| `planning-document-writer` | 기획서, 요구사항, 기능·화면 명세, IA, QA/UAT 문서 선택·작성 |
| `playwright` | 실제 브라우저 탐색, 입력, 캡처, 추출과 UI 문제 재현 |
| `product-frontend-engineer` | 초기 제품 의도를 기획·디자인·프론트 구현·검증까지 통합 소유 |
| `product-strategy` | 비전, 고객, 가치, 지표, 성장, 역량과 방어력 중심 제품 전략 |
| `release-notes` | 커밋·PR·티켓을 사용자 관점의 출시 노트로 변환 |
| `research-report-writer` | 출처 기반 시장·기술 분석, 벤치마크와 정식 의사결정 보고서 |
| `research-synthesizer` | 최신 자료 조사, 비교, 근거 합성과 실행 가능한 추천 |
| `risk-assessment` | 실패 가능성·영향 평가와 우선순위·완화책 작성 |
| `routing-doctor` | AGENTS.md, skill 경계, project pack, agent rule과 routing corpus 개발 |
| `runbook-generator` | 배포, 장애 대응, 유지보수와 복구 절차 runbook |
| `security-and-hardening` | 인증, 권한, 비밀, 결제, webhook, tenant와 입력 경계 강화 |
| `system-design` | 서비스 경계, 확장성, 신뢰성, 데이터 흐름과 전체 구조 설계 |
| `technical-writer` | ADR, 세션 인수인계, 가이드, 튜토리얼, 온보딩, API 설명과 기술 문서 |
| `vercel-deploy` | Vercel preview·production 배포와 결과 URL 확인 |
| `web-quality-audit` | 성능, Core Web Vitals, 접근성, SEO와 browser best practice 감사 |
| `webapp-testing` | 로컬 웹앱의 사용자 흐름, console과 화면 상태 Playwright 검증 |

## Game pack

| Skill | 담당 |
| --- | --- |
| `game-reference-research` | 모바일게임 UI·디자인·경쟁작·엔진·도구 조사와 레퍼런스화 |
| `game-ui-art-direction` | HUD, 보상, 상점, 미션, 인벤토리와 온보딩의 UI 미술 방향 |
| `mobile-game-design` | core loop, FTUE, 성장, retention, 보상과 경제 설계 |
| `mobile-game-qa` | touch, HUD, safe area, feedback, 접근성, 성능과 release readiness |
| `player-experience-review` | 첫 세션, 혼란, 이탈 위험, 보상 명확성과 재미 리뷰 |
| `prototype-slice-planner` | 최소 playable slice, fake/build 경계와 성공 지표 |

## Visual pack

| Skill | 담당 |
| --- | --- |
| `claude-design` | 고충실도 standalone HTML concept, mockup, prototype와 poster |
| `gpt-taste` | editorial layout과 GSAP motion을 갖춘 강한 visual web experience |
| `image-to-code` | screenshot·image-first reference 분석 후 웹 코드 구현 |

## Supabase pack

| Skill | 담당 |
| --- | --- |
| `supabase` | Database, Auth, RLS, Edge Functions, Realtime, Storage, CLI와 migration |
| `supabase-postgres-best-practices` | Postgres query, schema, index, RLS와 database configuration 최적화 |

## Composition rules

- Primary: 작업 내용과 결정을 소유하는 정확한 스킬 한 개
- Adapter: DOCX, PDF, PPTX, spreadsheet 등 필수 산출물 형식 한 개
- Verifier: 독립 검증이 실제 결론을 바꿀 수 있을 때 한 개
- Safety: auth, 권한, 결제, webhook, production data 등 민감 경계에서 추가

단순 설명·작은 수정·명확한 명령은 스킬 없이 루트가 직접 처리합니다. `routing-doctor`는 Codex 설정 자체가 작업 대상일 때만 사용합니다.

## 전체 복원 추가 43종

| 분야 | 스킬 | 용도 | 호출 |
|---|---|---|---|
| Emil · 설계 | `emil-design-eng` | 입력 반응과 전환 동작을 점검하고 사용감을 다듬습니다. | 자동 |
| Emil · 설계 | `apple-design` | Apple 플랫폼의 내비게이션과 조작 관례에 맞춰 화면을 설계합니다. | 자동 |
| Emil · 조사 | `ui-research` | 비슷한 제품의 인터랙션 사례를 비교합니다. | 자동 |
| Emil · 개발 | `ask-sonner` | Sonner 알림의 API와 상태 전환 방식을 찾습니다. | 자동 |
| Emil · 모션 | `animate` | 버튼이나 패널에 한 가지 전환 효과를 구현합니다. | 자동 |
| Emil · 모션 | `animate-expo` | Expo 앱에 네이티브 애니메이션을 구현합니다. | 자동 |
| Emil · 모션 | `choreograph` | 여러 요소의 등장과 퇴장 순서, 간격을 조율합니다. | 자동 |
| Emil · 입력 | `gestures` | 손가락을 따라가는 드래그와 스와이프를 설계합니다. | 자동 |
| Emil · 입력 | `mobile-native` | 모바일 웹의 터치, 스크롤, 키보드 문제를 다룹니다. | 자동 |
| Emil · 개발 | `write-swift` | Swift 앱의 화면과 데이터 흐름을 구현합니다. | 자동 |
| Emil · 성능 | `animation-performance` | 프레임이 끊기는 동작의 렌더링 비용을 추적합니다. | 자동 |
| Emil · 검증 | `break-ui` | 긴 이름과 빈 데이터 등 극단적인 입력으로 UI를 검사합니다. | 자동 |
| Emil · 성능 | `fix-layout-shift` | 로딩이나 상태 변경 중 요소가 밀리는 원인을 고칩니다. | 자동 |
| Emil · 검증 | `interrupt-ui` | 전환 도중 반복 입력과 취소, 재진입을 검사합니다. | 자동 |
| Emil · 모션 | `animation-vocabulary` | 원하는 움직임을 속도와 궤적 등 구체적인 용어로 설명합니다. | 자동 |
| Emil · 모션 | `find-animation-opportunities` | 피드백이 필요한 화면과 동작을 찾습니다. | 자동 |
| Emil · 모션 | `improve-animations` | 기존 애니메이션의 타이밍과 일관성을 조정합니다. | 자동 |
| Emil · 모션 | `remove-animations` | 작업을 지연시키는 동작을 덜어냅니다. | 자동 |
| Emil · 설계 | `prototype` | 아이디어를 직접 조작할 수 있는 시제품으로 만듭니다. | 명시 `$prototype` |
| Emil · 검증 | `review-animations` | 기존 모션을 항목별로 엄격하게 리뷰합니다. | 명시 `$review-animations` |
| Emil · 설계 | `ask-emil` | Emil의 디자인 엔지니어링 관점에서 조언을 구합니다. | 명시 `$ask-emil` |
| Emil · 설계 | `learn-taste` | 승인받은 디자인 취향을 다음 작업에 반영합니다. | 명시 `$learn-taste` |
| Emil · 설계 | `pick-ui-library` | 요구 사항에 맞는 UI 라이브러리를 비교합니다. | 명시 `$pick-ui-library` |
| 디자인 도구 | `21st` | 컴포넌트와 화면 사례를 찾아 프로젝트에 적용합니다. | 명시 `$21st` |
| 디자인 도구 | `21st-ai` | 21st AI로 화면 시안을 만들고 반복 수정합니다. | 명시 `$21st-ai` |
| 디자인 도구 | `21st-design-sync` | 디자인 토큰을 21st 테마와 동기화합니다. | 명시 `$21st-design-sync` |
| 디자인 도구 | `21st-registry` | 컴포넌트 배포와 레지스트리 구성을 다룹니다. | 명시 `$21st-registry` |
| 디자인 도구 | `21st-video` | 21st 도구로 편집 가능한 제품 소개 영상을 만듭니다. | 명시 `$21st-video` |
| 디자인 도구 | `astryx` | Astryx 디자인 시스템과 UI 라이브러리를 적용합니다. | 명시 `$astryx` |
| 아트 디렉션 | `design-taste-frontend` | 주제에 어울리는 이미지와 타이포그래피를 설계합니다. | 자동 |
| 시각화 | `diagram-design` | 문서와 발표에 들어갈 다이어그램을 그립니다. | 자동 |
| 게임 | `evaluating-gameplay-balance` | 플레이 기록에서 난이도와 보상 균형을 분석합니다. | 자동 |
| 게임 | `game-playtest` | 브라우저 게임의 입력, HUD, 장면 전환을 검증합니다. | 자동 |
| 코드 분석 | `graphify-codebase` | 대규모 코드의 모듈 관계와 변경 영향을 추적합니다. | 자동 |
| 시각화 | `hairline-adopt` | 기존 SVG를 반응형 등각 투상 선화로 재구성합니다. | 자동 |
| 시각화 | `hairline-create` | 포인터에 반응하는 등각 투상 선화를 새로 만듭니다. | 자동 |
| 아트 디렉션 | `hallmark` | Hallmark의 시각 언어로 웹사이트를 설계합니다. | 자동 |
| UI 개선 | `impeccable` | 기존 화면의 간격과 색상, 위계를 정돈합니다. | 자동 |
| 게임 | `maximizing-game-feel` | 게임의 타격감과 조작 피드백을 조정합니다. | 자동 |
| 게임 | `refining-game-prototypes` | 게임 시제품의 핵심 재미와 개선 순서를 점검합니다. | 자동 |
| 코드 분석 | `reverse-engineer-anything` | 배포된 앱의 구조와 실행 동작을 REA로 분석합니다. | 자동 |
| 디자인 도구 | `ui-ux-pro-max` | 제품에 맞는 색상과 서체, UI 패턴을 검색합니다. | 자동 |
| UI 개선 | `unslop` | 획일적인 화면에서 제품의 개성을 살릴 부분을 찾습니다. | 자동 |
