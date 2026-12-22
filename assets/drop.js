// A shuffled catalog, with a jump to measured evidence only when the skill was a primary.
(() => {
  const $ = selector => document.querySelector(selector);
  const gallery = $(".key-visual");
  const launch = $(".draw-skill");
  const dialog = $("#skill-draw");
  const more = $("#draw-more");
  const catalog = window.CODEX_SKILL_CATALOG;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const palette = ["var(--lime)", "#88dbff", "#ffaece", "#bab0ff", "#ffcb70"];
  const deck = [];
  let last, turn, card;

  function draw() {
    if (!deck.length) {
      catalog.forEach((skill, i) => deck.push(i));
      for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
      }
      if (deck.at(-1) === last) deck.reverse();
    }
    last = deck.pop();
    card = catalog[last];
    const example = window.KIT_RESULTS?.routes.find(route => route.primary === card.name);
    $("#draw-number").textContent = String(last + 1).padStart(2, "0") + " / " + catalog.length;
    $("#draw-category").textContent = card.category + " · " + card.scope;
    $("#draw-name").textContent = card.name;
    $("#draw-body").textContent = card.description;
    more.href = example ? "?case=" + example.id + "#routing" : "#skills";
    more.textContent = example ? "실측 사례 보기" : "목록에서 보기";
    dialog.style.setProperty("--foil", palette[last % palette.length]);
    turn?.cancel();
    if (dialog.open && !motion.matches) {
      turn = $(".collectible").animate([
        {transform:"perspective(850px) rotateY(-30deg) scale(.94)",opacity:.45},
        {transform:"perspective(850px) rotateY(0) scale(1)",opacity:1}
      ], {duration:260,easing:"cubic-bezier(.2,.8,.3,1)"});
    }
  }
  launch.onclick = () => { draw(); dialog.showModal(); };
  $("#draw-next").onclick = draw;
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

  // Only the orbital ink and the mascot respond to the pointer. The hit target stays put.
  gallery.onpointermove = event => {
    if (event.pointerType !== "mouse" || motion.matches) return;
    const rect = gallery.getBoundingClientRect();
    gallery.style.setProperty("--mx", ((event.clientX-rect.left)/rect.width-.5)*24 + "px");
    gallery.style.setProperty("--my", ((event.clientY-rect.top)/rect.height-.5)*18 + "px");
  };
  gallery.onpointerleave = () => {
    gallery.style.removeProperty("--mx");
    gallery.style.removeProperty("--my");
  };
})();
