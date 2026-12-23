// A shuffled catalog, with a jump to measured evidence only when the skill was a primary.
(() => {
  const $ = selector => document.querySelector(selector);

  const launch = $(".draw-skill");
  const dialog = $("#skill-draw");
  const more = $("#draw-more");
  const catalog = window.CODEX_SKILL_CATALOG;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const palette = ["var(--lime)", "#88dbff", "#ffaece", "#bab0ff", "#ffcb70"];
  const deck = [];
  let last, turn, card;

  function pick() {
    if (!deck.length) {
      catalog.forEach((skill, i) => deck.push(i));
      for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
      }
      if (deck.at(-1) === last) deck.reverse();
    }
    return deck.pop();
  }

  function draw(index = pick()) {
    last = index;
    card = catalog[last];

    const example = window.KIT_RESULTS?.routes.find(route => route.primary === card.name);
    $("#draw-number").textContent = String(last + 1).padStart(2, "0") + " / " + catalog.length;
    $("#draw-category").textContent = card.category + " · " + skillCards[last].querySelector(".skill-scope").textContent;
    $("#draw-call").textContent = "$" + card.name;
    $("#draw-name").textContent = card.name;
    $("#draw-body").textContent = card.description;
    const probe = window.KIT_RESULTS?.probes[card.name];
    $(".draw-example b").textContent = example ? example.id+" · 실제 분류 요청" : probe ? "Astra × Sol · 실제 과제" : "이름으로 직접 호출";
    $(".draw-example p").textContent = example?.prompt || probe?.prompt || "아래 호출어 뒤에 할 일을 적어 주세요.";
    more.href = example ? "?case=" + example.id + "#routing" : "#skills";
    more.textContent = example ? "실측 사례 보기" : "목록에서 보기";
    dialog.style.setProperty("--foil", palette[last % palette.length]);
    turn?.cancel();
    if (dialog.open && !motion.matches) {
      turn = $(".collectible").animate([
        {transform:"translateY(-24px) rotate(-3deg)",opacity:.45},
        {transform:"none",opacity:1}
      ], {duration:260,easing:"cubic-bezier(.2,.8,.3,1)"});
    }
  }
  launch.onclick = () => { draw(); dialog.showModal(); };
  skillCards.forEach((row, index) => {
    row.querySelector(".skill-print").onclick = () => { draw(index); dialog.showModal(); };
  });
  $("#draw-next").onclick = () => draw();
  $("#draw-close").onclick = () => dialog.close();
  dialog.onclick = event => {
    const box = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom)) dialog.close();
  };
  more.onclick = () => {
    dialog.close();
    if (more.hash === "#skills") {
      $("#skillSearch").value = card.name;
      $("button[data-scope=all]").click();
    }
  };
})();
