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
  const deck = get(".pass-stack");
  const cards = [...deck.querySelectorAll(".crew-pass")];
  let swipe, dragged = false;
  deck.onpointerdown = e => {
    if (e.button !== 0 || !e.isPrimary) return;
    deck.setPointerCapture(e.pointerId);
    dragged=false;
    swipe = {x:e.clientX,id:e.pointerId};
  };
  deck.onpointermove = e => {
    if (swipe?.id!==e.pointerId) return;
    const dx = Math.max(-100, Math.min(100,e.clientX - swipe.x));
    if (Math.abs(dx)>7) dragged=true;
    if (!reduceMotion.matches && dragged) {
      cards[active].style.translate = dx+"px";
      cards[active].style.rotate = dx/9+"deg";
    }
  };
  function end(e) {
    if (swipe?.id!==e.pointerId) return;
    const dx = e.clientX - swipe.x;
    swipe=null;
    cards[active].style.translate="";
    cards[active].style.rotate="";
    if (e.type==="pointerup" && Math.abs(dx)>34) choose(active+(dx<0 ? 1:-1));
  }
  deck.onpointerup=deck.onpointercancel=deck.onlostpointercapture=end;
  deck.onclick = e => { if (!dragged || !e.detail) choose(active+1); dragged=false; };
  deck.onkeydown = e => {
    if (!["ArrowLeft","ArrowRight"].includes(e.key)) return;
    e.preventDefault();
    choose(active+(e.key==="ArrowRight" ? 1 : -1));
  };
  let active = 0;
  function choose(index) {
    const previous = active;
    active = (index + tabs.length) % tabs.length;
    get(".team-stage").dataset.crew = active;
    tabs.forEach((control,i) => {
      control.setAttribute("aria-pressed",i === active);
      members[i].hidden = i !== active;
    });
    cards.forEach((card,i) => {card.dataset.place = (i-active+cards.length)%cards.length;});
    deck.setAttribute("aria-label",roles[active]+" · 다음 에이전트 작업증 보기");
    get("#role-example").textContent = requests[active];
    const [label, id] = missions[active];
    const tag = document.createElement("span");
    tag.textContent = id+" ↗";
    mission.href = "?case=" + id + "#routing";
    mission.replaceChildren(label+" ",tag);
    if (previous !== active && !reduceMotion.matches) {
      cards.forEach(c=>c.getAnimations().forEach(a=>a.cancel()));
      const dir = active===(previous+1)%cards.length ? -1:1;
      cards[active].animate([
        {transform:"translateX("+(-dir*18)+"%) rotate("+(-dir*11)+"deg)",opacity:.6},
        {transform:"none",opacity:1}
      ],{duration:340,easing:"cubic-bezier(.2,.8,.2,1)"});
      cards[previous].animate([{transform:"none"},{transform:"translateX("+(dir*48)+"%) rotate("+(dir*17)+"deg)",offset:.48},{}],{duration:390,easing:"ease-in-out"});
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
