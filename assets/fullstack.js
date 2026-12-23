// The profile traces are archived CLI reads. No inference takes place in the browser.
(() => {
  const panel = document.querySelector("#models");
  const buttons = [...panel.querySelectorAll("[data-domain]")];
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
  const order = row => buttons.findIndex(b => b.dataset.domain === row.group);
  const samples = catalog.filter(row => traces[row.name]).sort((a,b) =>
    (a.group ? order(a) : buttons.length) - (b.group ? order(b) : buttons.length));
  let index = 0;
  function render(sample) {
    index = samples.indexOf(sample);
    const key = sample.group;
    const rows = key ? catalog.filter(s => s.group === key) : samples.filter(s => !s.group);
    const button = buttons.find(b => b.dataset.domain === key);
    buttons.forEach(b => b.setAttribute("aria-pressed", String(b === button)));
    find("#probe-position").textContent = "요청 " + String(index+1).padStart(2,"0") + " / " + samples.length;
    const trace = traces[sample.name];
    find("#probe-prompt").textContent = trace.prompt;
    const results = ["astra", "sol"].map(profile => {
      const run = trace[profile];
      const el = document.createElement("div");
      el.append(node("b", profile === "astra" ? "Astra" : "Sol"),
        node("code", run.reads.join(" · ") || "읽기 미확인"),
        node("span", run.tokens.toLocaleString("ko-KR") + " 토큰"));
      return el;
    });
    find("#probe-result").replaceChildren(...results);
    find("#group-label").textContent = button
      ? button.textContent + " 스킬 " + rows.length + "개 · 원본 보기"
      : "기본·선택 스킬 · 요청 보기";
    find("#group-list").replaceChildren(...rows.map(s => {
      const a = document.createElement(button ? "a" : "button");
      if (button) a.href = s.source;
      else {
        a.type = "button";
        a.setAttribute("aria-pressed", String(s === sample));
        a.onclick = () => {
          render(s);
          find("#group-list .sampled").focus({preventScroll:true});
        };
      }
      a.append(node("b", s.name), node("span", s.description));
      if (s === sample) a.classList.add("sampled");
      return a;
    }));
    find(".duo-install").hidden = find(".duo-footer").hidden = !button;
    if (button) find("#group-command").textContent = "python3 scripts/install-specialists.py --apply --group " + key;
    meters.forEach((meter,i) => {
      const tokens = trace[i ? "sol" : "astra"].tokens;
      meter.style.setProperty("--needle", (-60 + 120 * tokens/maximum)+"deg");
      meter.querySelector("span").textContent = tokens.toLocaleString("ko-KR");
    });
    playPrint(find(".duo-test"));
  }
  buttons.forEach(b => b.onclick = () => render(samples.find(s => s.group === b.dataset.domain)));
  find("#prev-probe").onclick = () => render(samples[(index + samples.length - 1) % samples.length]);
  find("#next-probe").onclick = () => render(samples[(index + 1) % samples.length]);
  render(samples.find(s => s.group === find("[data-domain][aria-pressed=true]").dataset.domain));
})();
