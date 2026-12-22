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
  function render(button) {
    const key = button.dataset.domain;
    const rows = window.CODEX_SKILL_CATALOG.filter(s => s.group === key);
    const sample = rows.find(s => traces[s.name]);
    if (!sample) return;
    buttons.forEach(b => b.setAttribute("aria-pressed", String(b === button)));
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
    find("#group-label").textContent = button.textContent + " 스킬 " + rows.length + "개 · 원본 보기";
    find("#group-list").replaceChildren(...rows.map(s => {
      const a = document.createElement("a");
      a.href = s.source;
      a.append(node("b", s.name), node("span", s.description));
      if (s === sample) a.classList.add("sampled");
      return a;
    }));
    find("#group-command").textContent = "python3 scripts/install-specialists.py --apply --group " + key;
    const lines = find("#signal-lines g");
    const variation = buttons.indexOf(button);
    const paths = Array.from({length: 32}, (_, i) => {
      const f = i / 31, a = (f - .5) * 135;
      const y = 95 + 62 * Math.sin(f * 3.14 + variation * .94);
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", "M0 "+(95+a)+" C142 "+(y-a*2)+" 175 "+(190-y-a)+" 250 95 S383 "+(y+a*2)+" 500 "+(95-a));
      path.setAttribute("pathLength", "100");
      return path;
    });
    lines.replaceChildren(...paths);
  }
  buttons.forEach(b => b.addEventListener("click", () => render(b)));
  render(buttons.find(b => b.getAttribute("aria-pressed") === "true"));
})();
