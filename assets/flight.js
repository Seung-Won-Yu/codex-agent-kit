// Agent details and search results share one selection.
(() => {
  const get = s => document.querySelector(s);
  const tabs = [...document.querySelectorAll("[data-pilot]")];
  const members = [...document.querySelectorAll(".layer-item")];
  const roles = ["Explore", "Review", "Verify"];
  const missions = [["병렬 조사 사례","R11"],["결제 오류 사례","R26"],["브라우저 검증 사례","R25"]];
  const requests = [
    "결제 기능을 바꾸기 전에 explorer-fast로 주문 API와 프런트엔드의 호출 경로를 각각 추적해줘. 파일은 수정하지 말고 연결 지점만 알려줘.",
    "이 변경을 reviewer-deep으로 검토해줘. 중복 결제나 권한 누락이 생길 수 있는 경로를 재현 조건과 함께 우선순위순으로 정리해줘.",
    "방금 수정한 가입 화면을 verifier로 확인해줘. 작은 화면과 키보드만 쓰는 경우를 테스트하고 실패한 단계와 재현 방법을 알려줘."
  ];
  const mission = get("#mission-route");
  const file = get(".team-art svg");
  const poster = get(".team-art");
  // A scanning field, two superimposed grids and a stack of checkmarks.
  function drawLines(index) {
    const lines = document.createDocumentFragment();
    for (let i=0; i<26; i++) {
      const path=document.createElementNS("http://www.w3.org/2000/svg","path");
      const offset=i*4;
      const d=[
        "M0 -143 A57 143 0 1 0 .1 -143Z",
        "M-115 -115H115V115H-115Z",
        "M-136 "+(offset-58)+"l81 79 178 -151"
      ][index];
      path.setAttribute("d",d);
      path.setAttribute("transform",[
        "rotate("+i*6.9+")",
        "rotate("+i*3.5+") scale("+(1-i*.028)+")",
        "translate(0 "+(i*1.8)+")"
      ][index]);
      lines.append(path);
    }
    file.querySelector("g").replaceChildren(lines);
    get(".team-art b").textContent=roles[index];
    get(".team-art span").textContent="0"+(index+1)+" / 03";
  }
  poster.addEventListener("pointermove",e=>{
    if(reduceMotion.matches || e.pointerType!=="mouse")return;
    const rect=poster.getBoundingClientRect();
    file.querySelector("g").style.transform="rotate("+((e.clientX-rect.left)/rect.width-.5)*48+"deg)";
  });
  poster.addEventListener("pointerleave",()=>file.querySelector("g").style.transform="");
  let active = 0;
  function choose(index) {
    const previous = active;
    active = (index + tabs.length) % tabs.length;
    get(".team-stage").dataset.crew = active;
    tabs.forEach((control,i) => {
      control.setAttribute("aria-pressed",i === active);
      members[i].hidden = i !== active;
    });
    drawLines(active);
    get("#role-example").textContent = requests[active];
    const [label, id] = missions[active];
    const tag = document.createElement("span");
    tag.textContent = id+" ↗";
    mission.href = "?case=" + id + "#routing";
    mission.replaceChildren(label+" ",tag);
    file.getAnimations().forEach(anim => anim.cancel());
    if (previous !== active && !reduceMotion.matches) {
      file.animate([{transform:"translateX(6%)",opacity:.2},{transform:"none",opacity:1}],
        {duration:245,easing:"cubic-bezier(.16,.85,.26,1)"});
    }
  }
  choose(0);
  tabs.forEach((control,i) => {
    control.onclick = () => choose(i);
    control.onkeydown = e => {
      if (!["ArrowLeft","ArrowRight"].includes(e.key)) return;
      e.preventDefault();
      choose(i+(e.key==="ArrowLeft"?-1:1));
      tabs[active].focus({preventScroll:true});
    };
  });
})();
