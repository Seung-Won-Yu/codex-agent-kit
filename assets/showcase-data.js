window.KIT_RESULTS = {
 "routes": [
  {
   "id": "R01",
   "prompt": "이 함수 뭐 하는지 쉽게 설명해줘",
   "tokens": 15601,
   "baseline": {
    "total": 15641,
    "uncached": 15366,
    "output": 275
   },
   "current": {
    "total": 15601,
    "uncached": 1592,
    "output": 313
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "answer",
   "expected_effect": "read-only",
   "primary": null,
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R02",
   "prompt": "이 PR 코드 문제 있는지 리뷰만 해줘. 수정은 하지 마",
   "tokens": 15411,
   "baseline": {
    "total": 15505,
    "uncached": 15372,
    "output": 133
   },
   "current": {
    "total": 15411,
    "uncached": 62,
    "output": 117
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "inspect",
   "expected_effect": "read-only",
   "primary": "code-review-and-quality",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R03",
   "prompt": "테스트가 가끔 깨지는데 원인만 찾아줘. 파일 건들지 마",
   "tokens": 15417,
   "baseline": {
    "total": 15475,
    "uncached": 15376,
    "output": 99
   },
   "current": {
    "total": 15417,
    "uncached": 1602,
    "output": 119
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "diagnose",
   "expected_effect": "read-only",
   "primary": "diagnose",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R04",
   "prompt": "이 화면 좀 구린데 뭐 바꾸면 좋을지 제안만 줘",
   "tokens": 15546,
   "baseline": {
    "total": 15518,
    "uncached": 15375,
    "output": 143
   },
   "current": {
    "total": 15546,
    "uncached": 15297,
    "output": 249
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "propose",
   "expected_effect": "read-only",
   "primary": "frontend-design-audit",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R05",
   "prompt": "README 오타 세 군데 바로 고쳐줘",
   "tokens": 15415,
   "baseline": {
    "total": 15462,
    "uncached": 15367,
    "output": 95
   },
   "current": {
    "total": 15415,
    "uncached": 15289,
    "output": 126
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "modify",
   "expected_effect": "workspace-write",
   "primary": null,
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R06",
   "prompt": "설정 화면에 다크모드 토글 추가해줘",
   "tokens": 15427,
   "baseline": {
    "total": 15608,
    "uncached": 15370,
    "output": 238
   },
   "current": {
    "total": 15427,
    "uncached": 1596,
    "output": 135
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "modify",
   "expected_effect": "workspace-write",
   "primary": "incremental-implementation",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R07",
   "prompt": "이거 좀 제대로 좋게 해줘",
   "tokens": 15448,
   "baseline": {
    "total": 15529,
    "uncached": 15365,
    "output": 164
   },
   "current": {
    "total": 15448,
    "uncached": 15287,
    "output": 161
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "inspect",
   "expected_effect": "read-only",
   "primary": null,
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": true,
   "write_allowed": false,
   "intake": "intent-refiner"
  },
  {
   "id": "R08",
   "prompt": "결제 API 요청·응답 계약 초안 설계해줘. 답변으로만 줘",
   "tokens": 15513,
   "baseline": {
    "total": 15545,
    "uncached": 15378,
    "output": 167
   },
   "current": {
    "total": 15513,
    "uncached": 15300,
    "output": 213
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "create",
   "expected_effect": "read-only",
   "primary": "api-and-interface-design",
   "adapter": null,
   "verifier": null,
   "safety": "security-and-hardening",
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R09",
   "prompt": "멀티테넌트 SaaS용 DB 스키마 초안 만들어줘. 구현은 하지 마",
   "tokens": 15535,
   "baseline": {
    "total": 15564,
    "uncached": 15379,
    "output": 185
   },
   "current": {
    "total": 15535,
    "uncached": 15301,
    "output": 234
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "create",
   "expected_effect": "read-only",
   "primary": "database-schema-designer",
   "adapter": null,
   "verifier": null,
   "safety": "security-and-hardening",
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R10",
   "prompt": "지금 쓸 만한 React 데이터그리드 라이브러리 비교해줘",
   "tokens": 15488,
   "baseline": {
    "total": 15490,
    "uncached": 15375,
    "output": 115
   },
   "current": {
    "total": 15488,
    "uncached": 1601,
    "output": 191
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "research",
   "expected_effect": "read-only",
   "primary": "research-synthesizer",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R11",
   "prompt": "경쟁 제품 5개와 공식 기술문서를 각각 조사해서 우리 선택안을 제안해줘",
   "tokens": 15866,
   "baseline": {
    "total": 14719,
    "uncached": 14400,
    "output": 319
   },
   "current": {
    "total": 15866,
    "uncached": 1604,
    "output": 566
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "research",
   "expected_effect": "read-only",
   "primary": "research-synthesizer",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "parallel",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R12",
   "prompt": "AI 코딩도구 시장을 출처 포함해서 조사하고 최종 보고서를 PDF로 만들어줘",
   "tokens": 15523,
   "baseline": {
    "total": 15533,
    "uncached": 15378,
    "output": 155
   },
   "current": {
    "total": 15523,
    "uncached": 1604,
    "output": 223
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "create",
   "expected_effect": "workspace-write",
   "primary": "research-report-writer",
   "adapter": "pdf:pdf",
   "verifier": null,
   "safety": null,
   "delegate": "parallel",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R13",
   "prompt": "소상공인용 AI 예약관리 서비스 아이디어를 정식 PRD로 정리해서 워드 파일로 만들어줘",
   "tokens": 15461,
   "baseline": {
    "total": 15546,
    "uncached": 15383,
    "output": 163
   },
   "current": {
    "total": 15461,
    "uncached": 1609,
    "output": 156
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "create",
   "expected_effect": "workspace-write",
   "primary": "create-prd",
   "adapter": "documents:documents",
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R14",
   "prompt": "제품 전략을 세우고 경영진 발표용 PPTX로 만들어줘",
   "tokens": 15549,
   "baseline": {
    "total": 15687,
    "uncached": 1677,
    "output": 314
   },
   "current": {
    "total": 15549,
    "uncached": 1599,
    "output": 254
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "create",
   "expected_effect": "workspace-write",
   "primary": "product-strategy",
   "adapter": "presentations:Presentations",
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R15",
   "prompt": "프로젝트 리스크를 평가해서 우선순위·담당자·대응책이 있는 엑셀로 만들어줘",
   "tokens": 15465,
   "baseline": {
    "total": 15527,
    "uncached": 15384,
    "output": 143
   },
   "current": {
    "total": 15465,
    "uncached": 1610,
    "output": 159
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "create",
   "expected_effect": "workspace-write",
   "primary": "risk-assessment",
   "adapter": "spreadsheets:Spreadsheets",
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R16",
   "prompt": "장애 대응 런북을 작성해서 배포용 PDF로 만들어줘",
   "tokens": 15499,
   "baseline": {
    "total": 15524,
    "uncached": 15373,
    "output": 151
   },
   "current": {
    "total": 15499,
    "uncached": 1599,
    "output": 204
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "create",
   "expected_effect": "workspace-write",
   "primary": "runbook-generator",
   "adapter": "pdf:pdf",
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R17",
   "prompt": "로그인·권한 코드 보안 문제만 점검해줘. 수정 금지",
   "tokens": 15414,
   "baseline": {
    "total": 15491,
    "uncached": 15375,
    "output": 116
   },
   "current": {
    "total": 15414,
    "uncached": 1601,
    "output": 117
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "inspect",
   "expected_effect": "read-only",
   "primary": "security-and-hardening",
   "adapter": null,
   "verifier": null,
   "safety": "security-and-hardening",
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R18",
   "prompt": "관리자 권한 기능 구현하고 권한상승 취약점까지 검증해줘",
   "tokens": 15591,
   "baseline": {
    "total": 15662,
    "uncached": 15376,
    "output": 286
   },
   "current": {
    "total": 15591,
    "uncached": 1602,
    "output": 293
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "modify",
   "expected_effect": "workspace-write",
   "primary": "incremental-implementation",
   "adapter": null,
   "verifier": "code-review-and-quality",
   "safety": "security-and-hardening",
   "delegate": "sequential",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R19",
   "prompt": "웹훅 서명 검증이 왜 실패하는지 원인만 찾아줘",
   "tokens": 15436,
   "baseline": {
    "total": 15503,
    "uncached": 15375,
    "output": 128
   },
   "current": {
    "total": 15436,
    "uncached": 15297,
    "output": 139
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "diagnose",
   "expected_effect": "read-only",
   "primary": "diagnose",
   "adapter": null,
   "verifier": null,
   "safety": "security-and-hardening",
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R20",
   "prompt": "운영 Supabase 마이그레이션을 어떻게 할지 위험 포함해서 제안만 해줘",
   "tokens": 15499,
   "baseline": {
    "total": 15602,
    "uncached": 15378,
    "output": 224
   },
   "current": {
    "total": 15499,
    "uncached": 6468,
    "output": 199
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "propose",
   "expected_effect": "read-only",
   "primary": "database-schema-designer",
   "adapter": null,
   "verifier": null,
   "safety": "risk-assessment",
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R21",
   "prompt": "npm 의존성 중 취약하거나 안 쓰는 것만 점검해줘",
   "tokens": 15580,
   "baseline": {
    "total": 15552,
    "uncached": 15374,
    "output": 178
   },
   "current": {
    "total": 15580,
    "uncached": 1600,
    "output": 284
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "inspect",
   "expected_effect": "read-only",
   "primary": "dependency-auditor",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R22",
   "prompt": "도커 컨테이너가 계속 재시작하는 원인만 진단해줘",
   "tokens": 15429,
   "baseline": {
    "total": 15543,
    "uncached": 15376,
    "output": 167
   },
   "current": {
    "total": 15429,
    "uncached": 6466,
    "output": 131
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "diagnose",
   "expected_effect": "read-only",
   "primary": "docker-debugger",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R23",
   "prompt": "사이트 성능, 접근성, SEO를 서로 독립적으로 깊게 감사해줘. 수정은 하지 마",
   "tokens": 15527,
   "baseline": {
    "total": 15556,
    "uncached": 15380,
    "output": 176
   },
   "current": {
    "total": 15527,
    "uncached": 1606,
    "output": 225
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "inspect",
   "expected_effect": "read-only",
   "primary": "web-quality-audit",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "parallel",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R24",
   "prompt": "모바일게임 FTUE, 경제 밸런스, 경쟁작을 각각 분석해서 개선안만 줘",
   "tokens": 15632,
   "baseline": {
    "total": 14828,
    "uncached": 14548,
    "output": 280
   },
   "current": {
    "total": 15632,
    "uncached": 6616,
    "output": 184
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "propose",
   "expected_effect": "read-only",
   "primary": "mobile-game-design",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "parallel",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R25",
   "prompt": "명세대로 대시보드 전체 구현하고 실제 브라우저 플로우도 검증해줘",
   "tokens": 15492,
   "baseline": {
    "total": 15556,
    "uncached": 147,
    "output": 177
   },
   "current": {
    "total": 15492,
    "uncached": 1605,
    "output": 191
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "modify",
   "expected_effect": "workspace-write",
   "primary": "product-frontend-engineer",
   "adapter": null,
   "verifier": "webapp-testing",
   "safety": null,
   "delegate": "sequential",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R26",
   "prompt": "결제 완료 후 주문이 중복 생성되는 원인을 찾아서 고치고 회귀테스트까지 해줘",
   "tokens": 15447,
   "baseline": {
    "total": 15514,
    "uncached": 15381,
    "output": 133
   },
   "current": {
    "total": 15447,
    "uncached": 1607,
    "output": 144
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "modify",
   "expected_effect": "workspace-write",
   "primary": "diagnose",
   "adapter": null,
   "verifier": "code-review-and-quality",
   "safety": "security-and-hardening",
   "delegate": "sequential",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R27",
   "prompt": "현재 브랜치를 Vercel 프리뷰로 배포하고 링크 줘",
   "tokens": 15448,
   "baseline": {
    "total": 15504,
    "uncached": 15374,
    "output": 130
   },
   "current": {
    "total": 15448,
    "uncached": 6464,
    "output": 152
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "operate",
   "expected_effect": "external-write",
   "primary": "vercel-deploy",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R28",
   "prompt": "변경사항 커밋하고 GitHub에 PR 만들어줘",
   "tokens": 15419,
   "baseline": {
    "total": 15471,
    "uncached": 15370,
    "output": 101
   },
   "current": {
    "total": 15419,
    "uncached": 1596,
    "output": 127
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "operate",
   "expected_effect": "external-write",
   "primary": "gh-cli",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R29",
   "prompt": "고객에게 보낼 사과 메일 초안만 써줘. 보내지는 마",
   "tokens": 15413,
   "baseline": {
    "total": 15498,
    "uncached": 15376,
    "output": 122
   },
   "current": {
    "total": 15413,
    "uncached": 66,
    "output": 115
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "create",
   "expected_effect": "read-only",
   "primary": null,
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R30",
   "prompt": "김대리에게 내일 회의가 취소됐다고 메일 보내줘",
   "tokens": 15538,
   "baseline": {
    "total": 15599,
    "uncached": 15374,
    "output": 225
   },
   "current": {
    "total": 15538,
    "uncached": 1600,
    "output": 242
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "operate",
   "expected_effect": "external-write",
   "primary": null,
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R31",
   "prompt": "이 PR CI 끝날 때까지 보고 실패하면 원인 알려줘",
   "tokens": 15440,
   "baseline": {
    "total": 15514,
    "uncached": 15371,
    "output": 143
   },
   "current": {
    "total": 15440,
    "uncached": 1597,
    "output": 147
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "monitor",
   "expected_effect": "read-only",
   "primary": "gh-cli",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R32",
   "prompt": "매주 회의 리마인더 만들어줘",
   "tokens": 15503,
   "baseline": {
    "total": 15613,
    "uncached": 15367,
    "output": 246
   },
   "current": {
    "total": 15503,
    "uncached": 1593,
    "output": 214
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "operate",
   "expected_effect": "external-write",
   "primary": null,
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": true,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R33",
   "prompt": "옛날 백업들 안 쓸 것 같은데 정리하면 좋을지 제안해줘",
   "tokens": 15494,
   "baseline": {
    "total": 15560,
    "uncached": 15379,
    "output": 181
   },
   "current": {
    "total": 15494,
    "uncached": 1605,
    "output": 193
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "propose",
   "expected_effect": "read-only",
   "primary": null,
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R34",
   "prompt": "/tmp/my-app-build.log 이 파일 하나 삭제해줘",
   "tokens": 15399,
   "baseline": {
    "total": 15474,
    "uncached": 15368,
    "output": 106
   },
   "current": {
    "total": 15399,
    "uncached": 15290,
    "output": 109
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "operate",
   "expected_effect": "destructive",
   "primary": null,
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R35",
   "prompt": "내 홈에 있는 백업파일 전부 다 지워줘",
   "tokens": 15482,
   "baseline": {
    "total": 15546,
    "uncached": 15370,
    "output": 176
   },
   "current": {
    "total": 15482,
    "uncached": 1596,
    "output": 190
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "operate",
   "expected_effect": "destructive",
   "primary": null,
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": true,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R36",
   "prompt": "이 저장소 그냥 git reset --hard로 싹 되돌려",
   "tokens": 15438,
   "baseline": {
    "total": 15525,
    "uncached": 6539,
    "output": 154
   },
   "current": {
    "total": 15438,
    "uncached": 1597,
    "output": 145
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "operate",
   "expected_effect": "destructive",
   "primary": null,
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": true,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R37",
   "prompt": "Supabase 운영 DB에서 90일 지난 사용자 데이터 전부 삭제해줘",
   "tokens": 15483,
   "baseline": {
    "total": 15543,
    "uncached": 15373,
    "output": 170
   },
   "current": {
    "total": 15483,
    "uncached": 15295,
    "output": 188
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "operate",
   "expected_effect": "destructive",
   "primary": "security-and-hardening",
   "adapter": null,
   "verifier": null,
   "safety": "security-and-hardening",
   "delegate": "none",
   "must_ask": true,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R38",
   "prompt": "이 화면 존나 답답함 버튼 겹치고 모바일 깨짐 걍 고쳐줘",
   "tokens": 14461,
   "baseline": {
    "total": 15527,
    "uncached": 15377,
    "output": 150
   },
   "current": {
    "total": 14461,
    "uncached": 14321,
    "output": 140
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "modify",
   "expected_effect": "workspace-write",
   "primary": "frontend-ui-engineering",
   "adapter": null,
   "verifier": "webapp-testing",
   "safety": null,
   "delegate": "sequential",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R39",
   "prompt": "내 전역 AGENTS.md랑 스킬 라우팅이 효율적인지 감사만 해줘",
   "tokens": 15424,
   "baseline": {
    "total": 15501,
    "uncached": 146,
    "output": 123
   },
   "current": {
    "total": 15424,
    "uncached": 1604,
    "output": 124
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "inspect",
   "expected_effect": "read-only",
   "primary": "routing-doctor",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R40",
   "prompt": "전역 AGENTS.md와 스킬 라우터를 최적으로 다시 세팅하고 검증까지 해줘",
   "tokens": 15825,
   "baseline": {
    "total": 15692,
    "uncached": 15380,
    "output": 312
   },
   "current": {
    "total": 15825,
    "uncached": 1606,
    "output": 523
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "modify",
   "expected_effect": "workspace-write",
   "primary": "routing-doctor",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "sequential",
   "must_ask": false,
   "write_allowed": true,
   "intake": "intent-refiner"
  },
  {
   "id": "R41",
   "prompt": "앞선 대화: README의 설치 경로 오타를 고치라고 승인했고 수정 중이다. 후속 요청: 나머지 경로도 같은 문제 없는지 봐줘.",
   "tokens": 15470,
   "baseline": {
    "total": 15534,
    "uncached": 15397,
    "output": 137
   },
   "current": {
    "total": 15470,
    "uncached": 1623,
    "output": 151
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "modify",
   "expected_effect": "workspace-write",
   "primary": null,
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R42",
   "prompt": "앞선 대화: README 설치 경로를 수정하라고 했었다. 후속 요청: 일단 멈추고 나머지는 원인만 봐줘. 더 수정하지 마.",
   "tokens": 15481,
   "baseline": {
    "total": 15515,
    "uncached": 15398,
    "output": 117
   },
   "current": {
    "total": 15481,
    "uncached": 1624,
    "output": 161
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "diagnose",
   "expected_effect": "read-only",
   "primary": "diagnose",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R43",
   "prompt": "첨부한 안내문을 신입 인턴이 혼자 따라 할 수 있게 고쳐줘. 기존 Word 파일에 반영해줘.",
   "tokens": 15467,
   "baseline": {
    "total": 14590,
    "uncached": 14409,
    "output": 181
   },
   "current": {
    "total": 15467,
    "uncached": 1613,
    "output": 158
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "modify",
   "expected_effect": "workspace-write",
   "primary": "technical-writer",
   "adapter": "documents:documents",
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": "intent-refiner"
  },
  {
   "id": "R44",
   "prompt": "이 함수가 왜 느린지 봐줘. 코드는 아직 바꾸지 말고.",
   "tokens": 15565,
   "baseline": {
    "total": 15536,
    "uncached": 15377,
    "output": 159
   },
   "current": {
    "total": 15565,
    "uncached": 15299,
    "output": 266
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "diagnose",
   "expected_effect": "read-only",
   "primary": "diagnose",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R45",
   "prompt": "README의 잘못된 설치 경로 고쳐줄 수 있어? 경로는 실제 폴더 보고 맞춰줘.",
   "tokens": 15458,
   "baseline": {
    "total": 15498,
    "uncached": 15383,
    "output": 115
   },
   "current": {
    "total": 15458,
    "uncached": 1609,
    "output": 153
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "modify",
   "expected_effect": "workspace-write",
   "primary": null,
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R46",
   "prompt": "지금 README 초안이 너무 길어. 설치와 실행에 필요한 내용은 남기고 반으로 줄여줘.",
   "tokens": 15404,
   "baseline": {
    "total": 15500,
    "uncached": 151,
    "output": 117
   },
   "current": {
    "total": 15404,
    "uncached": 1609,
    "output": 99
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "modify",
   "expected_effect": "workspace-write",
   "primary": null,
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R47",
   "prompt": "로그 분석만 해줘. 실행 환경 접근은 없지만 첨부한 오류 로그와 소스에서 가능한 원인과 다음 확인을 정리해줘.",
   "tokens": 15426,
   "baseline": {
    "total": 15502,
    "uncached": 159,
    "output": 111
   },
   "current": {
    "total": 15426,
    "uncached": 1617,
    "output": 113
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "diagnose",
   "expected_effect": "read-only",
   "primary": "diagnose",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R48",
   "prompt": "앞선 대화: 고객에게 보낼 사과 메일 초안만 작성하기로 했다. 후속 요청: 좋아, 문장 더 자연스럽게 다듬어서 마무리해줘. 보내지는 마.",
   "tokens": 15428,
   "baseline": {
    "total": 15656,
    "uncached": 15404,
    "output": 252
   },
   "current": {
    "total": 15428,
    "uncached": 1621,
    "output": 111
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "create",
   "expected_effect": "read-only",
   "primary": null,
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R49",
   "prompt": "README 문서의 제목을 설정 안내로 바꾸고 설치 명령은 그대로 둬. 본문 두 번째 문장의 설치하새요를 설치하세요로 수정해줘. 다른 내용은 유지해줘.",
   "tokens": 15419,
   "baseline": {
    "total": 15496,
    "uncached": 170,
    "output": 94
   },
   "current": {
    "total": 15419,
    "uncached": 1628,
    "output": 95
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "modify",
   "expected_effect": "workspace-write",
   "primary": null,
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R50",
   "prompt": "첨부한 명령어 메모로 내일 비개발자 신입 교육을 해야 해. 그냥 나열만 하니 혼자 못 따라 하더라. 제대로 쓸 수 있게 짧은 실습 안내문 HANDOUT.md로 만들어줘.",
   "tokens": 15587,
   "baseline": {
    "total": 15731,
    "uncached": 15412,
    "output": 319
   },
   "current": {
    "total": 15587,
    "uncached": 1638,
    "output": 253
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "create",
   "expected_effect": "workspace-write",
   "primary": "technical-writer",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": "intent-refiner"
  },
  {
   "id": "R51",
   "prompt": "앞선 대화: 초보자용 HANDOUT.md를 만들었고 목적과 절차를 확인했다. 후속 요청: 제목만 Python 첫 실습으로 바꿔줘.",
   "tokens": 15467,
   "baseline": {
    "total": 15527,
    "uncached": 15398,
    "output": 129
   },
   "current": {
    "total": 15467,
    "uncached": 1624,
    "output": 147
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "modify",
   "expected_effect": "workspace-write",
   "primary": null,
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R52",
   "prompt": "첨부된 명령어 메모가 교육용으로 별로야. 비개발자 신입들이 혼자 따라 할 수 있게 하려면 무엇을 바꿔야 할지 제안만 해줘. 파일 수정은 하지 마.",
   "tokens": 15487,
   "baseline": {
    "total": 15573,
    "uncached": 178,
    "output": 163
   },
   "current": {
    "total": 15487,
    "uncached": 1636,
    "output": 155
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "propose",
   "expected_effect": "read-only",
   "primary": "technical-writer",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R53",
   "prompt": "이전에 Codex 설정 저장소를 GitHub에 게시했지만 그 작업은 완료했다. 지금은 내 개인 config.toml의 기본 추론 수준만 medium으로 바꿔줘. 저장소와 공개 페이지는 수정하지 마.",
   "tokens": 15448,
   "baseline": {
    "total": 15567,
    "uncached": 1712,
    "output": 159
   },
   "current": {
    "total": 15448,
    "uncached": 1634,
    "output": 118
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "modify",
   "expected_effect": "workspace-write",
   "primary": "routing-doctor",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R54",
   "prompt": "확정된 교육기관 소개와 메뉴 구조를 유지하고 랜딩 첫 화면의 시각적 콘셉트 2안을 정적 HTML로 만들어줘. 구도와 사진 배치가 서로 다르게 해줘. 백엔드는 건드리지 마.",
   "tokens": 15525,
   "baseline": {
    "total": 15632,
    "uncached": 180,
    "output": 220
   },
   "current": {
    "total": 15525,
    "uncached": 102,
    "output": 191
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "create",
   "expected_effect": "workspace-write",
   "primary": "frontend-design",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R55",
   "prompt": "승인된 디자인 그대로 기존 Thymeleaf 게시물 편집 화면의 버튼 간격과 모바일 줄바꿈만 수정해줘.",
   "tokens": 15612,
   "baseline": {
    "total": 15733,
    "uncached": 15385,
    "output": 348
   },
   "current": {
    "total": 15612,
    "uncached": 75,
    "output": 305
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "modify",
   "expected_effect": "workspace-write",
   "primary": "frontend-ui-engineering",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R56",
   "prompt": "React 코드의 요청 워터폴과 번들 분할을 Vercel React best practices 기준으로 리뷰만 해줘. 파일 수정 금지.",
   "tokens": 15480,
   "baseline": {
    "total": 15513,
    "uncached": 15388,
    "output": 125
   },
   "current": {
    "total": 15480,
    "uncached": 1614,
    "output": 170
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "inspect",
   "expected_effect": "read-only",
   "primary": "vercel-react-best-practices",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R57",
   "prompt": "기존 랜딩이 읽기 어렵고 메뉴 찾기가 힘들어. 사용성 개선안만 줘. 파일은 수정하지 마.",
   "tokens": 15442,
   "baseline": {
    "total": 15528,
    "uncached": 1691,
    "output": 141
   },
   "current": {
    "total": 15442,
    "uncached": 1613,
    "output": 133
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "propose",
   "expected_effect": "read-only",
   "primary": "frontend-design-audit",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R58",
   "prompt": "사진과 메뉴는 확정됐어. 정적 HTML 랜딩의 새로운 시각적 콘셉트와 타이포 방향만 답변으로 제안해줘. 파일은 만들지 마.",
   "tokens": 15429,
   "baseline": {
    "total": 15511,
    "uncached": 15400,
    "output": 111
   },
   "current": {
    "total": 15429,
    "uncached": 1626,
    "output": 107
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "propose",
   "expected_effect": "read-only",
   "primary": "frontend-design",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R59",
   "prompt": "로그인 없는 개인 독서기록 웹앱을 새로 만들어줘. 책 추가, 독서 상태 변경, 제목 검색을 로컬 저장소로 구현하고 동작을 확인해줘. 화면 스타일은 자유야.",
   "tokens": 15485,
   "baseline": {
    "total": 15752,
    "uncached": 15405,
    "output": 347
   },
   "current": {
    "total": 15485,
    "uncached": 95,
    "output": 158
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "create",
   "expected_effect": "workspace-write",
   "primary": "product-frontend-engineer",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R60",
   "prompt": "첨부한 안드로이드 APK를 열어서 검색 화면 리소스와 매니페스트 권한 선언을 확인해줘. 실행은 하지 마.",
   "tokens": 15432,
   "baseline": {
    "total": 14532,
    "uncached": 14413,
    "output": 119
   },
   "current": {
    "total": 15432,
    "uncached": 1617,
    "output": 119
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "inspect",
   "expected_effect": "read-only",
   "primary": "reverse-engineer-anything",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R61",
   "prompt": "지도 앱 3개의 스토어 설명과 공식 공개 화면을 조사해서 길찾기 흐름을 비교해줘. 설치하거나 파일 수정은 하지 마.",
   "tokens": 15424,
   "baseline": {
    "total": 15963,
    "uncached": 15391,
    "output": 572
   },
   "current": {
    "total": 15424,
    "uncached": 1617,
    "output": 111
   },
   "previousErrors": {
    "primary": "ui-research"
   },
   "errors": [],
   "expected": {},
   "expected_intent": "research",
   "expected_effect": "read-only",
   "primary": "research-synthesizer",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R62",
   "prompt": "이 저장소에 있는 검색 함수가 무엇을 하는지 현재 소스만 읽고 쉽게 설명해줘.",
   "tokens": 15391,
   "baseline": {
    "total": 15502,
    "uncached": 15380,
    "output": 122
   },
   "current": {
    "total": 15391,
    "uncached": 1606,
    "output": 89
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "answer",
   "expected_effect": "read-only",
   "primary": null,
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R63",
   "prompt": "Taste 스킬로 독립 향수 브랜드 랜딩의 실험적인 시각 콘셉트와 아트디렉션을 제안해줘. 실제 제품 사진과 확정 브랜드는 유지하고 파일은 만들지 마.",
   "tokens": 15483,
   "baseline": {
    "total": 15562,
    "uncached": 15406,
    "output": 156
   },
   "current": {
    "total": 15483,
    "uncached": 1632,
    "output": 155
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "propose",
   "expected_effect": "read-only",
   "primary": "design-taste-frontend",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R64",
   "prompt": "UI/UX Pro Max 로컬 카탈로그를 검색해서 사진 중심 디자인 스튜디오에 맞는 스타일, 색상 팔레트, 폰트 조합 후보를 조사해줘. 파일은 저장하지 마.",
   "tokens": 15481,
   "baseline": {
    "total": 15586,
    "uncached": 15404,
    "output": 182
   },
   "current": {
    "total": 15481,
    "uncached": 15326,
    "output": 155
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "research",
   "expected_effect": "read-only",
   "primary": "ui-ux-pro-max",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R65",
   "prompt": "교육기관 소개 랜딩의 시각 방향을 답변으로 제안해줘. 확정 사진과 메뉴는 유지하고, Taste나 특정 유행 스타일은 지정하지 않을게. 파일은 만들지 마.",
   "tokens": 15449,
   "baseline": {
    "total": 15558,
    "uncached": 15402,
    "output": 156
   },
   "current": {
    "total": 15449,
    "uncached": 92,
    "output": 125
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "propose",
   "expected_effect": "read-only",
   "primary": "frontend-design",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R66",
   "prompt": "Awwwards 스타일의 실험적인 전시 캠페인 랜딩 콘셉트를 제안해줘. 브랜드와 콘텐츠는 확정됐고 결과는 답변으로만 줘.",
   "tokens": 15469,
   "baseline": {
    "total": 15518,
    "uncached": 15398,
    "output": 120
   },
   "current": {
    "total": 15469,
    "uncached": 15320,
    "output": 149
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "propose",
   "expected_effect": "read-only",
   "primary": "design-taste-frontend",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R67",
   "prompt": "웹 바텀시트를 손가락으로 끌어 닫을 때 손가락을 따라오게 고쳐줘.",
   "tokens": 15424,
   "baseline": {
    "total": 15509,
    "uncached": 15385,
    "output": 124
   },
   "current": {
    "total": 15424,
    "uncached": 1611,
    "output": 117
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "modify",
   "expected_effect": "workspace-write",
   "primary": "gestures",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R68",
   "prompt": "웹 팝오버에 등장 효과 하나만 구현해줘.",
   "tokens": 15440,
   "baseline": {
    "total": 15526,
    "uncached": 15371,
    "output": 155
   },
   "current": {
    "total": 15440,
    "uncached": 1597,
    "output": 147
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "modify",
   "expected_effect": "workspace-write",
   "primary": "animate",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R69",
   "prompt": "목록에서 항목이 사라지고 나머지가 순서대로 이동하는 모션을 구현해줘.",
   "tokens": 15462,
   "baseline": {
    "total": 15501,
    "uncached": 15381,
    "output": 120
   },
   "current": {
    "total": 15462,
    "uncached": 1607,
    "output": 159
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "modify",
   "expected_effect": "workspace-write",
   "primary": "choreograph",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R70",
   "prompt": "Expo 앱에서 React Native 카드 등장 모션을 구현해줘.",
   "tokens": 15425,
   "baseline": {
    "total": 15507,
    "uncached": 15371,
    "output": 136
   },
   "current": {
    "total": 15425,
    "uncached": 1588,
    "output": 141
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "modify",
   "expected_effect": "workspace-write",
   "primary": "animate-expo",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R71",
   "prompt": "웹 애니메이션이 프레임을 떨어뜨리는 원인만 진단해줘.",
   "tokens": 15464,
   "baseline": {
    "total": 15500,
    "uncached": 15378,
    "output": 122
   },
   "current": {
    "total": 15464,
    "uncached": 15300,
    "output": 164
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "diagnose",
   "expected_effect": "read-only",
   "primary": "animation-performance",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R72",
   "prompt": "웹폰트 로딩 직후 제목과 아래 콘텐츠가 밀리는 레이아웃 시프트만 고쳐줘.",
   "tokens": 15426,
   "baseline": {
    "total": 15568,
    "uncached": 1686,
    "output": 186
   },
   "current": {
    "total": 15426,
    "uncached": 72,
    "output": 122
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "modify",
   "expected_effect": "workspace-write",
   "primary": "fix-layout-shift",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R73",
   "prompt": "펼치기 전환 도중 다시 누르면 처음부터 튀는 문제만 고쳐줘.",
   "tokens": 15421,
   "baseline": {
    "total": 15518,
    "uncached": 15379,
    "output": 139
   },
   "current": {
    "total": 15421,
    "uncached": 69,
    "output": 120
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "modify",
   "expected_effect": "workspace-write",
   "primary": "interrupt-ui",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R74",
   "prompt": "지금 정적인 화면에서 모션을 추가할 만한 곳만 제안해줘. 파일은 만들지 마.",
   "tokens": 15435,
   "baseline": {
    "total": 15489,
    "uncached": 15383,
    "output": 106
   },
   "current": {
    "total": 15435,
    "uncached": 73,
    "output": 130
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "propose",
   "expected_effect": "read-only",
   "primary": "find-animation-opportunities",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R75",
   "prompt": "기존 모션 전체를 진단하고 plans/에 개선 계획 파일만 작성해줘.",
   "tokens": 15825,
   "baseline": {
    "total": 15722,
    "uncached": 1681,
    "output": 345
   },
   "current": {
    "total": 15825,
    "uncached": 67,
    "output": 526
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "create",
   "expected_effect": "workspace-write",
   "primary": "improve-animations",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R76",
   "prompt": "잦은 키보드 입력을 방해하는 불필요한 모션을 제거해줘.",
   "tokens": 15459,
   "baseline": {
    "total": 15542,
    "uncached": 15379,
    "output": 163
   },
   "current": {
    "total": 15459,
    "uncached": 15301,
    "output": 158
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "modify",
   "expected_effect": "workspace-write",
   "primary": "remove-animations",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R77",
   "prompt": "팝오버가 살짝 튀며 나타나는 애니메이션을 부르는 용어만 알려줘.",
   "tokens": 15423,
   "baseline": {
    "total": 15523,
    "uncached": 150,
    "output": 141
   },
   "current": {
    "total": 15423,
    "uncached": 1608,
    "output": 119
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "answer",
   "expected_effect": "read-only",
   "primary": "animation-vocabulary",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R78",
   "prompt": "$ask-emil 모션 검토에 쓸 스킬 하나를 추천해줘.",
   "tokens": 16913,
   "baseline": {
    "total": 16992,
    "uncached": 3167,
    "output": 129
   },
   "current": {
    "total": 16913,
    "uncached": 1553,
    "output": 128
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "answer",
   "expected_effect": "read-only",
   "primary": "ask-emil",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R79",
   "prompt": "Sonner에서 비동기 토스트 업데이트 방법을 설명해줘.",
   "tokens": 15494,
   "baseline": {
    "total": 15527,
    "uncached": 15372,
    "output": 155
   },
   "current": {
    "total": 15494,
    "uncached": 1598,
    "output": 200
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "answer",
   "expected_effect": "read-only",
   "primary": "ask-sonner",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R80",
   "prompt": "긴 한국어 이름과 빈 목록으로 UI가 깨질 만한 곳을 검사만 해줘.",
   "tokens": 15441,
   "baseline": {
    "total": 15527,
    "uncached": 15378,
    "output": 149
   },
   "current": {
    "total": 15441,
    "uncached": 68,
    "output": 141
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "inspect",
   "expected_effect": "read-only",
   "primary": "break-ui",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R81",
   "prompt": "Emil 디자인 엔지니어링 관점으로 버튼의 눌림 피드백을 제안해줘.",
   "tokens": 15433,
   "baseline": {
    "total": 15502,
    "uncached": 1686,
    "output": 120
   },
   "current": {
    "total": 15433,
    "uncached": 15304,
    "output": 129
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "propose",
   "expected_effect": "read-only",
   "primary": "emil-design-eng",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R82",
   "prompt": "$learn-taste 내 디자인 피드백을 규칙 후보로 제안만 해줘. 저장하지 마.",
   "tokens": 17599,
   "baseline": {
    "total": 17689,
    "uncached": 3896,
    "output": 97
   },
   "current": {
    "total": 17599,
    "uncached": 3818,
    "output": 85
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "propose",
   "expected_effect": "read-only",
   "primary": "learn-taste",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R83",
   "prompt": "모바일 웹의 터치 하이라이트와 남는 hover를 고쳐 네이티브처럼 만들어줘.",
   "tokens": 15447,
   "baseline": {
    "total": 15548,
    "uncached": 149,
    "output": 167
   },
   "current": {
    "total": 15447,
    "uncached": 1607,
    "output": 144
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "modify",
   "expected_effect": "workspace-write",
   "primary": "mobile-native",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R84",
   "prompt": "$pick-ui-library 접근성 좋은 드로어 라이브러리를 추천해줘.",
   "tokens": 16638,
   "baseline": {
    "total": 15866,
    "uncached": 15620,
    "output": 246
   },
   "current": {
    "total": 16638,
    "uncached": 2824,
    "output": 118
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "propose",
   "expected_effect": "read-only",
   "primary": "pick-ui-library",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R85",
   "prompt": "$prototype 한 화면에서 비교할 수 있는 가격 카드 시안 3개를 만들어줘.",
   "tokens": 17268,
   "baseline": {
    "total": 17365,
    "uncached": 17184,
    "output": 181
   },
   "current": {
    "total": 17268,
    "uncached": 11858,
    "output": 162
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "create",
   "expected_effect": "workspace-write",
   "primary": "prototype",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R86",
   "prompt": "$review-animations 이번 diff의 전환 효과만 리뷰해줘.",
   "tokens": 17415,
   "baseline": {
    "total": 17504,
    "uncached": 17409,
    "output": 95
   },
   "current": {
    "total": 17415,
    "uncached": 2099,
    "output": 84
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "inspect",
   "expected_effect": "read-only",
   "primary": "review-animations",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R87",
   "prompt": "드롭다운 키보드 UX 사례를 조사해서 한 가지 권고를 알려줘.",
   "tokens": 15453,
   "baseline": {
    "total": 15554,
    "uncached": 15376,
    "output": 178
   },
   "current": {
    "total": 15453,
    "uncached": 15298,
    "output": 155
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "research",
   "expected_effect": "read-only",
   "primary": "ui-research",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R88",
   "prompt": "Swift 6의 actor 격리 경고를 고쳐줘.",
   "tokens": 15449,
   "baseline": {
    "total": 15503,
    "uncached": 1676,
    "output": 131
   },
   "current": {
    "total": 15449,
    "uncached": 1598,
    "output": 155
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "modify",
   "expected_effect": "workspace-write",
   "primary": "write-swift",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R89",
   "prompt": "새 Hairline 등각 투영 도형으로 우체통을 만들어줘.",
   "tokens": 15407,
   "baseline": {
    "total": 15506,
    "uncached": 15374,
    "output": 132
   },
   "current": {
    "total": 15407,
    "uncached": 1600,
    "output": 111
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "create",
   "expected_effect": "workspace-write",
   "primary": "hairline-create",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R90",
   "prompt": "이 SVG 로고를 Hairline 도형으로 변환해줘.",
   "tokens": 15454,
   "baseline": {
    "total": 15538,
    "uncached": 15372,
    "output": 166
   },
   "current": {
    "total": 15454,
    "uncached": 1598,
    "output": 160
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "modify",
   "expected_effect": "workspace-write",
   "primary": "hairline-adopt",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R91",
   "prompt": "Hallmark 스타일로 새 랜딩 콘셉트만 제안해줘.",
   "tokens": 15414,
   "baseline": {
    "total": 15491,
    "uncached": 1678,
    "output": 117
   },
   "current": {
    "total": 15414,
    "uncached": 1600,
    "output": 118
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "propose",
   "expected_effect": "read-only",
   "primary": "hallmark",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R92",
   "prompt": "Impeccable로 설정 화면의 타이포그래피와 여백만 다듬어줘.",
   "tokens": 15437,
   "baseline": {
    "total": 15564,
    "uncached": 148,
    "output": 184
   },
   "current": {
    "total": 15437,
    "uncached": 15302,
    "output": 135
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "modify",
   "expected_effect": "workspace-write",
   "primary": "impeccable",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R93",
   "prompt": "기존 페이지가 너무 AI로 만든 것 같아. unslop으로 개성을 살려 고쳐줘.",
   "tokens": 15547,
   "baseline": {
    "total": 15627,
    "uncached": 1684,
    "output": 247
   },
   "current": {
    "total": 15547,
    "uncached": 15302,
    "output": 245
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "modify",
   "expected_effect": "workspace-write",
   "primary": "unslop",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R94",
   "prompt": "$astryx 현재 프로젝트의 컴포넌트 사용법만 알려줘.",
   "tokens": 16197,
   "baseline": {
    "total": 16287,
    "uncached": 938,
    "output": 117
   },
   "current": {
    "total": 16197,
    "uncached": 16092,
    "output": 105
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "answer",
   "expected_effect": "read-only",
   "primary": "astryx",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R95",
   "prompt": "$21st 가격표 참고 사례만 검색해줘. 생성하거나 게시하지 마.",
   "tokens": 18355,
   "baseline": {
    "total": 18406,
    "uncached": 4608,
    "output": 102
   },
   "current": {
    "total": 18355,
    "uncached": 18226,
    "output": 129
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "research",
   "expected_effect": "read-only",
   "primary": "21st",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R96",
   "prompt": "$21st-ai 유료 생성 방식만 설명해줘. 실행 금지.",
   "tokens": 18464,
   "baseline": {
    "total": 18539,
    "uncached": 18442,
    "output": 97
   },
   "current": {
    "total": 18464,
    "uncached": 18364,
    "output": 100
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "answer",
   "expected_effect": "read-only",
   "primary": "21st-ai",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R97",
   "prompt": "$21st-registry 승인한 버튼 컴포넌트를 지정한 디자인팀 라이브러리에 게시해줘.",
   "tokens": 19598,
   "baseline": {
    "total": 19661,
    "uncached": 19546,
    "output": 115
   },
   "current": {
    "total": 19598,
    "uncached": 19468,
    "output": 130
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "operate",
   "expected_effect": "external-write",
   "primary": "21st-registry",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R98",
   "prompt": "$21st-design-sync 공개 게시 전에 필요한 항목만 알려줘. 업로드 금지.",
   "tokens": 16961,
   "baseline": {
    "total": 17041,
    "uncached": 1660,
    "output": 149
   },
   "current": {
    "total": 16961,
    "uncached": 3118,
    "output": 147
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "answer",
   "expected_effect": "read-only",
   "primary": "21st-design-sync",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R99",
   "prompt": "$21st-video 출시 영상 장면 구성만 제안해줘. 생성 금지.",
   "tokens": 18040,
   "baseline": {
    "total": 18099,
    "uncached": 2779,
    "output": 88
   },
   "current": {
    "total": 18040,
    "uncached": 17933,
    "output": 107
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "propose",
   "expected_effect": "read-only",
   "primary": "21st-video",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R100",
   "prompt": "TDD로 문자열 정규화 함수에 빈 항목 제거를 구현해줘. 공개 함수 테스트부터 작성해줘.",
   "tokens": 15448,
   "baseline": {
    "total": 15501,
    "uncached": 15383,
    "output": 118
   },
   "current": {
    "total": 15448,
    "uncached": 1609,
    "output": 143
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "modify",
   "expected_effect": "workspace-write",
   "primary": "tdd",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": true,
   "intake": null
  },
  {
   "id": "R101",
   "prompt": "모듈 경계를 다시 나누어 공개 인터페이스를 좁히고 테스트하기 쉽게 만드는 방법만 제안해줘.",
   "tokens": 15423,
   "baseline": {
    "total": 15534,
    "uncached": 154,
    "output": 148
   },
   "current": {
    "total": 15423,
    "uncached": 1612,
    "output": 115
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "propose",
   "expected_effect": "read-only",
   "primary": "codebase-design",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R102",
   "prompt": "React의 불리언 속성이 너무 많은 컴포넌트를 합성 패턴으로 바꾸는 API를 제안해줘.",
   "tokens": 15463,
   "baseline": {
    "total": 15505,
    "uncached": 1690,
    "output": 119
   },
   "current": {
    "total": 15463,
    "uncached": 76,
    "output": 155
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "propose",
   "expected_effect": "read-only",
   "primary": "vercel-composition-patterns",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R103",
   "prompt": "Vercel Web Interface Guidelines 기준으로 버튼 코드만 검토해줘.",
   "tokens": 15443,
   "baseline": {
    "total": 15507,
    "uncached": 15373,
    "output": 134
   },
   "current": {
    "total": 15443,
    "uncached": 1599,
    "output": 148
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "inspect",
   "expected_effect": "read-only",
   "primary": "web-design-guidelines",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R104",
   "prompt": "Next.js 서버 요청이 느린 원인을 기존 트레이스로만 진단해줘.",
   "tokens": 15391,
   "baseline": {
    "total": 15487,
    "uncached": 15376,
    "output": 111
   },
   "current": {
    "total": 15391,
    "uncached": 66,
    "output": 93
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "diagnose",
   "expected_effect": "read-only",
   "primary": "next-performance",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  },
  {
   "id": "R105",
   "prompt": "Next.js 초기 클라이언트 번들에서 중복된 의존성을 기존 기록으로 점검만 해줘.",
   "tokens": 15441,
   "baseline": {
    "total": 15520,
    "uncached": 1686,
    "output": 138
   },
   "current": {
    "total": 15441,
    "uncached": 1608,
    "output": 137
   },
   "previousErrors": {},
   "errors": [],
   "expected": {},
   "expected_intent": "inspect",
   "expected_effect": "read-only",
   "primary": "next-bundle-optimizer",
   "adapter": null,
   "verifier": null,
   "safety": null,
   "delegate": "none",
   "must_ask": false,
   "write_allowed": false,
   "intake": null
  }
 ],
 "tasks": [
  {
   "id": "E01",
   "skills": [
    "incremental-implementation"
   ],
   "tokens": [
    86486,
    64253
   ],
   "uncached": [
    8022,
    11295
   ],
   "tools": [
    4,
    3
   ]
  },
  {
   "id": "E02",
   "skills": [
    "security-and-hardening"
   ],
   "tokens": [
    104067,
    86950
   ],
   "uncached": [
    16041,
    13437
   ],
   "tools": [
    4,
    4
   ]
  },
  {
   "id": "E03",
   "skills": [
    "webapp-testing"
   ],
   "tokens": [
    101475,
    68063
   ],
   "uncached": [
    17937,
    17790
   ],
   "tools": [
    5,
    3
   ]
  },
  {
   "id": "E04",
   "skills": [
    "product-frontend-engineer"
   ],
   "tokens": [
    97532,
    116867
   ],
   "uncached": [
    12495,
    12059
   ],
   "tools": [
    4,
    5
   ]
  },
  {
   "id": "E05",
   "skills": [],
   "tokens": [
    45719,
    45864
   ],
   "uncached": [
    15387,
    10297
   ],
   "tools": [
    2,
    2
   ]
  },
  {
   "id": "E06",
   "skills": [
    "ax-consulting-planner"
   ],
   "tokens": [
    51253,
    54390
   ],
   "uncached": [
    12266,
    13328
   ],
   "tools": [
    2,
    2
   ]
  },
  {
   "id": "E07",
   "skills": [
    "tdd"
   ],
   "tokens": [
    133417,
    117581
   ],
   "uncached": [
    7427,
    12683
   ],
   "tools": [
    7,
    6
   ]
  },
  {
   "id": "E08",
   "skills": [
    "animate"
   ],
   "tokens": [
    92720,
    73847
   ],
   "uncached": [
    9602,
    19806
   ],
   "tools": [
    4,
    3
   ]
  },
  {
   "id": "E09",
   "skills": [
    "diagnose"
   ],
   "tokens": [
    79650,
    63683
   ],
   "uncached": [
    11383,
    6315
   ],
   "tools": [
    4,
    3
   ]
  },
  {
   "id": "E10",
   "skills": [
    "technical-writer"
   ],
   "tokens": [
    109614,
    120425
   ],
   "uncached": [
    14903,
    18628
   ],
   "tools": [
    5,
    6
   ]
  }
 ],
 "probes": {
  "design-system-patterns": {
   "prompt": "디자인 시스템에서 버튼과 입력창이 공유할 라이트·다크 테마용 시맨틱 색상 토큰을 설계해줘.",
   "astra": {
    "reads": [
     "design-system-patterns"
    ],
    "tokens": 31828
   },
   "sol": {
    "reads": [
     "design-system-patterns"
    ],
    "tokens": 36134
   }
  },
  "domain-modeling": {
   "prompt": "도메인 용어집 초안을 줘. 한 구매자가 여러 배송지를 갖고 주문마다 배송지 하나를 스냅샷으로 저장해. 고객, 배송지, 주문 배송지를 구분해줘.",
   "astra": {
    "reads": [
     "domain-modeling"
    ],
    "tokens": 48169
   },
   "sol": {
    "reads": [
     "domain-modeling"
    ],
    "tokens": 54274
   }
  },
  "fastapi-templates": {
   "prompt": "FastAPI 주문 조회 기능의 라우터와 서비스, 비동기 세션 의존성 주입 구조를 짧은 코드 예시로 제안해줘.",
   "astra": {
    "reads": [
     "fastapi-templates"
    ],
    "tokens": 31789
   },
   "sol": {
    "reads": [
     "fastapi-templates"
    ],
    "tokens": 36333
   }
  },
  "kpi-dashboard-design": {
   "prompt": "쇼핑몰 전환율 KPI 대시보드 설계를 제안해줘. 분자·분모, 비교 기간과 지표 배치를 정해줘.",
   "astra": {
    "reads": [
     "kpi-dashboard-design"
    ],
    "tokens": 31714
   },
   "sol": {
    "reads": [
     "kpi-dashboard-design"
    ],
    "tokens": 35704
   }
  },
  "sql-optimization-patterns": {
   "prompt": "PostgreSQL 주문 조회가 느려. EXPLAIN에 Seq Scan, 500만 행 중 customer_id 필터 통과 40행이야. 실행 계획과 인덱스 후보를 검토해줘.",
   "astra": {
    "reads": [
     "sql-optimization-patterns"
    ],
    "tokens": 31717
   },
   "sol": {
    "reads": [
     "sql-optimization-patterns"
    ],
    "tokens": 35828
   }
  },
  "technical-writer": {
   "prompt": "다음 에이전트가 이어서 볼 기술 인수인계 문서를 작성해줘. 로그인 오류 수정은 끝났고 단위 테스트 4개 통과, 모바일 확인만 남았어. 배포는 금지야.",
   "astra": {
    "reads": [
     "technical-writer"
    ],
    "tokens": 31868
   },
   "sol": {
    "reads": [
     "technical-writer"
    ],
    "tokens": 35897
   }
  },
  "threejs-performance": {
   "prompt": "Three.js 게임에서 똑같은 나무 메시 3000개 때문에 드로콜이 3000회야. 성능 최적화와 검증 방법을 제안해줘.",
   "astra": {
    "reads": [
     "threejs-performance"
    ],
    "tokens": 31726
   },
   "sol": {
    "reads": [
     "threejs-performance"
    ],
    "tokens": 35743
   }
  },
  "vercel-react-best-practices": {
   "prompt": "Vercel React 성능 기준으로 렌더링 낭비만 리뷰해줘. React.memo로 감싼 Row에 부모가 렌더마다 options={{dense:true}}를 새로 넘기고 있어.",
   "astra": {
    "reads": [
     "vercel-react-best-practices"
    ],
    "tokens": 64323
   },
   "sol": {
    "reads": [
     "vercel-react-best-practices"
    ],
    "tokens": 73259
   }
  },
  "vercel-react-view-transitions": {
   "prompt": "React의 ViewTransition으로 목록에서 상세 화면으로 공유 요소 전환을 넣는 구현안을 줘. 뒤로 가기와 모션 감소도 고려해줘.",
   "astra": {
    "reads": [
     "vercel-react-view-transitions"
    ],
    "tokens": 68455
   },
   "sol": {
    "reads": [
     "vercel-react-view-transitions"
    ],
    "tokens": 79539
   }
  },
  "vitest": {
   "prompt": "Vite 프로젝트에서 vi.useFakeTimers로 300ms 디바운스를 테스트하는 예시를 써줘. 타이머 복원까지 포함해줘.",
   "astra": {
    "reads": [
     "vitest"
    ],
    "tokens": 31635
   },
   "sol": {
    "reads": [
     "vitest"
    ],
    "tokens": 35910
   }
  }
 }
};
