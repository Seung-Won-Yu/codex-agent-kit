// Native scrolling is the clock. Never intercept the wheel, set scroll speed or snap the page.
const paperTrail = (() => {
  const readers = [];
  let frame = 0;
  function paint() {
    frame = 0;
    const writes = readers.map(read => read()).filter(Boolean);
    for (const write of writes) write();
  }
  function request() {
    if (!frame) frame = requestAnimationFrame(paint);
  }
  function watch(read) {
    readers.push(read);
    request();
  }
  function follow(container, rows, show, line) {
    let current = -1;
    watch(() => {
      const rect = container.getBoundingClientRect();
      if (rect.top > innerHeight || rect.bottom < 0) return;
      const center = line();
      let next = 0;
      for (let i=1; i<rows.length; i++) {
        if (rows[i].getBoundingClientRect().top > center) break;
        next = i;
      }
      if (current === next) return;
      return () => {
        rows[current]?.classList.remove("reading");
        rows[next].classList.add("reading");
        current = next;
        show(next);
      };
    });
  }
  watch(readProgress);
  window.addEventListener("scroll",request,{passive:true});
  window.addEventListener("resize",request);
  window.addEventListener("pageshow",request);
  reduceMotion.addEventListener("change",request);
  new ResizeObserver(request).observe(document.body);
  return {watch,follow,request};
})();

function carryTicket(ticket, stock) {
  const bed = document.querySelector(".ticket-bed");
  const sheet = bed.querySelector(".ticket-sheet");
  const cover = document.querySelector(".flight");
  const header = document.querySelector(".topbar");
  const journey = document.querySelector(".journey");
  const steps = journey.querySelector(".print-steps");
  let state = "";
  paperTrail.watch(() => {
    const area = journey.getBoundingClientRect();
    if (area.bottom < 0 && state === (reduceMotion.matches ? "static" : "landed")) return;
    const from = ticket.getBoundingClientRect();
    const to = bed.getBoundingClientRect();
    const width = to.width * .684;
    const sourceX = from.left + from.width/2;
    const sourceY = from.top + from.height/2;
    const targetX = to.left + to.width/2;
    const targetY = to.top + to.height/2;
    const start = Math.max(32, sourceY + scrollY - innerHeight*.75);
    // A jump to #walkthrough must reach the stamped state even on a short viewport.
    const anchor = cover.getBoundingClientRect().bottom + scrollY - header.offsetHeight - 2;
    const centered = targetY + scrollY - innerHeight*(innerWidth<=760 ? .37 : .51);
    const finish = Math.max(start+150, Math.min(anchor,centered));
    const p = Math.max(0,Math.min(1,(scrollY-start)/(finish-start)));
    const t = p*p*(3-2*p);
    const next = reduceMotion.matches ? "static" : p===0 ? "loaded" : p===1 ? "landed" : "airborne";
    const progress = Math.min(1,Math.max(0,(innerHeight*.62 - steps.getBoundingClientRect().top)/steps.offsetHeight));
    const arc = Math.sin(p*Math.PI);
    const dx = (sourceX-targetX)*(1-t) + Math.min(innerWidth*.05,64)*arc;
    const dy = (sourceY-targetY)*(1-t) + Math.min(innerHeight*.14,110)*Math.sin(2*Math.PI*p);
    const scale = 1+(ticket.offsetWidth/width-1)*(1-t)-.065*arc;
    return () => {
      if (next !== state) {
        state = next;
        cover.classList.toggle("released",next==="airborne" || next==="landed");
        journey.dataset.paper = next;
      }
      sheet.style.transform = next==="airborne"
        ? 'translate3d('+dx+'px,'+dy+'px,0) rotate('+(-9+15*t+6*arc)+'deg) scale('+scale+')'
        : "";
      steps.style.setProperty("--progress",reduceMotion.matches ? 1 : progress);
    };
  });
  return () => {
    const copy = stock.cloneNode(true);
    copy.querySelectorAll("[id]").forEach(el => {
      if (el.id === "print-name" || el.id === "print-sub") el.classList.add(el.id);
      el.removeAttribute("id");
    });
    sheet.dataset.job = ticket.dataset.job;
    sheet.replaceChildren(copy);
    paperTrail.request();
  };
}

// A native range jumps on initial contact, before the browser knows this is a scroll.
// On coarse screens the wrapper handles the gesture. The input still owns keys and AT.
function bindWipeGesture(input, render) {
  const surface = input.parentElement;
  let drag;
  function set(value) {
    input.value = value;
    render();
  }
  surface.onpointerdown = event => {
    if (event.target === input || !event.isPrimary || event.button !== 0 || drag) return;
    const {left, width} = surface.getBoundingClientRect();
    if (!width) return;
    surface.setPointerCapture(event.pointerId);
    drag = {id:event.pointerId, x:event.clientX, y:event.clientY, left, width, initial:input.value};
  };
  function track(event) {
    if (drag?.id !== event.pointerId) return;
    const end = event.type === "pointerup";
    const dx = Math.abs(event.clientX - drag.x), dy = Math.abs(event.clientY - drag.y);
    if (!drag.axis && Math.max(dx,dy) >= 8) drag.axis = dx > dy ? "x" : "y";
    if (drag.axis === "x" || (end && !drag.axis)) {
      set(Math.round((event.clientX-drag.left)*100/drag.width));
    }
    if (end) drag = null;
  }
  surface.onpointermove = surface.onpointerup = track;
  surface.onpointercancel = surface.onlostpointercapture = event => {
    if (drag?.id !== event.pointerId) return;
    if (drag.axis === "x") set(drag.initial);
    drag = null;
  };
}
