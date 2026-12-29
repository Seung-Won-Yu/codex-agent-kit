// Explicit ?touchcheck=1 only. No persistence, identifiers or telemetry.
// Sample rAF intervals while the main document moves, not the panel's refresh rate.
const panel = document.createElement("aside");
panel.setAttribute("aria-label","스크롤 프레임 측정");
panel.style.cssText = `
  position:fixed;z-index:10000;left:50%;transform:translateX(-50%);
  bottom:calc(8px + env(safe-area-inset-bottom,0px));display:flex;align-items:center;
  width:min(360px,96vw);box-sizing:border-box;padding:4px 5px 4px 13px;
  font:600 13px/1.45 system-ui,sans-serif;font-variant-numeric:tabular-nums;
  border-radius:10px;background:#171614;color:#fffdf3;box-shadow:0 2px 14px #0004;
  pointer-events:none;`;
const reading = document.createElement("span");
reading.style.flex = "1";
panel.append(reading);
function control(title, action) {
  const button=document.createElement("button");
  button.type="button";
  button.style.cssText="min-width:44px;min-height:44px;padding:4px;color:#ffda74;background:none;border:0;pointer-events:auto;font:inherit";
  button.textContent=title;
  button.onclick=action;
  panel.append(button);
}

let frame=0, previous, lastY, count, elapsed, longest;
function stop() {
  cancelAnimationFrame(frame);
  frame=0;
  previous=undefined;
}
function reset() {
  stop();
  count=elapsed=longest=0;
  reading.textContent="스크롤 후 잠시 멈추세요";
}
function paint(now) {
  frame=0;
  const y=window.scrollY;
  if (previous !== undefined && y === lastY) {
    previous=undefined;
    if (count) reading.textContent=(1000*count/elapsed).toFixed(1)+" fps · 최장 "+longest.toFixed(1)+"ms · "+count+"회";
    return;
  }
  if (previous !== undefined && now > previous) {
    const interval=now-previous;
    count++;
    elapsed+=interval;
    longest=Math.max(longest,interval);
  }
  lastY=y;
  previous=now;
  frame=requestAnimationFrame(paint);
}
function start() {
  if (!frame && !document.hidden) frame=requestAnimationFrame(paint);
}
control("초기화",reset);
control("닫기",()=>{
  stop();
  window.removeEventListener("scroll",start);
  document.removeEventListener("visibilitychange",stop);
  panel.remove();
});
reset();
document.body.append(panel);
window.addEventListener("scroll",start,{passive:true});
document.addEventListener("visibilitychange",stop);
