// Agent details and search results share one selection.
(() => {
  const get = s => document.querySelector(s);
  const members = [...document.querySelectorAll(".layer-item")];
  const roles = ["Explore", "Review", "Verify"];
  const missions = [["병렬 조사 사례","R11"],["결제 오류 사례","R26"],["브라우저 검증 사례","R25"]];
  const requests = [
    "결제 기능을 바꾸기 전에 explorer-fast로 주문 API와 프런트엔드의 호출 경로를 각각 추적해줘. 파일은 수정하지 말고 연결 지점만 알려줘.",
    "이 변경을 reviewer-deep으로 검토해줘. 중복 결제나 권한 누락이 생길 수 있는 경로를 재현 조건과 함께 우선순위순으로 정리해줘.",
    "방금 수정한 가입 화면을 verifier로 확인해줘. 작은 화면과 키보드만 쓰는 경우를 테스트하고 실패한 단계와 재현 방법을 알려줘."
  ];
  members.forEach((member,i) => {
    const example = get("#role-template").content.cloneNode(true);
    const prompt = example.querySelector("p");
    prompt.id = "role-example-" + i;
    prompt.textContent = requests[i];
    example.querySelector("button").dataset.copyTarget = prompt.id;
    const [label,id] = missions[i];
    const link = example.querySelector("a");
    link.removeAttribute("id");
    link.href = "?case=" + id + "#routing";
    link.firstChild.textContent = label+" ";
    link.querySelector("span").textContent = id+" ↗";
    link.onclick = event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      rememberPage("#routing",id);
      visit(get("#routing"));
    };
    member.append(example);
  });
  const deck = get(".pass-action");
  const cards = [...document.querySelectorAll(".pass-stack .crew-pass")];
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
    if (e.type==="pointerup" && Math.abs(dx)>34) jump(active+(dx<0 ? 1:-1));
  }
  deck.onpointerup=deck.onpointercancel=deck.onlostpointercapture=end;
  deck.onclick = e => { if (!dragged || !e.detail) jump(active+1); dragged=false; };
  deck.onkeydown = e => {
    if (!["ArrowLeft","ArrowRight"].includes(e.key)) return;
    e.preventDefault();
    jump(active+(e.key==="ArrowRight" ? 1 : -1));
  };
  let active = 0, incoming, outgoing;
  function jump(index) {
    const member = members[(index+members.length)%members.length];
    member.scrollIntoView({block:"center",behavior:reduceMotion.matches ? "instant" : "smooth"});
  }
  function choose(index) {
    const previous = active;
    active = index;
    get(".team-stage").dataset.crew = active;
    cards.forEach((card,i) => {card.dataset.place = (i-active+cards.length)%cards.length;});
    deck.setAttribute("aria-label",roles[active]+" · 다음 에이전트 작업증 보기");
    if (previous !== active && !reduceMotion.matches) {
      incoming?.cancel();
      outgoing?.cancel();
      const dir = active===(previous+1)%cards.length ? -1:1;
      incoming = cards[active].animate([
        {transform:"translateX("+(-dir*18)+"%) rotate("+(-dir*11)+"deg)",opacity:.6},
        {transform:"none",opacity:1}
      ],{duration:340,easing:"cubic-bezier(.2,.8,.2,1)"});
      outgoing = cards[previous].animate([{transform:"none"},{transform:"translateX("+(dir*48)+"%) rotate("+(dir*17)+"deg)",offset:.48},{}],{duration:390,easing:"ease-in-out"});
    }
  }
  choose(0);
  paperTrail.follow(get(".team-stage"),members,choose,() => innerHeight*.52);
})();
