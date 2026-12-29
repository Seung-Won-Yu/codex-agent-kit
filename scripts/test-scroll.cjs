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
