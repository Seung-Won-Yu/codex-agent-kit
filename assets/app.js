const root = document.documentElement;
const skillCloud = document.querySelector("#skillCloud");
const skillSearch = document.querySelector("#skillSearch");
const skillMeta = document.querySelector("#skillMeta");
const skillToggle = document.querySelector("#skillToggle");
const themeToggle = document.querySelector("#themeToggle");
const readingProgress = document.querySelector("#readingProgress");
const searchDialog = document.querySelector("#siteSearchDialog");
const searchTrigger = document.querySelector("#siteSearchTrigger");
const searchClose = document.querySelector("#siteSearchClose");
const siteSearchInput = document.querySelector("#siteSearchInput");
const siteSearchHint = document.querySelector("#siteSearchHint");
const siteSearchResults = document.querySelector("#siteSearchResults");
const themeColor = document.querySelector("#themeColor");
const productStage = document.querySelector(".product-stage");
const demoButtons = Array.from(document.querySelectorAll("[data-demo]"));
const demoPrompt = document.querySelector("#demoPrompt");
const demoPermission = document.querySelector("#demoPermission");
const demoTitle = document.querySelector("#demoTitle");
const demoSummary = document.querySelector("#demoSummary");
const demoIntake = document.querySelector("#demoIntake");
const demoCheck = document.querySelector("#demoCheck");
const demoSlots = Array.from(document.querySelectorAll("[data-slot]"));
const demoRun = document.querySelector("#demoRun");
const demoStatus = document.querySelector("#demoStatus");
const demoPhases = Array.from(document.querySelectorAll("[data-stage-phase]"));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const skillCatalog = Array.isArray(window.CODEX_SKILL_CATALOG) ? window.CODEX_SKILL_CATALOG : [];
const previewLimit = 6;
let isSkillCatalogExpanded = false;

function toSlug(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9가-힣]+/g, "-")
    .replace(/^-|-$/g, "");
}

if (skillCloud) {
  skillCatalog.forEach((skill) => {
    const card = document.createElement("article");
    card.className = "skill-card";
    card.id = `skill-${toSlug(skill.name)}`;
    card.dataset.skillName = skill.name;
    card.dataset.manual = String(Boolean(skill.explicit));
    card.dataset.scope = skill.scope.endsWith(" pack") ? "pack" : skill.scope;

    const header = document.createElement("div");
    header.className = "skill-card-head";

    const name = document.createElement("h3");
    const ticketButton = document.createElement("button");
    ticketButton.type = "button";
    ticketButton.className = "skill-print";
    ticketButton.textContent = skill.name;
    ticketButton.setAttribute("aria-label", skill.name + " 스킬 티켓 보기");
    ticketButton.setAttribute("aria-haspopup", "dialog");
    name.append(ticketButton);

    const scope = document.createElement("span");
    scope.className = "skill-scope";
    scope.textContent = skill.explicit ? "명시 호출" : ({ extra:"확장", global:"기본", optional:"선택" }[skill.scope] || skill.scope);

    const category = document.createElement("span");
    category.className = "skill-category";
    category.textContent = skill.category;

    const description = document.createElement("p");
    description.textContent = skill.description;

    header.append(name, scope);
    card.append(header, category, description);
    skillCloud.append(card);
  });
}

const skillCards = Array.from(document.querySelectorAll("#skillCloud .skill-card"));

const scopes = document.querySelectorAll("button[data-scope]");
let activeScope = "all";
function setScope(scope) {
  activeScope = scope;
  scopes.forEach((item) => item.setAttribute("aria-pressed", String(item.dataset.scope === scope)));
  updateSkillFilter();
}
scopes.forEach((item) => item.addEventListener("click", () => setScope(item.dataset.scope)));

function updateSkillFilter() {
  const query = skillSearch ? skillSearch.value.trim().toLowerCase().replace(/^[$]/, "") : "";
  const filtering = Boolean(query) || activeScope !== "all";
  const matchingCards = skillCards.filter((card) =>
    (activeScope === "all" || card.dataset.scope === activeScope || (activeScope === "manual" && card.dataset.manual === "true")) &&
    (!query || card.textContent.toLowerCase().includes(query))
  );
  const shownCards = filtering || isSkillCatalogExpanded ? matchingCards : matchingCards.slice(0, previewLimit);

  skillCards.forEach((card) => {
    card.classList.toggle("is-hidden", !shownCards.includes(card));
  });

  skillCloud?.classList.toggle("one-result", shownCards.length === 1);
  if (skillMeta) {
    skillMeta.textContent =
      !filtering && !isSkillCatalogExpanded
        ? `${skillCards.length}개 중 ${shownCards.length}개 미리보기`
        : matchingCards.length ? `${skillCards.length}개 중 ${matchingCards.length}개 표시`
        : "해당하는 스킬이 없습니다. 검색어나 설치 범위를 바꿔 보세요.";
  }

  if (skillToggle) {
    skillToggle.hidden = filtering;
    skillToggle.setAttribute("aria-expanded", String(isSkillCatalogExpanded));
    skillToggle.innerHTML = isSkillCatalogExpanded
      ? '간략히 보기 <span aria-hidden="true">−</span>'
      : `전체 ${skillCards.length}개 보기 <span aria-hidden="true">＋</span>`;
  }
}

updateSkillFilter();
if (skillSearch) {
  skillSearch.addEventListener("input", updateSkillFilter);
}
if (skillToggle) {
  skillToggle.addEventListener("click", () => {
    isSkillCatalogExpanded = !isSkillCatalogExpanded;
    updateSkillFilter();
    if (!isSkillCatalogExpanded) {
      skillSearch.focus({preventScroll:true});
      document.querySelector("#skills").scrollIntoView({behavior:"instant"});
    }
  });
}

function updateThemeControl() {
  if (!themeToggle) return;
  const isDark = root.dataset.theme === "dark";
  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute("aria-label", isDark ? "라이트 모드로 전환" : "다크 모드로 전환");
  if (themeColor) themeColor.setAttribute("content", isDark ? "#111116" : "#f6f6fa");
}

updateThemeControl();
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("cak-theme", next); } catch { /* Session only. */ }
    updateThemeControl();
  });
}

const demoScenarios = {
  direct: {
    prompt: "“README의 설치하새요를 설치하세요로 바꿔줘”",
    permission: "workspace-write",
    intake: "보정 생략 · 명확한 요청",
    title: ["지정한 오타만 수정"],
    summary: "대상과 변경이 명확하므로 보정 스킬을 읽지 않습니다. 요청한 오타만 수정하고 나머지 내용은 유지합니다.",
    check: "완료 기준: 지정한 오타만 수정되고 나머지 내용은 동일함",
    slots: { primary: ["직접 실행", false], adapter: ["필요 없음", false], verifier: ["필요 없음", false], safety: ["필요 없음", false] },
  },
  build: {
    prompt: "“이 메모로 신입이 혼자 실습할 수 있게 안내문을 만들어줘”",
    permission: "workspace-write",
    intake: "보정 사용 · intent-refiner",
    title: ["혼자 따라 할 수 있는 안내서 작성"],
    summary: "대상과 사용 목적을 기준으로 준비·실습 순서·성공 확인을 보완하고, 확인된 명령은 보존합니다.",
    check: "완료 기준: 초보자가 안내문만 보고 실습을 끝내고 성공 여부를 알 수 있음",
    slots: { primary: ["technical-writer", true], adapter: ["필요 없음", false], verifier: ["필요 없음", false], safety: ["필요 없음", false] },
  },
  inspect: {
    prompt: "“이 오류 로그에서 원인 후보만 찾아줘. 수정하지 마”",
    permission: "read-only",
    intake: "보정 생략 · 진단 범위 명확",
    title: ["수정 없이 원인 진단"],
    summary: "재현 환경이 없어도 코드와 로그로 원인을 좁힙니다. 확인된 사실과 가설을 구분하고, 승인하지 않은 수정은 하지 않습니다.",
    check: "완료 기준: 근거가 있는 원인 후보와 이를 구분할 다음 확인을 제시함",
    slots: { primary: ["diagnose", true], adapter: ["필요 없음", false], verifier: ["필요 없음", false], safety: ["필요 없음", false] },
  },
  secure: {
    prompt: "“결제 webhook 중복 처리 원인을 찾아 고치고 검증해줘”",
    permission: "workspace-write · sensitive",
    intake: "보정 생략 · 목표와 범위 명확",
    title: ["오류 수정과 독립 검토"],
    summary: "진단 스킬이 구현을 맡고 보안 스킬이 결제 경계를 검토합니다. 중요한 변경은 독립 리뷰와 관련 회귀 검증까지 수행합니다.",
    check: "완료 기준: 중복 요청에도 주문이 중복 생성되지 않고 권한 검증이 유지됨",
    slots: { primary: ["diagnose", true], adapter: ["필요 없음", false], verifier: ["code-review-and-quality", true], safety: ["security-and-hardening", true] },
  },
};

const demoPhaseLabels = {
  interpret: "의도를 정리했습니다.",
  permission: "허용된 작업 범위를 확인했습니다.",
  route: "필요한 책임과 스킬을 선택했습니다.",
  verify: "결과 검증을 완료했습니다.",
};

let demoPhaseTimers = [];

function clearDemoTimeline() {
  demoPhaseTimers.forEach((timer) => window.clearTimeout(timer));
  demoPhaseTimers = [];
}

function runDemoTimeline() {
  if (!productStage || !demoPhases.length) return;
  clearDemoTimeline();
  productStage.classList.add("is-running");

  demoPhases.forEach((phase) => {
    phase.classList.remove("is-active", "is-complete");
  });

  if (reduceMotion.matches) {
    demoPhases.forEach((phase) => phase.classList.add("is-complete"));
    productStage.classList.remove("is-running");

    if (demoStatus) demoStatus.textContent = "요청 처리와 검증이 완료되었습니다.";
    return;
  }

  demoPhases.forEach((phase, index) => {
    demoPhaseTimers.push(
      window.setTimeout(() => {
        demoPhases.forEach((item, itemIndex) => {
          item.classList.toggle("is-complete", itemIndex < index);
          item.classList.toggle("is-active", itemIndex === index);
        });
        const phaseName = phase.dataset.stagePhase;
        if (demoStatus) demoStatus.textContent = demoPhaseLabels[phaseName];
      }, index * 430),
    );
  });

  demoPhaseTimers.push(
    window.setTimeout(() => {
      demoPhases.forEach((phase) => {
        phase.classList.remove("is-active");
        phase.classList.add("is-complete");
      });
      productStage.classList.remove("is-running");

      if (demoStatus) demoStatus.textContent = "요청 처리와 검증이 완료되었습니다.";
    }, demoPhases.length * 430 + 180),
  );
}

function setDemoTitle(lines) {
  if (!demoTitle) return;
  demoTitle.replaceChildren();
  lines.forEach((line, index) => {
    if (index) demoTitle.append(document.createElement("br"));
    demoTitle.append(document.createTextNode(line));
  });
}

function activateDemo(key) {
  const scenario = demoScenarios[key];
  if (!scenario || !productStage) return;
  demoButtons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.demo === key));
  });

  if (demoPrompt) demoPrompt.textContent = scenario.prompt;
  if (demoPermission) demoPermission.textContent = scenario.permission;
  setDemoTitle(scenario.title);
  if (demoSummary) demoSummary.textContent = scenario.summary;
  if (demoIntake) demoIntake.textContent = scenario.intake;
  if (demoCheck) demoCheck.textContent = scenario.check;
  demoSlots.forEach((slot) => {
    const [value, isActive] = scenario.slots[slot.dataset.slot];
    const valueNode = slot.querySelector("em");
    if (valueNode) valueNode.textContent = value;
    slot.classList.toggle("is-active", isActive);
  });
  playPrint(productStage.querySelector(".stage-body"));
  runDemoTimeline();
}

demoButtons.forEach((button) => {
  button.addEventListener("click", () => activateDemo(button.dataset.demo));
});

demoRun?.addEventListener("click", runDemoTimeline);
reduceMotion.addEventListener("change", () => {
  if (reduceMotion.matches && productStage?.classList.contains("is-running")) runDemoTimeline();
});

if (productStage && "IntersectionObserver" in window) {
  const demoObserver = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      runDemoTimeline();
      demoObserver.disconnect();
    },
    { threshold: 0.34 },
  );
  demoObserver.observe(productStage);
} else if (productStage) {
  playPrint(productStage.querySelector(".stage-body"));
  runDemoTimeline();
}

const sectionSearchItems = Array.from(document.querySelectorAll("section[id]")).map((section) => {
  const heading = section.querySelector("h2");
  const summary = section.querySelector(".section-note");
  return {
    type: "섹션",
    title: heading ? heading.textContent.trim() : section.id,
    description: summary ? summary.textContent.trim() : "페이지 주요 구성",
    target: `#${section.id}`,
  };
});

const agentSearchItems = Array.from(document.querySelectorAll(".layer-item")).map((item, pilot) => ({
  pilot,
  type: "에이전트",
  title: item.querySelector("h3")?.textContent.trim() || "Agent",
  description: item.querySelector("dd")?.textContent.trim() || "전문 에이전트 역할",
  target: "#agents",
}));

document.querySelectorAll(".catalog-grid > section").forEach(item => {
  item.id = "plugin-" + toSlug(item.querySelector("h3").textContent);
});
const pluginSearchItems = Array.from(document.querySelectorAll(".catalog-grid > section")).map((item) => ({
  type: "플러그인",
  title: item.querySelector("h3")?.textContent.trim() || "Plugin",
  description: item.querySelector("p")?.textContent.trim() || "연결된 도구",
  target: "#plugin-" + toSlug(item.querySelector("h3").textContent),
}));

const skillSearchItems = skillCatalog.map((skill) => ({
  type: "스킬",
  title: skill.name,
  description: `${skill.category} · ${skill.description}`,
  target: `#skill-${toSlug(skill.name)}`,
  skill: skill.name,
}));

const siteSearchItems = [
  ...sectionSearchItems,
  ...agentSearchItems,
  ...pluginSearchItems,
  ...skillSearchItems,
];

function renderSiteSearchResults() {
  if (!siteSearchResults) return;
  const query = siteSearchInput ? siteSearchInput.value.trim().toLowerCase().replace(/^[$]/, "") : "";
  const matches = siteSearchItems
    .filter((item) => !query || `${item.type} ${item.title} ${item.description}`.toLowerCase().includes(query))
    .sort((a, b) => Number(b.title.toLowerCase() === query) - Number(a.title.toLowerCase() === query));

  siteSearchResults.replaceChildren();
  siteSearchResults.scrollTop = 0;

  if (siteSearchHint) {
    siteSearchHint.textContent = query
      ? `${matches.length}개 결과 · ↑↓ 이동 · Enter 열기`
      : `섹션 · 에이전트 · 스킬 · 플러그인 검색　 ↑↓ 이동 · Enter 열기`;
  }

  if (!matches.length) {
    const empty = document.createElement("p");
    empty.className = "search-empty";
    empty.textContent = "일치하는 항목이 없습니다.";
    siteSearchResults.append(empty);
    return;
  }

  (query ? matches : matches.slice(0, 9)).forEach((item) => {
    const button = document.createElement("button");
    button.className = "search-result";
    button.type = "button";

    const type = document.createElement("span");
    type.className = "search-result-type";
    type.textContent = item.type;

    const copy = document.createElement("span");
    copy.className = "search-result-copy";

    const title = document.createElement("strong");
    title.textContent = item.title;

    const description = document.createElement("span");
    description.textContent = item.description;

    const arrow = document.createElement("span");
    arrow.className = "search-result-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";

    copy.append(title, description);
    button.append(type, copy, arrow);
    button.addEventListener("click", () => {
      if (item.skill && skillSearch) {
        isSkillCatalogExpanded = true;
        skillSearch.value = item.skill;
        setScope("all");
      }

      if (item.target.startsWith("#plugin-")) document.querySelector("#plugin-list").open = true;
      searchDialog?.close();
      const target = document.querySelector(item.target);
      if (target) {
        if (item.pilot != null) document.querySelectorAll("[data-pilot]")[item.pilot].click();
        const section = target.closest("section[id]:not(.catalog-grid section)");
        if (section) rememberPage("#" + section.id);
        visit(target);
      }
    });
    siteSearchResults.append(button);
  });
}

function openSiteSearch() {
  if (!searchDialog) return;
  renderSiteSearchResults();
  searchDialog.showModal();
  siteSearchInput?.focus();
}

searchTrigger?.addEventListener("click", openSiteSearch);
searchClose?.addEventListener("click", () => searchDialog?.close());
siteSearchInput?.addEventListener("input", renderSiteSearchResults);
searchDialog?.addEventListener("keydown", event => {
  if (event.isComposing || event.keyCode === 229) return;
  const results = Array.from(siteSearchResults.querySelectorAll("button"));
  if (event.target === siteSearchInput && event.key === "Enter") {
    event.preventDefault();
    results[0]?.click();
    return;
  }
  if (!["ArrowUp", "ArrowDown"].includes(event.key) || !results.length) return;
  const choices = [siteSearchInput, ...results];
  const current = choices.indexOf(event.target);
  if (current < 0) return;
  event.preventDefault();
  const step = event.key === "ArrowUp" ? -1 : 1;
  choices[(current + step + choices.length) % choices.length].focus();
});
searchDialog?.addEventListener("click", (event) => {
  if (event.target === searchDialog) searchDialog.close();
});
searchDialog?.addEventListener("close", () => {
  if (!searchDialog.open && siteSearchInput) siteSearchInput.value = "";
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && searchDialog?.open) {
    event.preventDefault();
    searchDialog.close();
    return;
  }

  if (document.getElementById("skill-draw")?.open) return;
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    if (searchDialog?.open) {
      searchDialog.close();
    } else {
      openSiteSearch();
    }
  }
});

const navLinks = Array.from(document.querySelectorAll('.topnav a[href^="#"]'));
const navTargets = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean).sort((a,b) => a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);

const menu = document.querySelector("#nav-toggle");
const nav = document.querySelector(".topnav");
const narrow = matchMedia("(max-width: 1080px)");
function toggleMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("expanded", open);
}
menu.onclick = () => toggleMenu(!nav.classList.contains("expanded"));
narrow.addEventListener("change", () => toggleMenu(false));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && nav.classList.contains("expanded")) {
    toggleMenu(false);
    menu.focus();
  }
});
for (const type of ["pointerdown", "focusin"]) {
  document.addEventListener(type, event => {
    if (nav.classList.contains("expanded") && !menu.contains(event.target) && !nav.contains(event.target)) toggleMenu(false);
  });
}
nav.addEventListener("click", event => {
  if (event.target.closest("a") && nav.classList.contains("expanded")) {
    toggleMenu(false);
    menu.focus({preventScroll: true});
  }
});
function rememberPage(hash, caseId) {
  const url = new URL(location.href);
  if (caseId) url.searchParams.set("case", caseId);
  else url.searchParams.delete("case");
  url.hash = hash;
  if (url.href !== location.href) history.pushState(null, "", url);
}
function visit(target, instant = false) {
  if (target.id === "samples") target.open = true;
  if (target.id === "routing") {
    const id = new URLSearchParams(location.search).get("case");
    if (id) target.dispatchEvent(new CustomEvent("route-request", {detail:id}));
  }
  target.tabIndex = -1;
  target.focus({preventScroll:true});
  target.scrollIntoView({behavior:instant || reduceMotion.matches ? "instant" : "smooth", block:"start"});
  updateReadingProgress();
}
function fromLocation() {
  const target = document.getElementById(location.hash.slice(1)) || document.getElementById("top");
  if (location.hash || window.scrollY) visit(target,true);
}
function trackSection() {
  const onCover = window.scrollY < 12;
  document.body.classList.toggle("at-cover",onCover);
  const current = !onCover && navTargets.filter(section => section.getClientRects().length &&
    section.getBoundingClientRect().top <= Math.max(120,window.innerHeight*.34)).at(-1);
  for (const link of navLinks) {
    if (current && link.hash === "#" + current.id) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

function updateReadingProgress() {
  trackSection();
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
  readingProgress.style.transform = "scaleX("+ratio+")";
}
window.addEventListener("DOMContentLoaded",fromLocation);
window.addEventListener("popstate",fromLocation);
window.addEventListener("scroll",updateReadingProgress,{passive:true});
window.addEventListener("resize",updateReadingProgress);
new ResizeObserver(updateReadingProgress).observe(document.body);
document.querySelectorAll('a[href^="#"], #mission-route, .case-ref').forEach(anchor => {
  anchor.addEventListener("click", event => {
    if (anchor.origin !== location.origin || anchor.pathname !== location.pathname) return;
    const target = document.getElementById(anchor.hash.slice(1));
    if (!target || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    rememberPage(anchor.hash, new URLSearchParams(anchor.search).get("case"));
    visit(target);
  });
});

document.querySelectorAll("[data-copy-target]").forEach((button) => {
  let resetLabel;
  button.addEventListener("click", async () => {
    const target = document.getElementById(button.dataset.copyTarget);
    if (!target) return;

    try {
      await navigator.clipboard.writeText(target.textContent.trim());
      button.textContent = "복사됨";
      button.classList.add("is-copied");
    } catch {
      button.textContent = "복사 실패";
    }

    clearTimeout(resetLabel);
    resetLabel = window.setTimeout(() => {
      button.textContent = "복사";
      button.classList.remove("is-copied");
    }, 1600);
  });
});


// Only the new print moves. Cancelling an interrupted feed never postpones the next action.
function playPrint(sheet) {
  sheet.getAnimations().forEach(animation => animation.cancel());
  if (!reduceMotion.matches) sheet.animate([
    {transform:"translateY(-12px)",clipPath:"inset(0 0 24%)"},
    {transform:"translateY(0)",clipPath:"inset(0 0 0)"}
  ], {duration:270,easing:"cubic-bezier(.2,.75,.25,1)"});
}

const disk = document.querySelector("#swap-disk");
const installModes = document.querySelectorAll("[data-install-mode]");
const installCode = document.querySelector("#installCommand");
const fullCommand = installCode.textContent;
const checkCode = document.querySelector("#verifyCommand");
const fullCheck = checkCode.textContent;
installModes.forEach(button => button.addEventListener("click", () => {
  const full = button.dataset.installMode === "full";
  disk.classList.toggle("basic", !full);
  disk.setAttribute("aria-label", full ? "기본 설치 디스크로 교체" : "전체 복원 디스크로 교체");
  installModes.forEach(item => item.setAttribute("aria-pressed", String(item === button)));
  installCode.textContent = full ? fullCommand : fullCommand.replace("python3.11 -B scripts/restore.py", "./scripts/install.sh");
  checkCode.textContent = full ? fullCheck : 'python3 -B "$HOME/.codex/scripts/validate-skills.py" --static';
  document.querySelector("#installDetail").textContent = full
    ? "전역 111개와 프로젝트 팩 11개, 에이전트 3종, CLI 4종, 플러그인 11종을 설정합니다."
    : "전역 34개와 프로젝트 팩 11개, 에이전트 3종을 설치합니다. 기존 config.toml은 유지합니다.";
  document.querySelector("#installRequirements").textContent = full
    ? "macOS · Codex 앱 초기화 및 CLI · Git · gh 로그인 · Python 3.11과 pip · Node 22.18+와 npm"
    : "macOS · Codex · Git · Python 3 · 검증 시 PyYAML";
  document.querySelectorAll("[data-copy-target]").forEach(item => {
    item.textContent = "복사";
    item.classList.remove("is-copied");
  });
}));
disk.onclick = () => Array.from(installModes).find(button => button.getAttribute("aria-pressed") === "false").click();

// Sections remain fully usable if scroll animation or IntersectionObserver is unavailable.
if ("IntersectionObserver" in window) {
  const arrivals = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      arrivals.unobserve(entry.target);
      entry.target.classList.remove("pending");
      entry.target.classList.add("arrived");
    }
  }, {threshold:.15});
  document.querySelector(".meters").classList.add("pending");
  for (const item of document.querySelectorAll(".verdict-mark,.pass-stack,.meters,.draw-skill,#swap-disk,.benchmark h2 em")) arrivals.observe(item);
}
