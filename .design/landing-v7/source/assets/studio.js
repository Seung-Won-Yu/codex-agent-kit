// One pose, two views. A full-size render is made only on export.
(() => {
  const get = id => document.getElementById(id);
  const art = get("object"), proof = get("proof");
  const title = get("byline"), volume = get("twist"), note = get("save-note");
  const forms = ["Bloom","Coil","Knot"];
  const dimensions = [[1600,900],[1440,1440],[1080,1920]];
  const palette = ["#bca8ff","#ff794a","#90f4ca","#ffadd6"];
  const defaults = {shape:0,amount:.6,tone:0,pitch:.45,yaw:-.33,roll:.2,format:0};
  const model = {...defaults};
  const render = Sculpture.create();
  const layer = document.createElement("canvas"), paint = layer.getContext("2d");
  let running = !reduceMotion.matches, visible = false, editing = false;
  let frame = 0, last = 0, settle = 0, target = 0, drift = 0;
  const buttons = [...document.querySelectorAll("[data-shape],[data-tone],[data-format]")];
  const icon = get("auto-turn");
  const stop = () => {
    running = false;
    refresh();
  };
  function refresh() {
    icon.setAttribute("aria-label",running?"자동 회전 정지":"자동 회전 시작");
    icon.querySelector("path").setAttribute("d",running?"M7 5h3v14H7zM14 5h3v14h-3z":"M7 4l13 8-13 8z");
    const name = "0"+(model.shape+1)+" / "+forms[model.shape];
    if (get("sculpt-title").textContent !== name) get("sculpt-title").textContent = name;
    document.querySelector(".flight").style.setProperty("--bloom",palette[model.tone]);
    for(const button of buttons){
      const key = Object.keys(button.dataset)[0];
      button.setAttribute("aria-pressed",Number(button.dataset[key])===model[key]);
    }
    get("amount").value = volume.value = Math.round(100*model.amount);
    const [w,h] = dimensions[model.format];
    proof.style.aspectRatio = w+" / "+h;
    get("dimensions").textContent = w+" × "+h;
    note.textContent = "";
  }

  function drawObject(size) {
    if (layer.width!==size) layer.width = layer.height = size;
    paint.putImageData(new ImageData(render(size,model),size,size),0,0);
  }
  function drawCover(canvas,full=false) {
    const [width,height]=dimensions[model.format];
    const scale=full?1:Math.min(1,1040/Math.max(width,height));
    const w=Math.round(width*scale), h=Math.round(height*scale);
    if(canvas.width!==w || canvas.height!==h){canvas.width=w;canvas.height=h;}
    const ctx=canvas.getContext("2d");
    const small=Math.min(w,h), gap=small*.055, wide=w>h;
    const color=palette[model.tone];
    ctx.fillStyle=color;
    ctx.fillRect(0,0,w,h);
    ctx.fillStyle="#151418";
    const text=title.value.trim()||title.defaultValue;
    const fontSize=wide?h*.31:w*.22;
    ctx.letterSpacing=(-fontSize*.039)+"px";
    ctx.font="810 "+fontSize+"px Archivo, sans-serif";
    const size=Math.min(fontSize,fontSize*(w-2*gap)/Math.max(1,ctx.measureText(text).width));
    ctx.letterSpacing=(-size*.039)+"px";
    ctx.font="810 "+size+"px Archivo, sans-serif";
    ctx.textBaseline="middle";
    ctx.fillText(text,gap*.86,gap+fontSize*.48,w-1.85*gap);
    ctx.letterSpacing="0px";
    const side=wide?h*.85:w*(w===h?.70:.97);
    const left=wide?w-side-gap:(w-side)*.5;
    const top=wide?h-side-gap*.7:(h-side)*.5+w*.07;
    if(full) drawObject(Math.ceil(side*1.6));
    ctx.imageSmoothingQuality="high";
    ctx.drawImage(layer,left,top,side,side);
    const unit=small*.026;
    ctx.font="650 "+unit+"px monospace";
    ctx.fillText("CAK   /   "+forms[model.shape].toUpperCase(),gap,h-gap-unit*.5);
    ctx.fillText("0"+(model.shape+1),w-gap-unit*1.2,h-gap-unit*.5);
    for(let i=0;i<32;i++){
      ctx.fillRect(gap+i*unit*.26,h-gap-3.55*unit,unit*(i%3?.09:.2),1.42*unit);
    }
  }
  function drawHero(size){
    if(art.width!==size) art.width=art.height=size;
    const brush=art.getContext("2d");
    brush.clearRect(0,0,size,size);
    brush.drawImage(layer,0,0);
  }
  function invalidate(){
    if (!frame) frame=requestAnimationFrame(update);
  }
  function update(now){
    frame=0;
    const live=running && visible && !document.hidden;
    if(live && last && now-last<33){invalidate();return;}
    if(live){
      const dt=Math.min(50,now-(last||now));
      model.roll+=dt*.000116;
      const prev=drift;
      drift+=dt*.00048;
      model.pitch+=.17*(Math.sin(drift)-Math.sin(prev));
    }
    last=now;
    const moving = live || target>now;
    const size=moving?Math.min(940,Math.max(580,Math.ceil(art.clientWidth*1.46))):1250;
    if (visible||editing) {
      drawObject(size);
      if(visible) drawHero(size);
      if(editing) drawCover(proof);
    }
    if(live) invalidate();
  }
  function change(){
    target=performance.now()+110;
    clearTimeout(settle);
    settle=setTimeout(invalidate,140);
    invalidate();
  }
  const observer=new IntersectionObserver(entries=>{
    for(const item of entries){
      if(item.target===art) visible=item.intersectionRatio>.08;
      else editing=item.isIntersecting;
    }
    invalidate();
  },{threshold:[0,.08]});
  observer.observe(art);
  observer.observe(proof);
  document.addEventListener("visibilitychange",invalidate);
  reduceMotion.addEventListener("change",()=>{if(reduceMotion.matches)stop();invalidate();});
  icon.onclick=()=>{running=!running;refresh();invalidate();};

  function swap(value){
    model.shape=(value+forms.length)%forms.length;
    refresh(); change();
    art.getAnimations().forEach(a=>a.cancel());
    if(!reduceMotion.matches && visible) art.animate(
      [{transform:"scale(.90) rotate(-9deg)"},{transform:"none"}],
      {duration:270,easing:"cubic-bezier(.17,.8,.25,1)"});
  }
  get("prev-art").onclick=()=>swap(model.shape-1);
  get("next-art").onclick=()=>swap(model.shape+1);
  for(const button of buttons) button.onclick=()=>{
    const key=Object.keys(button.dataset)[0];
    if(key==="shape") return swap(Number(button.dataset[key]));
    model[key]=Number(button.dataset[key]);
    refresh(); change();
  };
  volume.oninput=()=>{model.amount=volume.valueAsNumber/100;get("amount").value=volume.value;change();};
  title.oninput=()=>{note.textContent="";invalidate();};
  get("remix").onclick=()=>{
    const pick=n=>Math.floor(Math.random()*n);
    Object.assign(model,{tone:pick(4),shape:pick(3),amount:pick(101)/100,pitch:Math.random()*1.6-.8,yaw:Math.random()*2-1,roll:Math.random()*6});
    refresh();change();
  };
  get("rewind").onclick=()=>{
    Object.assign(model,defaults);
    title.value=title.defaultValue;
    refresh();change();
  };
  for (const canvas of [art,proof]){
    let grab;
    canvas.onpointerdown=e=>{
      if(!e.isPrimary || e.button!==0)return;
      canvas.setPointerCapture(e.pointerId);
      grab={id:e.pointerId,x:e.clientX,y:e.clientY,pitch:model.pitch,yaw:model.yaw};
      canvas.classList.add("held");
      stop();
    };
    canvas.onpointermove=e=>{
      if(!grab || e.pointerId!==grab.id)return;
      const speed=4/canvas.clientWidth;
      model.yaw=grab.yaw+(e.clientX-grab.x)*speed;
      model.pitch=grab.pitch-(e.clientY-grab.y)*speed;
      change();
    };
    canvas.onlostpointercapture=canvas.onpointercancel=canvas.onpointerup=()=>{
      grab=null;
      canvas.classList.remove("held");
      invalidate();
    };
    canvas.onkeydown=e=>{
      const d={ArrowUp:[0,.16],ArrowDown:[0,-.16],ArrowLeft:[-.16,0],ArrowRight:[.16,0]}[e.key];
      if(!d)return;
      e.preventDefault();stop();
      model.yaw+=d[0];model.pitch+=d[1];change();
    };
  }
  document.addEventListener("keydown",e=>{
    if(!visible&&!editing || e.defaultPrevented || e.isComposing || e.altKey || e.metaKey || e.ctrlKey ||
      e.target.closest("dialog,input,textarea,select,[contenteditable]") || document.querySelector("dialog[open],.topnav.expanded")) return;
    if(/^[123]$/.test(e.key)) swap(Number(e.key)-1);
    if(e.key==="Enter" && visible && !e.target.closest("button,a,summary")) document.querySelector(".launch").click();
  });
  get("save-cover").onclick=async e=>{
    const save=e.currentTarget, name=forms[model.shape];
    save.disabled=true;
    try{
      const output=document.createElement("canvas");
      drawCover(output,true);
      const blob=await new Promise(resolve=>output.toBlob(resolve,"image/png"));
      if(!blob)throw Error("PNG");
      const link=document.createElement("a");
      link.href=URL.createObjectURL(blob);
      link.download="cak-"+name.toLowerCase()+".png";
      link.click();
      setTimeout(()=>URL.revokeObjectURL(link.href),30000);
      note.textContent="PNG 다운로드를 요청했습니다.";
    }catch{
      note.textContent="PNG를 만들지 못했습니다. 다시 시도해 주세요.";
    }finally{
      save.disabled=false;
    }
  };
  refresh();
  document.fonts.ready.then(invalidate);
})();
