// Replay documented outcomes. The request text comes from the same record as the comparison.
function setupPrinter(examples, display) {
  const get = selector => document.querySelector(selector);
  const pad = get(".pad");
  const keys = [...pad.querySelectorAll("button")];
  const intro = get("#kit-intro"), tour = get("#walkthrough");
  const choices = [...tour.querySelectorAll("[data-story]")];
  const stages = [...tour.querySelectorAll("[data-step]")];
  const names = ["요청 작성", "스킬 선택", "결과물 제작", "결과 검증"];
  const next = get("#tour-next"), launch = get("#start-tour"), copy = get("#tour-copy-button");
  const select = get("#tour-select"), ticket = get("#ticket");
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
  const labels = {
    festival: ["밤섬 사운드", "서울 인디 음악 페스티벌 · 공연 시간표", "frontend-design × verifier"],
    inbox: ["열린 문의함", "목록에 한 건을 더하면 숫자도 바뀔까?", "product-frontend-engineer"],
    layout: ["390px의 여백", "모바일에서 잘리던 업무 목록 고치기", "frontend-ui-engineering"]
  };
  const motion = (el, frames, duration, easing = "cubic-bezier(.22,.8,.23,1)") => {
    el.getAnimations().forEach(a => a.cancel());
    if (!reduceMotion.matches) return el.animate(frames,{duration,easing});
  };
  const stock = get(".stock"), machine = get(".machine");
  let opened = 0;
  function print(name) {
    job = name;
    const index = keys.findIndex(b => b.dataset.key === job);
    const [title, desc, route] = labels[job];
    keys.forEach((k,i) => k.setAttribute("aria-pressed", i === index));
    ticket.dataset.job = job;
    ticket.setAttribute("aria-label",title+" 결과물 비교하기");
    get("#print-name").textContent = title;
    get("#print-sub").textContent = desc;
    get("#print-route").textContent = route;
    get("#serial").textContent = "Nº 00"+(index+1);
    get(".readout b").textContent = "0"+(index+1)+" / 03";
    get("#job-status").textContent = title+" · "+route+". 티켓을 누르면 두 결과물을 볼 수 있습니다.";
    motion(stock,[{transform:"translateY(-97%)"},{transform:"translateY(-61%)",offset:.27},
      {transform:"translateY(-59%)",offset:.35},{transform:"translateY(-12%)",offset:.73},
      {transform:"translateY(-12%)",offset:.8},{transform:"translateY(0)"}],520,"linear");
    motion(pad,[{translate:"0 0"},{translate:"0 2px"},{translate:"0 0"}],155);
  }
  function compare(from = "0px") {
    const id = ++opened;
    const go = () => {
      if (id !== opened) return;
      display(job);
      rememberPage("#showroom");
      visit(get("#showroom"));
    };
    const leave = motion(stock,[{transform:"translateY("+from+")"},{transform:"translate(2%,27%) rotate(4deg)",opacity:0}],180);
    if (!leave) return go();
    leave.onfinish = () => {
      go();
      motion(stock,[{transform:"translateY(-96%)"},{transform:"translateY(0)"}],440);
    };
  }
  print(job);
  get(".launch").onclick = () => compare();
  // Touch drags on the paper follow the roll. Everything around it scrolls normally.
  let drag, moved = false;
  ticket.onpointerdown = e => {
    if (!e.isPrimary || e.button !== 0) return;
    ticket.setPointerCapture(e.pointerId);
    drag = {y:e.clientY, id:e.pointerId, distance:0};
    moved = false;
    stock.getAnimations().forEach(a=>a.cancel());
  };
  ticket.onpointermove = e => {
    if (drag?.id !== e.pointerId) return;
    drag.distance = e.clientY - drag.y;
    if (Math.abs(drag.distance)>6) moved=true;
    if (moved && !reduceMotion.matches)
      ticket.style.setProperty("--pull", Math.max(-16,Math.min(drag.distance*.63,70))+"px");
  };
  function release(e) {
    if (drag?.id !== e.pointerId) return;
    const tear = e.type === "pointerup" && drag.distance > 44;
    drag = null;
    const y = ticket.style.getPropertyValue("--pull") || "0px";
    if (tear) compare(y);
    else if (moved) motion(stock,[{transform:"translateY("+y+")"},{transform:"translateY(0)"}],210);
    ticket.style.removeProperty("--pull");
  }
  ticket.onpointerup=ticket.onpointercancel=ticket.onlostpointercapture=release;
  ticket.onclick=e => { if (!moved || e.detail === 0) compare(); moved=false; };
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
    stages.forEach((b,i) => b.setAttribute("aria-pressed", i === step));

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


    origin?.focus({preventScroll:true});
  }
  launch.onclick = () => render(0,launch);
  get("#tour-close").onclick = close;
  choices.forEach(b => b.onclick = () => { print(b.dataset.story); render(0,b); });
  stages.forEach((b,i) => b.onclick = () => render(i,b));
  keys.forEach(b => b.onclick = () => {
    print(b.dataset.key);
    if (!tour.hidden) render(0,b);
  });
  next.onclick = () => {
    if (step < 3) return render(step+1,next);
    compare();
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
    if (event.target === select) return;
    if (!tour.hidden && event.key === "Escape") return close();
    if (!["ArrowLeft","ArrowRight"].includes(event.key)) return;
    const dir = event.key === "ArrowRight" ? 1 : -1;
    if (keys.includes(event.target)) {
      event.preventDefault();
      const key=keys[(keys.indexOf(event.target)+dir+keys.length)%keys.length];
      key.focus({preventScroll:true});
      key.click();
    } else if (!tour.hidden) {
      event.preventDefault();
      render((step+dir+4)%4);
      stages[step].focus({preventScroll:true});
    }
  });
  machine.onpointermove = e => {
    if (reduceMotion.matches || e.pointerType !== "mouse" || drag) return;
    const box = machine.getBoundingClientRect();
    machine.style.setProperty("--roll", ((e.clientX-box.left)/box.width-.5)*5+"deg");
    machine.style.setProperty("--tilt", (.5-(e.clientY-box.top)/box.height)*7+"deg");
  };
  machine.onpointerleave = () => {
    machine.style.removeProperty("--roll");
    machine.style.removeProperty("--tilt");
  };
}
