// Optional artwork build. Run with Node.js and sharp from the repository root.
const fs = require("node:fs");
const total = (fs.readFileSync("skills/routing-doctor/references/routing-cases.yaml", "utf8")
  .match(/\bid: R\d+/g) || []).length;

// Sweep one cross section per routing case around a trefoil, drawing back to front.
const tau = 2 * Math.PI;
function at(t) {
  const x = Math.sin(t) + 2 * Math.sin(2 * t);
  const y = Math.cos(t) - 2 * Math.cos(2 * t);
  const z = -Math.sin(3 * t);
  const a = Math.PI * 0.88;
  return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a), z];
}
const rings = Array.from({length: total}, (_, i) => {
  const t = tau * i / total;
  const [x, y, z] = at(t);
  const [u, v, w] = at(t + 0.001);
  const angle = Math.atan2(v-y, u-x) * 180 / Math.PI + 90;
  const pitch = Math.atan2(w-z, Math.hypot(v-y, u-x));
  const r = 45 + 8 * Math.cos(t*3);
  const hue = (i/total)*3;
  const palette = [[92,231,193],[96,148,255],[219,244,255]];
  const f = hue % 1;
  const color = palette[Math.floor(hue)].map((n,j) => Math.round((1-f)*n+f*palette[(Math.floor(hue)+1)%3][j]));
  const cx = (x * 78).toFixed(2), cy = (y * 78).toFixed(2);
  const stroke = 'rgb('+color.join(',')+')';
  return {z, svg:'<ellipse cx="0" cy="0" rx="'+r.toFixed(2)+'" ry="'+Math.max(1,Math.abs(r*Math.sin(pitch))).toFixed(2)+'" transform="translate('+cx+' '+cy+') rotate('+angle.toFixed(2)+')" stroke="'+stroke+'" fill="#09131e" fill-opacity=".62" stroke-width="2.4" stroke-opacity="'+(0.8+z*.2).toFixed(2)+'"/>'};
}).sort((a,b)=>a.z-b.z).map(r=>r.svg).join('\n');
// Match the site masthead at GitHub's 2:1 social preview ratio.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="640">
<defs>
  <pattern id="dots" width="15" height="15" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1" fill="#263bff"/></pattern>
  <g id="star" fill="none" stroke-width="6">
    <path d="M0 -16V16M-16 0H16M-11 -11 11 11M-11 11 11 -11"/>
  </g>
</defs>
<rect width="1280" height="640" fill="#fdfcf7"/>
<rect x="658" y="34" width="564" height="476" fill="url(#dots)" opacity=".16"/>
<ellipse cx="935" cy="275" rx="333" ry="99" transform="rotate(-27 935 275)" stroke="#263bff" stroke-width="3" fill="none"/>
<use href="#star" transform="translate(1158 89) rotate(12) scale(2.4)" stroke="#bbef12"/>
<path d="M650 98Q655 129 686 134Q655 139 650 170Q645 139 614 134Q645 129 650 98M1185 314Q1190 344 1220 349Q1190 354 1185 384Q1180 354 1150 349Q1180 344 1185 314" fill="#101114"/>
<g fill="#101114" font-family="Helvetica Neue,Arial,sans-serif">
  <circle cx="78" cy="85" r="8" fill="#ceff29" stroke="#101114" stroke-width="2"/>
  <text x="100" y="92" font-family="Menlo,monospace" font-size="21" font-weight="700" letter-spacing="1">GPT-6.3 ASTRA × XHIGH</text>
  <g font-family="Arial Black,Helvetica Neue,sans-serif" font-weight="900" font-size="120" letter-spacing="-5">
    <text x="63" y="239">Codex</text>
    <text x="60" y="361" fill="#263bff">Agent Kit</text>
  </g>
  <path d="M462 173l9 -32M481 180l28 -27M495 199l31 -9" stroke="#263bff" stroke-width="8" stroke-linecap="round"/>
  <text x="70" y="462" font-family="Apple SD Gothic Neo,sans-serif" font-weight="700" font-size="31" letter-spacing="-1">한 줄로 시키면, 팀처럼 움직이는 Codex.</text>
</g>
<rect x="0" y="545" width="1280" height="95" fill="#263bff"/>
<g font-family="Helvetica Neue,Arial,sans-serif" fill="white" font-weight="700" font-size="29">
  <text x="70" y="604">54 SKILLS</text>
  <text x="342" y="604">3 AGENTS</text>
  <text x="630" y="604">${total} CASES</text>
  <text x="964" y="604">10 REAL TASKS</text>
</g>
<g stroke="#ceff29">
  <use href="#star" x="276" y="593"/><use href="#star" x="562" y="593"/><use href="#star" x="881" y="593"/>
</g>
</svg>`;
// The light version uses translucent discs. Paint the far rim first, then the
// near edge and its white highlight. Depth order preserves the knot crossings.
function daylight() {
  const sections = Array.from({length: total}, (_, i) => {
    const t = tau * i / total;
    const [x,y,z] = at(t);
    const [u,v,w] = at(t + .001);
    const angle = Math.atan2(v - y, u - x) * 180 / Math.PI + 90;
    const r = 44 + 7 * Math.cos(3*t);
    const tilt = Math.atan2(125*(w-z), 78*Math.hypot(v-y,u-x));
    const ry = Math.max(1.3, r * Math.abs(Math.sin(tilt)));
    const hue = Math.round(198 + 30 * Math.sin(2*t - .4));
    const lit = Math.round(41 + 5 * z + 3 * Math.cos(t));
    const ink = 'hsl(' + hue + ',88%,' + lit + '%)';
    const matrix = 'translate(' + (x*78).toFixed(2) + ' ' + (y*78).toFixed(2) + ') rotate(' + angle.toFixed(2) + ')';
    const size = 'rx="' + r.toFixed(2) + '" ry="' + ry.toFixed(2) + '"';
    return {z, body: '<g transform="' + matrix + '">' +
      '<ellipse ' + size + ' fill="url(#glass)" stroke="' + ink + '" stroke-width="2" stroke-opacity=".91"/>' +
      '<ellipse ' + size + ' fill="none" stroke="#fff" stroke-width="1" stroke-opacity=".95" transform="scale(.963)"/>' +
      '</g>'};
  });
  const glass = '<linearGradient id="glass" x1="0" x2="1" y1="0" y2="0">' +
    '<stop stop-color="#b2e0fa" stop-opacity=".84"/><stop offset=".18" stop-color="#ffffff" stop-opacity=".81"/>' +
    '<stop offset=".55" stop-color="#c8f3ff" stop-opacity=".37"/><stop offset=".85" stop-color="#78a9ea" stop-opacity=".47"/>' +
    '<stop offset="1" stop-color="#e1f9ff" stop-opacity=".85"/></linearGradient>';
  const layers = sections.sort((a,b) => a.z-b.z).map(s => s.body).join('\n');
  return '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="-300 -300 600 600"><defs>' +
    glass + '</defs>' + layers + '</svg>';
}

async function render() {
  if (!process.argv.includes("--cover-only")) fs.writeFileSync("assets/routes-light.svg", daylight());
  if (process.argv.includes("--light-only")) return;
  const sharp = require("sharp");
  const mascot = await sharp("assets/kit-bot.webp").resize(506).png().toBuffer();
  await sharp(Buffer.from(svg), {density:144}).resize(1280)
    .composite([{input:mascot, left:676, top:18}]).png().toFile("assets/cover.png");
  if (process.argv.includes("--cover-only")) return;
  const knot = '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="-300 -300 600 600">'+rings+'</svg>';
  await sharp(Buffer.from(knot),{density:144}).webp({lossless:true}).toFile("assets/routes.webp");
}
render().catch(err => {console.error(err);process.exitCode=1;});
