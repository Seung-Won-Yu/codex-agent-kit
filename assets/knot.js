// One machined segment per archived request, swept along a trefoil.
// Compile shaders only when the routing archive is within the next screen.
function mountKnot() {
  const canvas = document.querySelector("#knot");
  const toggle = document.querySelector("#spin");
  const reset = document.querySelector("#recenter");
  const orbit = document.querySelector('[data-view="orbit"]');
  const grid = document.querySelector('[data-view="grid"]');
  const count = window.KIT_RESULTS?.routes.length;
  const explanation = document.querySelector("#routing .section-note");
  function fallback() {
    orbit.hidden = true;
    grid.click();
    grid.parentElement.hidden = true;
    explanation.textContent = "칸을 누르면 담당 스킬과 작업 범위가 나타납니다. 복원 직후와 개선 후의 토큰 사용량도 비교할 수 있습니다.";
  }
  if (!count) return;
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: true, powerPreference: "low-power" });
  if (!gl) return fallback();
  const program = gl.createProgram();
  function shader(kind, source) {
    const obj = gl.createShader(kind);
    gl.shaderSource(obj, source);
    gl.compileShader(obj);
    if (!gl.getShaderParameter(obj, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(obj));
    gl.attachShader(program, obj);
    gl.deleteShader(obj);
  }
  shader(gl.VERTEX_SHADER, `#version 300 es
  precision highp float;
  in vec2 section;
  uniform vec3 rotation;
  uniform float clock;
  out vec3 normal;
  out vec3 world;
  out float along;
  flat out int route;
  out float rim;
  mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
  vec3 rotate(vec3 p){
    p.yz=rot(rotation.x)*p.yz;
    p.xz=rot(rotation.y)*p.xz;
    p.xy=rot(rotation.z)*p.xy;
    return p;
  }
  void main() {
    const float tau=6.28318531;
    route=gl_InstanceID;
    float t=float(route)*tau/${count}.;
    vec3 center=vec3(sin(t)+2.*sin(2.*t),cos(t)-2.*cos(2.*t),-1.15*sin(3.*t));
    vec3 tangent=normalize(vec3(cos(t)+4.*cos(2.*t),-sin(t)+4.*sin(2.*t),-3.45*cos(3.*t)));
    vec3 u=normalize(cross(tangent,vec3(0,0,1)));
    vec3 v=cross(u,tangent);
    float a=section.x*tau;
    float b=section.y*3.14159265;
    float width=.705+.097*cos(3.*t+.5)+.054*cos(t*6.+clock);
    vec3 radial=u*cos(a)+v*sin(a);
    float lip=sign(cos(b))*pow(abs(cos(b)),.45);
    vec3 p=center+width*lip*radial+tangent*.116*sin(b);
    world=rotate(p);
    normal=rotate(normalize(.116*cos(b)*radial+width*.45*sin(b)*tangent));
    along=t;
    rim=abs(lip);
    gl_Position=vec4(world.xy/(3.89-.102*world.z),-world.z*.16,1.);
  }`);
  shader(gl.FRAGMENT_SHADER, `#version 300 es
  precision highp float;
  in vec3 normal;
  in vec3 world;
  in float along;
  flat in int route;
  uniform int selected;
  uniform bool picking;
  in float rim;
  uniform float clock;
  uniform float dark;
  out vec4 color;
  float band(float x,float w){return exp(-x*x/w);}
  void main(){
    if (picking) {
      color=vec4(float(route+1)/255.,1.,0.,1.);
      return;
    }
    vec3 n=normalize(normal);
    if(n.z<0.)n=-n;
    vec3 r=reflect(vec3(0,0,-1),n);
    float t=along+clock*.10;
    float phase=.5+.5*sin(t*2.+world.x*.4+world.y*.27);
    vec3 base=mix(vec3(.11,.12,.13),vec3(.54,.56,.58),smoothstep(.02,.77,phase));
    base=mix(base,vec3(.72,.71,.69),smoothstep(.72,1.,phase));
    base=mix(base,vec3(.12,.13,.15),.76*pow(max(0.,cos(t*3.3+.25)),4.));
    float F=pow(1.-n.z,2.);
    float light=.49+.51*dot(n,normalize(vec3(-.6,.75,.52)));
    float strip=band(r.y-.55*r.x-.15,.032)+.65*band(r.x+.51,.013)+.56*band(r.y+.8,.012);
    float edge=smoothstep(.969,1.,rim);
    vec3 pigment=base*(.36+.64*light)+vec3(.04,.04,.04);
    pigment*=.62+.38*smoothstep(-1.9,.6,world.z);
    pigment=mix(pigment,vec3(.87,.95,1.),.42*F+.31*edge);
    pigment+=vec3(.92,.91,.88)*(.48*strip+.18*edge);
    pigment+=.22*vec3(.72,.88,1.)*band(r.z+.03,.05);
    pigment+=base*.13*dark;
    pigment=mix(pigment,vec3(.75,.85,1.),(1.-dark)*.21*smoothstep(.7,2.,-world.z));
    if(route==selected) pigment=mix(vec3(1.,.26,.028), vec3(1.),.24*edge);
    color=vec4(pigment,1.);
  }`);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return fallback();
  gl.useProgram(program);
  // The mobile canvas spans fewer pixels. Preserve all request IDs and the picking pass.
  const compact = matchMedia("(max-width:760px)").matches;
  const mesh = [], sides = compact ? 36 : 56, steps = compact ? 10 : 16;
  for (let j=0; j<steps; j++) {
    const b = j / steps - .5;
    if (j) mesh.push(1,b,0,b);
    for (let i=0; i<=sides; i++) mesh.push(i/sides,b,i/sides,b+1/steps);
  }
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(mesh), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(program, "section");
  gl.enableVertexAttribArray(a);
  gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  gl.enable(gl.DEPTH_TEST);
  const rot = gl.getUniformLocation(program,"rotation");
  const theme = gl.getUniformLocation(program,"dark");
  const clock = gl.getUniformLocation(program,"clock");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let running = !motion.matches, inView = true, id, last = 0, time = 0;
  let drag, x = 0, y = 0, hoverX = 0, hoverY = 0, tiltX = 0, tiltY = 0;
  const selected = gl.getUniformLocation(program,"selected");
  const picking = gl.getUniformLocation(program,"picking");
  function draw(hitTest = false) {
    gl.uniform1i(selected, Number(canvas.dataset.selected));
    gl.uniform1i(picking, Number(hitTest));
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.uniform3f(rot, .23+x+tiltX+.14*Math.sin(time*.49), -.14+y+tiltY+.24*Math.sin(time*.32), -.29+.08*time);
    gl.uniform1f(clock,time);
    gl.uniform1f(theme, document.documentElement.dataset.theme === "dark" ? 1 : 0);
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,mesh.length/2,count);
  }
  function frame(now) {
    id = 0;
    if (!inView || document.hidden || gl.isContextLost()) return;
    const auto = running && !drag;
    if (now-last >= 32 || !auto) {
      if (auto) time += Math.min(.06,(now-last)*.001);
      last = now;
      tiltX += (hoverX-tiltX)*.17;
      tiltY += (hoverY-tiltY)*.17;
      draw();
    }
    if (auto || Math.abs(hoverX-tiltX)+Math.abs(hoverY-tiltY)>.001) wake();
  }
  function wake(){ if (!id) id = requestAnimationFrame(frame); }
  function resize(){
    const size = Math.min(1152,Math.round(canvas.clientWidth * Math.min(devicePixelRatio,compact ? 1.5 : 2)));
    if (size && canvas.width !== size) {
      canvas.width = canvas.height = size;
      gl.viewport(0,0,size,size);
    }
    wake();
  }
  function playback(on) {
    running = on;
    toggle.textContent = on ? "일시정지" : "회전 재생";
    toggle.dataset.running = on;
    wake();
  }
  toggle.onclick = () => playback(!running);
  reset.onclick = () => {x=y=time=hoverX=hoverY=tiltX=tiltY=0;wake();};
  canvas.addEventListener("pointerdown",e=>{
    if (!e.isPrimary || e.button!==0) return;
    canvas.setPointerCapture(e.pointerId);
    drag={x:e.clientX,y:e.clientY,u:y,v:x};
  });
  function pick(index) {
    canvas.dispatchEvent(new CustomEvent("pick-route", {detail:index}));
    wake();
  }

  // Only on tap, render IDs at the exact displayed rotation, sample the front
  // segment, then restore the shaded pass before the browser paints.
  canvas.addEventListener("pointerup", e => {
    if (!e.isPrimary || !drag || drag.moved || gl.isContextLost()) return;
    const rect = canvas.getBoundingClientRect();
    const px = Math.floor((e.clientX - rect.left) * canvas.width / rect.width);
    const py = canvas.height - 1 - Math.floor((e.clientY - rect.top) * canvas.height / rect.height);
    const pixel = new Uint8Array(4);
    draw(true);
    gl.readPixels(px, py, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
    if (pixel[1] === 255 && pixel[0] > 0 && pixel[0] <= count) pick(pixel[0]-1);
    draw();
  });
  canvas.addEventListener("lostpointercapture",()=>{drag=null;hoverX=hoverY=0;wake();});
  canvas.addEventListener("pointermove",e=>{
    if (drag && e.isPrimary) {
      if (!drag.moved && Math.hypot(e.clientX-drag.x,e.clientY-drag.y) < 6) return;
      drag.moved = true;
      y=drag.u+(e.clientX-drag.x)*.009;
      x=drag.v+(e.clientY-drag.y)*.009;
      wake();
    } else if (running && !motion.matches && e.pointerType==="mouse") {
      hoverX=(.5-e.offsetY/canvas.clientHeight)*.44;
      hoverY=(e.offsetX/canvas.clientWidth-.5)*.54;
      wake();
    }
  });
  canvas.onpointerleave=()=>{hoverX=hoverY=0;wake();};
  canvas.onkeydown=e=>{
    if (!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.key)) return;
    e.preventDefault();
    if(e.key==="ArrowUp") x-=.24;
    if(e.key==="ArrowDown") x+=.24;
    if(e.key==="ArrowLeft" || e.key==="ArrowRight") {
      const step = e.key === "ArrowRight" ? 1 : -1;
      pick((Number(canvas.dataset.selected) + step + count) % count);
    }
    wake();
  };
  motion.addEventListener("change",()=>{hoverX=hoverY=0;playback(!motion.matches);});
  document.addEventListener("visibilitychange",wake);
  new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;wake();}).observe(canvas);
  new ResizeObserver(resize).observe(canvas);
  new MutationObserver(wake).observe(canvas,{attributes:true,attributeFilter:["data-selected"]});
  new MutationObserver(wake).observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
  const label = canvas.getAttribute("aria-label");
  canvas.onwebglcontextlost=()=>{
    canvas.parentElement.classList.remove("rendered");
    fallback();
    canvas.tabIndex = -1;
    canvas.setAttribute("aria-label", label);
  };
  orbit.hidden = false;
  orbit.click();
  canvas.tabIndex = 0;
  canvas.setAttribute("aria-label", label + ". 드래그로 회전하고 좌우 방향키로 요청을 선택하세요.");
  resize();
  playback(running);
  draw();
  canvas.parentElement.classList.add("rendered");
}

if ("IntersectionObserver" in window) {
  const knotObserver = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    knotObserver.disconnect();
    mountKnot();
  }, {rootMargin:"640px 0px"});
  knotObserver.observe(document.querySelector("#routing"));
}
