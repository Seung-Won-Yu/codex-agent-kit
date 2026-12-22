// The cover, role file and search results all share a single selected crew member.
(() => {
  const get = s => document.querySelector(s);
  const all = s => [...document.querySelectorAll(s)];
  const flight = get(".flight"), cast = get(".cast"), sky = get(".sky");
  const portraits = all("[data-pilot]"), members = all(".layer-item");
  const tabs = all(".team-picker button"), actors = all(".actor");
  const roles = [["Explorer","탐색 담당"],["Reviewer","리뷰 담당"],["Verifier","검증 담당"]];
  const missions = [["병렬 조사 사례","R11"],["결제 오류 사례","R26"],["브라우저 검증 사례","R25"]];
  const mission = get("#mission-route");
  const file = get(".team-art img");
  let active = 0, gesture, inView = false;
  const ease = "cubic-bezier(.16,.85,.26,1)";
  const move = (node, frames, duration) => {
    node.getAnimations().forEach(animation => animation.cancel());
    if (!reduceMotion.matches) node.animate(frames, {duration,easing:ease});
  };
  function choose(index, direction = index > active ? 1 : -1) {
    const previous = active;
    active = (index + actors.length) % actors.length;
    flight.dataset.crew = active;
    get(".team-stage").dataset.crew = active;
    actors.forEach((actor,i) => {
      actor.classList.toggle("current",i === active);
      for (const control of [tabs[i],portraits[i]]) control.setAttribute("aria-pressed",i === active);
      members[i].hidden = i !== active;
    });
    file.src = actors[active].src;
    get("#pilot-name").textContent = roles[active][0];
    get("#pilot-role").textContent = roles[active][1];
    const [label, id] = missions[active];
    const tag = document.createElement("span");
    tag.textContent = id+" ↗";
    mission.href = "?case=" + id + "#routing";
    mission.replaceChildren(label+" ",tag);
    get("#scene").textContent = "0"+(active+1);
    if (active === previous) return;
    if (inView) {
      actors.forEach(actor => actor.getAnimations().forEach(anim=>anim.cancel()));
      move(actors[previous],[{opacity:1},{opacity:0,transform:"translateX("+(-direction*18)+"%)"}],205);
      move(actors[active],[{opacity:0,transform:"translateX("+(direction*24)+"%)"},{opacity:1,transform:"none"}],465);
      move(get(".velocity"),[{opacity:0},{opacity:.68,offset:.3},{opacity:0}],350);
      move(get(".pilot-name"),[{opacity:.5,transform:"translateX("+(direction*18)+"px)"},{opacity:1,transform:"none"}],230);
    } else {
      move(file,[{transform:"translateX("+(direction*15)+"%)",opacity:0},{transform:"none",opacity:1}],330);
    }
  }
  choose(0);
  [portraits,tabs].forEach(group => group.forEach((control,i) => {
    control.onclick = () => choose(i);
    control.onkeydown = e => {
      if (!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(e.key)) return;
      e.preventDefault();
      const step = ["ArrowUp","ArrowLeft"].includes(e.key) ? -1 : 1;
      choose(i+step,step);
      group[active].focus({preventScroll:true});
    };
  }));
  all(".stepper button").forEach((btn,i) => {
    const step = i ? 1 : -1;
    btn.onclick = () => choose(active+step,step);
  });

  new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; },{threshold:.35}).observe(flight);
  document.addEventListener("keydown", e => {
    if (!inView || e.defaultPrevented || e.isComposing || e.altKey || e.ctrlKey || e.metaKey ||
        e.target.closest("input,textarea,select,dialog,[contenteditable]") || get("dialog[open],.topnav.expanded")) return;
    if (["1","2","3"].includes(e.key)) {
      choose(Number(e.key)-1);
      if (e.target.closest(".flight")) get(".launch").focus({preventScroll:true});
    } else if (!e.target.closest("button,a")) {
      if (e.key === "Enter") get(".launch").click();
      else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const step = e.key === "ArrowRight" ? 1 : -1;
        choose(active+step,step);
      }
    }
  });

  // Use native vertical scrolling. A horizontal release switches once, even on a flick.
  const layers = [sky,get(".air"),cast];
  const distance = [.24,.46,1];
  function pan(dx,dy,instant) {
    layers.forEach((layer,i) => {
      layer.style.transitionDuration = instant || reduceMotion.matches ? "0s" : "";
      if (layer !== sky) layer.style.transition = instant || reduceMotion.matches ? "none" : "transform 380ms " + ease;
      layer.style.transform = reduceMotion.matches ? "" : "translate3d("+dx*distance[i]+"px,"+dy*distance[i]+"px,0)";
    });
  }
  flight.onpointerdown = e => {
    if (!e.isPrimary || e.button !== 0 || e.target.closest("a,button")) return;
    flight.setPointerCapture(e.pointerId);
    gesture = {id:e.pointerId, x:e.clientX, y:e.clientY, time:e.timeStamp};
    flight.classList.add("dragging");
  };
  flight.onpointermove = e => {
    if (!e.isPrimary) return;
    if (gesture) {
      const x = e.clientX-gesture.x;
      pan(Math.sign(x)*Math.min(120,Math.abs(x)*.65),0,true);
    } else if (e.pointerType === "mouse" && !reduceMotion.matches) {
      const box = flight.getBoundingClientRect();
      pan((.5-e.clientX/box.width)*24,(.5-(e.clientY-box.top)/box.height)*13,false);
    }
  };
  flight.onpointerleave = () => { if (!gesture) pan(0,0,false); };
  flight.onpointerup = flight.onlostpointercapture = flight.onpointercancel = e => {
    if (!gesture || gesture.id !== e.pointerId) return;
    const dx = e.clientX-gesture.x, dy = e.clientY-gesture.y;
    const limit = e.timeStamp-gesture.time < 230 ? 32 : 58;
    gesture = null;
    flight.classList.remove("dragging");
    pan(0,0,false);
    if (e.type === "pointerup" && Math.abs(dx)>limit && Math.abs(dx)>Math.abs(dy)) {
      const step = dx>0 ? -1 : 1;
      choose(active+step,step);
    }
  };
  reduceMotion.addEventListener("change",()=>{
    pan(0,0,true);
    flight.getAnimations({subtree:true}).forEach(anim=>anim.cancel());
  });
})();
