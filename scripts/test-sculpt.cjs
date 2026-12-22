const assert = require("node:assert/strict");
const {test} = require("node:test");
const render = require("../assets/sculpt.js").create();
const pose = {shape:0, tone:0, amount:.6, pitch:.45, yaw:-.33, roll:.2};
const image = opts => Buffer.from(render(180,{...pose,...opts}));
test("The same pose survives switching forms and materials",()=>{
  const original=image({});
  for (const field of [{yaw:1.4},{tone:2},{amount:1},{pitch:1},{shape:2}]) {
    assert.notDeepEqual(image(field),original);
  }
  assert.deepEqual(image({}),original);
});
test("All forms keep a transparent margin and a visible surface at volume limits",()=>{
  for (const shape of [0,1,2]) for(const amount of [0,1]) for(const tone of [0,1,2,3]) {
    const rgba=image({shape,amount,tone,yaw:tone*.3});
    let filled=0;
    for(let i=0;i<180*180;i++){
      if(!rgba[i*4+3])continue;
      assert.ok(i>=180 && i<180*179 && i%180!==0 && i%180!==179);
      filled++;
    }
    assert.ok(filled>2500);
  }
});
