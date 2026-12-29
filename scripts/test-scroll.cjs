const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const source = fs.readFileSync(require.resolve("../assets/scroll.js"), "utf8");

// Model layout in document coordinates so jumping both directions exercises the real scroll callback.
function setup() {
  const frames = [];
  const handlers = {};
  const elements = {};
  const context = {
    innerWidth:1280, innerHeight:720, scrollY:0,
    window:{addEventListener(name, fn) { handlers[name] = fn; }},
    document:{querySelector:key => elements[key]},
    reduceMotion:{matches:false, addEventListener(name, fn) { handlers[name] = fn; }},
    ResizeObserver:class { observe() {} },
    requestAnimationFrame:fn => frames.push(fn),
    readProgress:() => {}
  };
  const box = (top, height) => ({
    getBoundingClientRect:() => ({left:540, top:top-context.scrollY, bottom:top+height-context.scrollY, width:480, height}),
    offsetHeight:height, offsetWidth:480, dataset:{}, style:{setProperty(){}},
    querySelector:context.document.querySelector,
    classList:{add(){}, remove(){}, toggle(){}}
  });
  elements[".ticket-bed"] = box(900,300);
  elements[".ticket-sheet"] = box(900,300);
  elements[".journey"] = box(700,720);
  elements[".print-steps"] = box(860,400);
  elements[".flight"] = box(0,700);
  elements[".topbar"] = box(0,74);
  const trail = vm.runInNewContext(source+"\npaperTrail",context);
  function scroll(y) {
    context.scrollY = y;
    handlers.scroll();
    handlers.scroll();
    assert.equal(frames.length,1);
    frames.shift()();
    return elements[".journey"].dataset.paper;
  }
  return {context,trail,box,scroll,elements};
}

test("Ticket tracks reverse scroll, fast jumps and live motion preference changes",()=>{
  const {context,box,scroll,elements} = setup();
  context.carryTicket(box(240,300));
  assert.equal(scroll(0),"loaded");
  assert.equal(scroll(360),"airborne");
  const midway = elements[".ticket-sheet"].style.transform;
  assert.match(midway,/translate3d/);
  assert.equal(scroll(700-74),"landed");
  assert.equal(scroll(3000),"landed");
  assert.equal(scroll(360),"airborne");
  assert.equal(elements[".ticket-sheet"].style.transform,midway);
  context.reduceMotion.matches = true;
  assert.equal(scroll(360),"static");
  assert.equal(elements[".ticket-sheet"].style.transform,"");
  assert.equal(scroll(0),"static");
  context.reduceMotion.matches = false;
  assert.equal(scroll(0),"loaded");
});

test("Receipts follow the reading line once per change and ignore offscreen scroll",()=>{
  const {trail,box,scroll} = setup();
  const selected = [];
  trail.follow(box(750,600),[750,950,1150].map(y=>box(y,200)),i=>selected.push(i),()=>360);
  for (const y of [0,450,460,590,800,1700,489]) scroll(y);
  assert.deepEqual(selected,[0,1,2,0]);
});

function wipe() {
  const {context} = setup();
  const surface = {
    getBoundingClientRect:()=>({left:10,width:200}),
    setPointerCapture() {}
  };
  const input = {parentElement:surface,value:50};
  const changes = [];
  context.bindWipeGesture(input,()=>changes.push(input.value));
  function send(type,x,y,options={}) {
    surface["on"+type]({type,clientX:x,clientY:y,pointerId:1,isPrimary:true,button:0,target:surface,...options});
  }
  return {send, changes, input};
}

test("Vertical scroll from the comparison leaves the divider untouched",()=>{
  const {send,changes}=wipe();
  send("pointerdown",56,200);
  send("pointermove",58,197);
  send("pointermove",60,150);
  send("pointerup",160,130);
  assert.deepEqual(changes,[]);
});

test("A tap positions the divider and a cancelled drag restores that position",()=>{
  const {send,changes}=wipe();
  send("pointerdown",60,100);
  send("pointerup",60,100);
  send("pointerdown",60,100);
  send("pointermove",170,102);
  send("pointercancel",170,102);
  send("lostpointercapture",170,102);
  assert.deepEqual(changes,[25,80,25]);
});

test("A native range event is not processed twice, and a second finger cannot take control",()=>{
  const {send,input,changes}=wipe();
  send("pointerdown",150,110,{target:input});
  send("pointerup",150,110,{target:input});
  send("pointerdown",30,100);
  send("pointermove",180,100,{pointerId:2,isPrimary:false});
  send("pointerup",150,105);
  assert.deepEqual(changes,[70]);
});
