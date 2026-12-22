// One coordinate system for the Blender render, the OLED and the hit surfaces.
(() => {
  const $ = selector => document.querySelector(selector);
  const keys = Array.from(document.querySelectorAll(".pad-key"));
  const samples = Array.from(document.querySelectorAll("[data-sample]"));
  const dial = $(".dial"), screen = $(".readout");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const modes = [["UI BUILD","문의함"],["MOTION","버튼 모션"],["DOCS","안내서"]];
  let selected = 0, frame, visible = false;
  function svg(parent, tag, attributes) {
    const node = document.createElementNS(screen.namespaceURI, tag);
    for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
    parent.append(node);
    return node;
  }
  const projection = (x,y) => "matrix(.94423 .26141 -.31699 .77866 " + x + " " + y + ")";
  const lights = keys.map((key, i) => {
    const x = 208.45 + 164.39*i, y = 419.1 + 45.51*i;
    const area = [[-51,-95],[111,-50],[111,-20],[50,126],[-111,77],[-111,47]];
    // Keep the accessible bounds and the native click target local to each cap.
    const left = x-111, top = y-95, width = 222, height = 221;
    Object.assign(key.style, {
      left: left/10+"%", top: top/8.6+"%", width: width/10+"%", height: height/8.6+"%",
      backgroundSize: 100000/width+"% "+86000/height+"%",
      backgroundPosition: 100*left/(1000-width)+"% "+100*top/(860-height)+"%",
      clipPath: "polygon(" + area.map(([u,v]) =>
        100*(u+111)/width+"% "+100*(v+95)/height+"%").join(",") + ")"
    });
    const group = svg(screen,"g",{transform:projection(x,y)});
    const rim = svg(group,"rect",{x:-78,y:-83,width:156,height:166,rx:18,class:"rim"});
    key.onpointerenter = e => { if (e.pointerType === "mouse") rim.classList.add("lit"); };
    key.onpointerleave = () => rim.classList.remove("lit");
    key.onfocus = () => rim.classList.toggle("focused",key.matches(":focus-visible"));
    key.onblur = () => rim.classList.remove("focused");
    key.onclick = () => samples[i]?.click();
    if (i < 3) return svg(group,"circle",{cx:52,cy:-54,r:5,class:"lamp"});
  });

  // Spin the original textured cap in the local plane of the dial.
  const wheel = svg(screen,"g",{transform:projection(774.818,348.07)});
  svg(svg(wheel,"clipPath",{id:"wheel-cap"}),"circle",{r:65});
  const cap = svg(wheel,"g",{"clip-path":"url(#wheel-cap)"});
  cap.classList.add("wheel-cap");
  const inverse = wheel.transform.baseVal.getItem(0).matrix.inverse();
  svg(cap,"image",{href:$(".instrument").src,width:1000,height:860,
    transform:"matrix(" + [inverse.a,inverse.b,inverse.c,inverse.d,inverse.e,inverse.f].join(" ") + ")"});

  const paths = Array.from({length:19}, (_,i) => svg($("#signal"),"path",{
    stroke:"rgb(255,"+(66+i*5)+","+(16+i*2)+")","stroke-width":2,
    opacity:.58+i*.023
  }));
  function paint(time) {
    const {sin,cos,PI,pow} = Math;
    paths.forEach((path, i) => {
      const depth = i/18;
      let d = "";
      for (let j=0;j<=96;j++) {
        const t=j/96, env=pow(sin(t*PI),1.3);
        const phase = t*PI*4.8 + time;
        const wave = [
          45*sin(phase-depth*3.3)+14*sin(phase*1.81+depth*1.7),
          52*cos(phase*1.8+depth*4)*cos(t*PI*3-time),
          46*Math.tanh(4*sin(phase+depth*1.3))
        ][selected];
        const y=111+(depth-.5)*42+env*wave;
        d+=(j?"L":"M")+(23+4.5*j)+" "+y.toFixed(1);
      }
      path.setAttribute("d",d);
    });
  }
  function animate() {
    cancelAnimationFrame(frame);
    paint(0);
    if (!visible || reduced.matches || document.hidden) return;
    const start=performance.now();
    let last=start;
    function tick(now) {
      const t=Math.min(1,(now-start)/4100);
      if (now-last>40 || t===1) {
        paint(3.8*(1-(1-t)**2));
        last=now;
      }
      if (t<1) frame=requestAnimationFrame(tick);
    }
    frame=requestAnimationFrame(tick);
  }
  function show(i) {
    selected=i;
    samples.forEach((_,n) => {
      keys[n].setAttribute("aria-pressed",String(i===n));
      lights[n].classList.toggle("on",i===n);
    });
    cap.style.transform="rotate("+i*105+"deg)";
    $("#mode").textContent=modes[i][0];
    $("#channel").textContent="0"+(i+1)+" / 03";
    $("#open-label").textContent=modes[i][1]+" 열기";
    animate();
  }
  samples.forEach((button,i) => button.addEventListener("click",()=>show(i)));
  show(0);
  new IntersectionObserver(([entry]) => {
    visible=entry.isIntersecting;
    animate();
  }).observe($(".deck"));
  reduced.addEventListener("change",animate);
  document.addEventListener("visibilitychange",animate);

  let drag;
  dial.onpointerdown = e => {
    if (!e.isPrimary || e.button!==0) return;
    dial.setPointerCapture(e.pointerId);
    drag={x:e.clientX, initial:selected, moved:false};
  };
  dial.onpointermove = e => {
    if (!drag || !dial.hasPointerCapture(e.pointerId)) return;
    const steps=Math.round((e.clientX-drag.x)/36);
    const next=((drag.initial+steps)%3+3)%3;
    if (next!==selected) {
      drag.moved=true;
      samples[next].click();
    }
  };
  dial.onpointercancel = () => drag=null;
  dial.onclick = e => {
    if (!e.detail || !drag?.moved) samples[(selected+1)%3].click();
    drag=null;
  };
  const index = key => ["1","2","3","Enter"].indexOf(key);
  document.addEventListener("keydown", e => {
    const i=index(e.key);
    if (!visible || e.isComposing || i<0 || e.repeat || e.defaultPrevented || e.altKey || e.metaKey || e.ctrlKey ||
        e.target.closest("input,textarea,select,dialog,[contenteditable]") || $("dialog[open]")) return;
    if (i===3 && e.target.closest("button,a")) return;
    e.preventDefault();
    keys[i].classList.add("pressed");
    keys[i].click();
    if (i<3 && e.target.closest(".deck")) keys[3].focus({preventScroll:true});
  });
  document.addEventListener("keyup",e=>keys[index(e.key)]?.classList.remove("pressed"));
  window.addEventListener("blur",()=>keys.forEach(key=>key.classList.remove("pressed")));
})();
