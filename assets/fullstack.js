// The profile traces are archived CLI reads. No inference takes place in the browser.
(() => {
  const panel = document.querySelector("#models");
  const domains = {design:"디자인",games:"게임",frontend:"프런트엔드",backend:"백엔드",database:"데이터베이스",analysis:"분석"};
  const find = s => panel.querySelector(s);
  const traces = window.KIT_RESULTS.probes;
  const node = (tag, label) => {
    const el = document.createElement(tag);
    el.textContent = label;
    return el;
  };
  // Both needles use a common zero-based scale across every domain.
  const maximum = Math.ceil(Math.max(...Object.values(traces).flatMap(t => [t.astra.tokens,t.sol.tokens])) / 10000) * 10000;
  const meters = [...panel.querySelectorAll(".gauge")];
  for (const meter of meters) {
    const dial = document.createElementNS("http://www.w3.org/2000/svg","svg");
    dial.setAttribute("viewBox","0 0 220 118");
    for (let i = 0; i <= 40; i++) {
      const tick = document.createElementNS(dial.namespaceURI,"path");
      tick.setAttribute("transform","rotate("+(-60 + 3*i)+" 110 115)");
      tick.setAttribute("d",i%5 === 0 ? "M110 12v13" : "M110 12v6");
      tick.setAttribute("stroke",i>31 ? "#e43b14" : "currentColor");
      tick.setAttribute("stroke-width",i%5 === 0 ? 2.5 : 1);
      dial.append(tick);
    }
    meter.prepend(dial);
    meter.append(node("small","0"),node("small",maximum/1000+"k"));
  }
  const catalog = window.CODEX_SKILL_CATALOG;
  const samples = catalog.filter(row => traces[row.name]);
  const roll = find(".probe-roll");
  const rows = samples.map((sample,i) => {
    const trace = traces[sample.name];
    const row = document.createElement("article");
    row.append(node("small",String(i+1).padStart(2,"0")+"   /   "+(domains[sample.group] || sample.category)),
      node("h3",trace.prompt));
    const skills = [...new Set([...trace.astra.reads,...trace.sol.reads])].join(" · ");
    row.append(node("code",skills));
    const pair = node("div","");
    for (const profile of ["astra","sol"]) {
      const mark = node("span",profile === "astra" ? "Astra " : "Sol ");
      mark.append(node("b", trace[profile].tokens.toLocaleString("ko-KR")));
      pair.append(mark);
    }
    row.append(pair);
    roll.append(row);
    return row;
  });
  let index = 0;
  function render(i) {
    index = i;
    find("#probe-position").textContent = "요청 " + String(index+1).padStart(2,"0") + " / " + rows.length;
    const trace = traces[samples[i].name];
    meters.forEach((meter,k) => {
      const tokens = trace[k ? "sol" : "astra"].tokens;
      meter.style.setProperty("--needle", (-60 + 120 * tokens/maximum)+"deg");
      meter.querySelector("span").textContent = tokens.toLocaleString("ko-KR");
    });
  }
  const center = () => innerHeight * (innerWidth <= 760 ? .61 : .50);
  function move(step) {
    const row = rows[(index + rows.length + step) % rows.length];
    window.scrollBy({top:row.getBoundingClientRect().top - center() + row.offsetHeight/2,
      behavior:reduceMotion.matches ? "instant" : "smooth"});
  }
  find("#prev-probe").onclick = () => move(-1);
  find("#next-probe").onclick = () => move(1);
  render(0);
  paperTrail.follow(panel,rows,render,center);
  for (const [key,title] of Object.entries(domains)) {
    const group = document.createElement("div");
    const command = node("code","python3 scripts/install-specialists.py --apply --group " + key);
    command.id = "install-"+key;
    const copy = node("button","복사");
    copy.dataset.copyTarget = command.id;
    copy.setAttribute("aria-label",title+" 스킬 설치 명령 복사");
    group.append(node("h3",title));
    for (const item of catalog.filter(s => s.group === key)) {
      const a = node("a",item.name+" ↗");
      a.href = item.source;
      a.append(node("span",item.description));
      group.append(a);
    }
    group.append(command,copy);
    find(".source-list").append(group);
  }
})();
