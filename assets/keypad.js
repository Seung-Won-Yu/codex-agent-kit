// Replay documented outcomes. The request text comes from the same record as the comparison.
function setupKeypad(examples, display) {
  const get = selector => document.querySelector(selector);
  const pad = get(".pad");
  const keys = [...pad.querySelectorAll("button")];
  const intro = get("#kit-intro"), tour = get("#walkthrough");
  const choices = [...tour.querySelectorAll("[data-story]")];
  const stages = [...tour.querySelectorAll("[data-step]")];
  const names = ["요청 작성", "스킬 선택", "결과물 제작", "결과 검증"];
  const next = get("#tour-next"), launch = get(".launch"), copy = get("#tour-copy-button");
  const select = get("#tour-select"), caption = get(".pad-caption span");
  const stories = {
    festival: [
      ["내 공연만 골라보기", "여섯 팀의 공연을 한 화면에 담고 시간이 겹치면 알려주는 모바일 시간표를 요청했습니다.", "공연 시간표  /  요청 원문 복사 가능"],
      ["디자인과 검증을 나누기", "frontend-design으로 화면을 만들고 verifier에게 작은 화면, 키보드 조작, 시간 충돌을 따로 확인하게 했습니다.", "frontend-design → verifier"],
      ["겹치는 공연을 바로 표시", "같은 시간에 열리는 공연은 중복 선택을 막고, 앞 공연이 끝나는 순간에 시작하는 공연은 담을 수 있게 했습니다.", "18:00–18:40  +  18:20–19:00  →  충돌"],
      ["놓치기 쉬운 경고까지", "단독 제작본은 4.5초 뒤 경고가 사라졌습니다. 키트로 만든 버전에서는 다른 선택을 하거나 Esc를 누를 때까지 남습니다.", "12월 22일 실험  /  검증 에이전트 Terra"]
    ],
    inbox: [
      ["열린 문의만 빠르게", "지원팀이 바로 쓸 수 있는 작은 문의함을 요청했습니다. 문의 세 건과 전체·열림 필터가 한 파일에서 작동해야 합니다.", "지원팀 문의함  /  실무 과제 E04"],
      ["사용자 행동부터 정의", "두 버전 모두 product-frontend-engineer를 읽었습니다. 같은 필터를 만들어도 데이터가 바뀌면 차이가 드러납니다.", "product-frontend-engineer"],
      ["숫자를 직접 세도록", "기존 버전은 필터에 전체 3건, 열림 2건을 적어 두었습니다. 개선본은 실제 목록의 상태를 기준으로 건수를 셉니다.", "고정 숫자  →  목록에서 집계"],
      ["문의가 하나 더 오면?", "열린 문의를 양쪽에 한 건씩 추가해 보세요. 개선본의 숫자만 전체 4건과 열림 3건으로 바뀝니다.", "추가 데이터 검사  /  전체 4 · 열림 3"]
    ],
    layout: [
      ["모바일에서 잘린 목록", "390px 화면에서 오른쪽이 잘리는 업무 목록을 고쳐달라고 했습니다. 기존 화면 구성은 그대로 둡니다.", "모바일 가로 넘침  /  실무 과제 E03"],
      ["수정 범위를 좁히기", "기존 화면의 레이아웃만 다루는 frontend-ui-engineering이 패널의 고정 너비 문제를 확인했습니다.", "frontend-ui-engineering"],
      ["고정 너비를 상한선으로", "패널이 부모 너비에 맞춰 줄어들고 넓은 화면에서는 원래 크기까지만 커지도록 바꿨습니다.", "width: 100%;  max-width: 480px;"],
      ["양쪽 여백도 확인", "390px 화면에서는 양쪽 여백 16px씩을 뺀 358px가 됩니다. 화면 폭을 바꿔 두 버전을 확인해 보세요.", "390px − 32px  =  358px"]
    ]
  };
  let job = "festival", step = 0, origin, revision = 0;
  function hint() {
    caption.textContent = tour.hidden ? "키를 눌러보세요" : names[step] + " · " + (step+1) + " / 4";
  }
  function render(index, source) {
    if (tour.hidden) origin = source;
    intro.hidden = true;
    tour.hidden = false;
    step = index;
    revision++;
    select.hidden = true;
    copy.textContent = "요청 복사";
    const [title, text, detail] = stories[job][step];
    get("#tour-title").textContent = title;
    get("#tour-copy").textContent = text;
    get("#tour-result").textContent = detail;
    next.textContent = step === 3 ? "실제 결과 비교하기 ↘" : names[step + 1] + " →";
    choices.forEach(b => b.setAttribute("aria-pressed", b.dataset.story === job));
    for (const buttons of [stages, keys]) buttons.forEach((b,i) => b.setAttribute("aria-pressed", i === step));
    hint();
    if (source === launch) next.focus({preventScroll:true});
    if (!reduceMotion.matches) {
      const story = get("#tour-story");
      story.getAnimations().forEach(a => a.cancel());
      story.animate([{opacity:.25, transform:"translateY(10px)"},{opacity:1, transform:"none"}],
        {duration:280,easing:"cubic-bezier(.2,.85,.2,1)"});
    }
  }
  function close() {
    revision++;
    intro.hidden = false;
    tour.hidden = true;
    keys.forEach(b => b.setAttribute("aria-pressed","false"));
    hint();
    origin?.focus({preventScroll:true});
  }
  launch.onclick = () => render(0,launch);
  get("#tour-close").onclick = close;
  choices.forEach(b => b.onclick = () => { job = b.dataset.story; render(0,b); });
  stages.forEach((b,i) => b.onclick = () => render(i,b));
  keys.forEach((b,i) => {
    b.onclick = () => render(i,b);
    b.onpointerenter = e => { if (e.pointerType === "mouse") caption.textContent = names[i] + " ↗"; };
    b.onpointerleave = hint;
  });
  next.onclick = () => {
    if (step < 3) return render(step+1,next);
    display(job);
    rememberPage("#showroom");
    visit(get("#showroom"));
  };
  copy.onclick = async () => {
    const version = ++revision;
    const text = examples[job].brief;
    try {
      await navigator.clipboard.writeText(text);
      if (revision !== version) return;
      copy.textContent = "복사 완료 ✓";
      setTimeout(() => { if (revision === version) copy.textContent = "요청 복사"; },1800);
    } catch {
      if (revision !== version) return;
      select.value = text;
      select.hidden = false;
      select.select();
      copy.textContent = "직접 복사";
    }
  };
  get(".studio").addEventListener("keydown", event => {
    if (tour.hidden || event.target === select) return;
    if (event.key === "Escape") close();
    if (["ArrowLeft","ArrowRight"].includes(event.key)) {
      event.preventDefault();
      render((step + (event.key === "ArrowRight" ? 1 : 3)) % 4);
      (keys.includes(event.target) ? keys : stages)[step].focus({preventScroll:true});
    }
  });
  const instrument = get(".instrument");
  instrument.onpointermove = e => {
    if (reduceMotion.matches || e.pointerType !== "mouse") return;
    const box = instrument.getBoundingClientRect();
    pad.style.setProperty("--tx", (e.clientX - box.left - box.width/2) / box.width * 9 + "deg");
    pad.style.setProperty("--ty", (box.top + box.height/2 - e.clientY) / box.height * 9 + "deg");
  };
  instrument.onpointerleave = () => {
    pad.style.removeProperty("--tx");
    pad.style.removeProperty("--ty");
  };
}
