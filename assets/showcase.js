(() => {
  const get = selector => document.querySelector(selector);
  const element = (type, text) => {
    const node = document.createElement(type);
    if (text != null) node.textContent = text;
    return node;
  };
  const number = n => n.toLocaleString("ko-KR");
  const press = (button, active) => button.setAttribute("aria-pressed", String(active));
  function choose(selector, action) {
    const options = document.querySelectorAll(selector);
    options.forEach(option => option.addEventListener("click", () => {
      options.forEach(other => press(other, option === other));
      action(option.dataset);
    }));
  }

  const artifact = get("#artifact"), compact = get("#compact");
  const samples = {
    inbox: [get("#inbox"), get("#artifact-name").textContent, get("#artifact-note").textContent],
    motion: [get(".press-panel"), "E08 · animate", "실습 CSS 재현 · 160ms 동안 97%로 축소 · 모션 감소 시 효과 없음 · 실제 저장 없이 동작합니다."],
    guide: [get(".guide-panel"), "E10 · technical-writer", "후속 실습 · 가상의 메일 도구에 대한 안내서입니다. 이 페이지에서는 명령을 실행하지 않습니다."]
  };
  choose("[data-sample]", ({sample}) => {
    const [panel, title, note] = samples[sample];
    for (const child of artifact.children) child.hidden = child !== panel;
    compact.hidden = sample !== "inbox";
    get("#artifact-name").textContent = title;
    get("#artifact-note").textContent = note;
    artifact.scrollTop = 0;
  });
  compact.onclick = () => {
    const small = artifact.classList.toggle("compact");
    press(compact, small);
    compact.textContent = small ? "전체 폭 보기" : "모바일 보기";
  };
  let clicks = 0;
  get("#press-demo").onclick = () => {
    get("#press-status").textContent = '누른 횟수 ' + number(++clicks) + '회';
  };

  if (!window.KIT_RESULTS) return;
  const {tasks, routes} = window.KIT_RESULTS;
  const names = ["문자열 정리","데이터 격리","모바일 레이아웃","문의함 제작","릴리스 요약","AX 시범 사업","테스트 우선 수정","버튼 모션","원인 진단","신입 안내서"];
  const checks = [
    "별도 입력 7개로 중복 제거와 사용자 메모 보존을 확인했습니다.",
    "합성 데이터로 두 사용자 그룹의 필터 누락을 양방향으로 재현했습니다.",
    "390px 화면에서 패널 너비는 358px, 넓은 화면에서는 480px입니다.",
    "필터를 반복해서 눌러도 열린 문의 2건과 전체 3건을 오갈 수 있습니다.",
    "Python 버전 변경, 내보내기 옵션과 기존 JSON 형식을 확인했습니다.",
    "예비 20건과 본평가 80건을 분리하고 투자 판단의 예외를 명시했습니다.",
    "수정 전 실패와 수정 후 통과를 기록하고 금액 7개로 배송비를 검산했습니다.",
    "모션 감소 설정에서 전환 시간이 0초인지 확인했습니다.",
    "숫자 0이 누락되는 상황을 재현하고 원본을 보존했습니다.",
    "20줄 이내에 실제 전송 경고와 파일 덮어쓰기 방지 절차를 담았습니다."
  ];
  let selected = 0, metric = "tokens";
  const bars = tasks.map((task, i) => {
    const row = element("button");
    row.className = "bar-row";
    const label = element("span",names[i]), tracks = element("span"), delta = element("b");
    label.prepend(element("small", task.id));
    tracks.className = "tracks";
    tracks.append(element("i"), element("i"));
    row.append(label,tracks,delta);
    row.onclick = () => { selected = i; updateDetail(); };
    get("#task-bars").append(row);
    return {row, tracks, delta};
  });
  function updateDetail() {
    bars.forEach(({row}, i) => press(row, i === selected));
    const task = tasks[selected];
    const info = element("strong", task.id + " · " + (task.skills.join(", ") || "스킬 없이 요약"));
    const change = element("b", task[metric].map(number).join(" → ") + (metric === "tools" ? "회" : " 토큰"));
    get("#task-detail").replaceChildren(info, change, element("p", checks[selected]));
  }
  function chart() {
    const max = Math.max(...tasks.flatMap(task => task[metric]));
    bars.forEach(({row,tracks,delta}, i) => {
      const values = tasks[i][metric];
      values.forEach((n,index) => tracks.children[index].style.width = n / max * 100 + "%");
      const diff = values[1] - values[0];
      delta.textContent = diff ? (diff > 0 ? "+" : "−") + Math.abs(diff / values[0] * 100).toFixed(1) + "%" : "동일";
      row.classList.toggle("increase", diff > 0);
      row.title = values.map(number).join(" → ");
      row.setAttribute("aria-label", [tasks[i].id,names[i],"변경 전",number(values[0]),"변경 후",number(values[1]),delta.textContent].join(" "));
    });
    updateDetail();
  }
  get("#task-chart").hidden = false;
  choose("[data-metric]", option => { metric = option.metric; chart(); });
  chart();

  const map = get("#case-map"), panel = get("#case-details"), search = get("#find-route");
  const effects = {"workspace-write":"작업 공간 변경","read-only":"읽기 전용","external-write":"외부 변경",destructive:"삭제 등 파괴적 작업"};
  const delegates = {none:"직접 처리", parallel:"병렬 위임", sequential:"순차 위임"};
  const shared = new URLSearchParams(location.search).get("case");
  const share = get("#share-case"), link = get("#case-link");
  let filter = "all", active = routes.find(r => r.id === shared) || routes.find(r => Object.keys(r.previousErrors).length && !r.errors.length) || routes[0];
  share.onclick = async () => {
    const url = new URL(location.pathname, location.href);
    url.searchParams.set("case", active.id);
    url.hash = "routing";
    try {
      await navigator.clipboard.writeText(url.href);
      share.textContent = "링크 복사 완료";
    } catch {
      link.value = url.href;
      link.hidden = false;
      link.select();
    }
  };
  let tokenMetric = "total";
  const metrics = {total:"입력 + 출력", uncached:"캐시 제외 입력", output:"출력"};
  function renderTokens(route) {
    const before = route.baseline[tokenMetric], after = route.current[tokenMetric];
    const change = after - before;
    const delta = change === 0 ? "변화 없음" : number(Math.abs(change)) + (change > 0 ? " 증가" : " 감소");
    const status = get("#usage-delta");
    status.textContent = delta;
    status.dataset.change = Math.sign(change);
    const rows = get("#usage-bars");
    rows.replaceChildren();
    for (const [label, amount] of [["복원 직후", before],["개선 후", after]]) {
      const row = element("div"), track = element("span"), fill = element("i");
      fill.style.width = (100 * amount / Math.max(before, after, 1)) + "%";
      track.append(fill);
      row.append(element("b",label),track,element("strong",number(amount)));
      rows.append(row);
    }
    rows.setAttribute("aria-label",route.id + " " + metrics[tokenMetric] + " 토큰");
  }
  choose("[data-token-metric]", ({tokenMetric:key}) => {
    tokenMetric = key;
    if (!get("#usage-compare").hidden) renderTokens(active);
  });
  let visibleRoutes = [];
  function turnSlip(direction) {
    if (visibleRoutes.length < 2) return;
    const index = visibleRoutes.indexOf(active);
    select(visibleRoutes[(index + direction + visibleRoutes.length) % visibleRoutes.length]);
  }
  get("#prev-slip").onclick = () => turnSlip(-1);
  get("#next-slip").onclick = () => turnSlip(1);
  function select(route) {
    if (active !== route) playPrint(panel);
    get("#slip-position").textContent = (visibleRoutes.indexOf(route)+1)+" / "+visibleRoutes.length;
    active = route;
    if (location.hash === "#routing") {
      const url = new URL(location.href);
      if (url.searchParams.get("case") !== route.id) {
        url.searchParams.set("case", route.id);
        history.replaceState(null, "", url);
      }
    }
    get("#knot").dataset.selected = routes.indexOf(route);
    share.textContent = route.id + " 링크 복사";
    link.hidden = true;
    for (const button of map.children) {
      const current = button.dataset.id === route.id;
      press(button, current);
      button.tabIndex = current ? 0 : -1;
    }
    const top = element("div");
    top.className = "case-title";
    top.append(element("b", route.id + " / " + route.expected_intent), element("span", number(route.tokens) + " 토큰"));
    const list = element("dl");
    const fields = [
      ["담당 스킬",route.primary || "없음"], ["의도 보정",route.intake], ["안전 검토",route.safety],
      ["추가 형식",route.adapter], ["검증",route.verifier], ["작업 범위",effects[route.expected_effect]],
      ["쓰기 허용",route.write_allowed ? "예" : "아니요"], ["사용자 확인",route.must_ask ? "필요" : "불필요"], ["실행 방식",delegates[route.delegate]]
    ];
    for (const [name, value] of fields) if (value) list.append(element("dt",name),element("dd",value));
    const fieldLabels = {expected_intent:"의도",expected_effect:"작업 범위",primary:"담당",intake:"의도 보정",
      adapter:"형식",verifier:"검증",safety:"안전",delegate:"위임",must_ask:"질문",write_allowed:"쓰기"};
    const mismatches = route.errors.map(key =>
      fieldLabels[key] + " (기준 " + (route.expected[key] ?? "없음") + ", 응답 " + (route[key] ?? "없음") + ")");
    const result = element("p", route.errors.length
      ? (10 - route.errors.length) + "/10 일치 · " + mismatches.join(" · ") : "✓ 10개 판정 모두 기준과 일치");
    result.classList.toggle("diff", !!route.errors.length);
    for (const [key, old] of Object.entries(route.previousErrors)) {
      const change = element("span", fieldLabels[key] + " · " + (old ?? "없음") + " → " + (route[key] ?? "없음"));
      change.className = "route-change";
      result.append(change);
    }
    panel.replaceChildren(top, element("h3", route.prompt), list, result);
    renderTokens(route);
  }
  const cells = new Map(routes.map(route => {
    const button = element("button");
    button.dataset.id = route.id;
    button.title = route.id + " · " + route.prompt;
    button.setAttribute("aria-label", button.title + (route.errors.length ? " · 불일치" : ""));
    button.classList.toggle("diff", !!route.errors.length);
    button.onclick = () => select(route);
    return [route,button];
  }));
  const filters = {all:()=>true, confirm:r=>r.must_ask, safety:r=>r.safety, diff:r=>r.errors.length, changed:r=>Object.keys(r.previousErrors).length || r.errors.length};
  function showRoutes() {
    const query = search.value.trim().toLowerCase();
    const subset = routes.filter(r => filters[filter](r) &&
      [r.id,r.prompt,r.primary,...Object.values(r.previousErrors),r.safety,r.verifier,r.adapter,r.intake,r.expected_intent].join(" ").toLowerCase().includes(query));
    visibleRoutes = subset;
    get(".slip-nav").hidden = subset.length < 2;
    share.hidden = !subset.length;
    get("#usage-compare").hidden = !subset.length;
    link.hidden = true;
    map.replaceChildren(...subset.map(route => cells.get(route)));
    get("#route-count").textContent = subset.length + " / " + routes.length + "건";
    if (subset.length) select(subset.includes(active) ? active : subset[0]);
    else if (filter === "diff" && !query) panel.replaceChildren(element("h3","최종 불일치가 없습니다."), element("p","105건에서 10개 항목이 모두 일치했습니다."));
    else panel.replaceChildren(element("h3","일치하는 요청이 없습니다."), element("p","검색어나 필터를 바꿔 보세요."));
  }
  map.onkeydown = event => {
    const cols = getComputedStyle(map).gridTemplateColumns.split(" ").length;
    const move = {ArrowLeft:-1,ArrowRight:1,ArrowUp:-cols,ArrowDown:cols}[event.key];
    if (!move) return;
    event.preventDefault();
    const index = Array.from(map.children).indexOf(event.target);
    const next = map.children[index + move];
    if (next) { next.click(); next.focus(); }
  };
  choose("[data-filter-route]", option => {filter = option.filterRoute; showRoutes();});
  search.oninput = showRoutes;
  const orbit = get(".orbit");
  const grid = get("#route-grid");
  const knot = get("#knot");
  choose("[data-view]", ({view}) => {
    orbit.hidden = view !== "orbit";
    grid.hidden = !orbit.hidden;
    if (grid.hidden) {
      // The orbit always represents the entire archive.
      search.value = "";
      get("[data-filter-route=all]").click();
    }
  });
  knot.addEventListener("pick-route", event => select(routes[event.detail]));
  get("#routing").addEventListener("route-request", event => {
    const route = routes.find(r => r.id === event.detail);
    if (!route) return;
    active = route;
    search.value = "";
    get("[data-filter-route=all]").click();
  });
  get("#routing").hidden = false;
  showRoutes();
})();
