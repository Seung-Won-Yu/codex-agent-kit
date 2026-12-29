// Replay documented outcomes. The request text comes from the same record as the comparison.
function setupPrinter(examples, display) {
  const get = selector => document.querySelector(selector);
  const pad = get(".pad");
  const keys = [...pad.querySelectorAll("button")];
  const copy = get("#tour-copy-button");
  const select = get("#tour-select"), ticket = get("#ticket");
  const stories = {
    festival: [
      "여섯 팀의 공연을 한 화면에 담고 시간이 겹치면 알려주는 모바일 시간표를 요청했습니다.",
      "frontend-design으로 화면을 만들고 verifier에게 작은 화면, 키보드 조작, 시간 충돌을 따로 확인하게 했습니다.",
      "같은 시간에 열리는 공연은 중복 선택을 막고, 앞 공연이 끝나는 순간에 시작하는 공연은 담을 수 있게 했습니다.",
      "단독 제작본은 4.5초 뒤 경고가 사라졌습니다. 키트로 만든 버전에서는 다른 선택을 하거나 Esc를 누를 때까지 남습니다."
    ],
    inbox: [
      "지원팀이 바로 쓸 수 있는 작은 문의함을 요청했습니다. 문의 세 건과 전체·열림 필터가 한 파일에서 작동해야 합니다.",
      "두 버전 모두 product-frontend-engineer를 읽었습니다. 같은 필터를 만들어도 데이터가 바뀌면 차이가 드러납니다.",
      "기존 버전은 필터에 전체 3건, 열림 2건을 적어 두었습니다. 개선본은 실제 목록의 상태를 기준으로 건수를 셉니다.",
      "열린 문의를 양쪽에 한 건씩 추가해 보세요. 개선본의 숫자만 전체 4건과 열림 3건으로 바뀝니다."
    ],
    layout: [
      "390px 화면에서 오른쪽이 잘리는 업무 목록을 고쳐달라고 했습니다. 기존 화면 구성은 그대로 둡니다.",
      "기존 화면의 레이아웃만 다루는 frontend-ui-engineering이 패널의 고정 너비 문제를 확인했습니다.",
      "패널이 부모 너비에 맞춰 줄어들고 넓은 화면에서는 원래 크기까지만 커지도록 바꿨습니다.",
      "390px 화면에서는 양쪽 여백 16px씩을 뺀 358px가 됩니다. 화면 폭을 바꿔 두 버전을 확인해 보세요."
    ]
  };
  let job = "festival", revision = 0;
  const labels = {
    festival: ["밤섬 사운드", "서울 인디 음악 페스티벌 · 공연 시간표", "frontend-design × verifier"],
    inbox: ["열린 문의함", "목록에 한 건을 더하면 숫자도 바뀔까?", "product-frontend-engineer"],
    layout: ["390px의 여백", "모바일에서 잘리던 업무 목록 고치기", "frontend-ui-engineering"]
  };
  const motions = new WeakMap();
  const motion = (el, frames, duration, easing = "cubic-bezier(.22,.8,.23,1)") => {
    // Querying all animations after replacing the ticket would force a style flush.
    motions.get(el)?.cancel();
    if (!reduceMotion.matches) motions.set(el,el.animate(frames,{duration,easing}));
  };
  const stock = get(".stock"), machine = get(".machine");
  const mirror = carryTicket(ticket, stock);
  const phases = ["요청","스킬","제작","검증"];
  function printSteps(index, title) {
    get(".work-no").textContent = "작업표  /  Nº 00" + (index+1);
    get("#tour-title").textContent = title;
    const lines = stories[job].map((body, i) => {
      const row = document.createElement("li");
      const name = document.createElement("b");
      name.textContent = phases[i];
      const text = document.createElement("p");
      text.textContent = body;
      row.append(name,text);
      return row;
    });
    get(".print-steps").replaceChildren(...lines);
    select.hidden = true;
    revision++;
    copy.textContent = "요청 원문 복사";
  }
  function print(name) {
    job = name;
    const index = keys.findIndex(b => b.dataset.key === job);
    const [title, desc, route] = labels[job];
    keys.forEach((k,i) => k.setAttribute("aria-pressed", i === index));
    ticket.dataset.job = job;
    get("#print-name").textContent = title;
    get("#print-sub").textContent = desc;
    get("#print-route").textContent = route;
    get("#serial").textContent = "Nº 00"+(index+1);
    ticket.setAttribute("aria-label",stock.textContent.trim().replace(/\s+/g," ")+" 결과물 비교하기");
    get(".readout b").textContent = "0"+(index+1)+" / 03";
    get("#job-status").textContent = title+" · "+route+". 티켓을 누르면 두 결과물을 볼 수 있습니다.";
    printSteps(index,title);
    mirror();
    display(job);
    motion(stock,[{transform:"translateY(-97%)"},{transform:"translateY(-61%)",offset:.27},
      {transform:"translateY(-59%)",offset:.35},{transform:"translateY(-12%)",offset:.73},
      {transform:"translateY(-12%)",offset:.8},{transform:"translateY(0)"}],520,"linear");
    motion(pad,[{translate:"0 0"},{translate:"0 2px"},{translate:"0 0"}],155);
  }
  function goTo(id) {
    rememberPage(id);
    visit(get(id));
  }
  function compare() { goTo("#showroom"); }
  print(job);
  get(".launch").onclick = compare;
  get("#start-tour").onclick = () => goTo("#walkthrough");
  keys.forEach(b => b.onclick = () => print(b.dataset.key));
  // Touch uses native scrolling even when the gesture begins on the paper.
  let drag, moved = false;
  ticket.onpointerdown = e => {
    if (e.pointerType === "touch" || !e.isPrimary || e.button !== 0) return;
    ticket.setPointerCapture(e.pointerId);
    drag = {y:e.clientY, id:e.pointerId, distance:0};
    moved = false;
    motions.get(stock)?.cancel();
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
    if (tear) compare();
    else if (moved) motion(stock,[{transform:"translateY("+y+")"},{transform:"translateY(0)"}],210);
    ticket.style.removeProperty("--pull");
  }
  ticket.onpointerup=ticket.onpointercancel=ticket.onlostpointercapture=release;
  ticket.onclick=e => { if (!moved || e.detail === 0) compare(); moved=false; };
  copy.onclick = async () => {
    const version = ++revision;
    const text = examples[job].brief;
    try {
      await navigator.clipboard.writeText(text);
      if (revision !== version) return;
      copy.textContent = "복사 완료 ✓";
      setTimeout(() => { if (revision === version) copy.textContent = "요청 원문 복사"; },1800);
    } catch {
      if (revision !== version) return;
      select.value = text;
      select.hidden = false;
      select.select();
      copy.textContent = "직접 복사";
    }
  };
  get(".studio").addEventListener("keydown", event => {
    if (!["ArrowLeft","ArrowRight"].includes(event.key)) return;
    const dir = event.key === "ArrowRight" ? 1 : -1;
    if (keys.includes(event.target)) {
      event.preventDefault();
      const key=keys[(keys.indexOf(event.target)+dir+keys.length)%keys.length];
      key.focus({preventScroll:true});
      key.click();
    }
  });
  // Coalesce pointer events with scroll measurements. A queued tilt must not outlive the pointer.
  let pointer;
  machine.onpointermove = e => {
    if (reduceMotion.matches || e.pointerType !== "mouse" || drag) return;
    pointer = {x:e.clientX,y:e.clientY};
    paperTrail.request();
  };
  machine.onpointerleave = () => {
    pointer = null;
    machine.style.removeProperty("--roll");
    machine.style.removeProperty("--tilt");
  };
  reduceMotion.addEventListener("change",machine.onpointerleave);
  paperTrail.watch(() => {
    if (!pointer) return;
    const box = machine.getBoundingClientRect();
    const roll = ((pointer.x-box.left)/box.width-.5)*5;
    const tilt = (.5-(pointer.y-box.top)/box.height)*7;
    pointer = null;
    return () => {
      machine.style.setProperty("--roll",roll+"deg");
      machine.style.setProperty("--tilt",tilt+"deg");
    };
  });
}
