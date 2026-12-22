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
  <pattern id="dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1" fill="#fff" opacity=".16"/></pattern>
</defs>
<rect width="1280" height="640" fill="#161719"/>
<rect x="632" y="27" width="610" height="494" fill="url(#dots)"/>
<g fill="#f8f8f6" font-family="Helvetica Neue,Arial,sans-serif">
  <circle cx="77" cy="85" r="8" fill="#ff531a"/>
  <text x="100" y="92" font-family="Menlo,monospace" font-size="20" font-weight="700" letter-spacing="1">GPT-6.3 ASTRA / XHIGH</text>
  <g font-family="Arial Black,Helvetica Neue,sans-serif" font-weight="900" font-size="113" letter-spacing="-6">
    <text x="60" y="238">Codex</text>
    <text x="60" y="353">Agent Kit<tspan fill="#ff531a">.</tspan></text>
  </g>
  <text x="70" y="448" font-family="Apple SD Gothic Neo,sans-serif" font-weight="700" font-size="31" letter-spacing="-1">한국어 한 줄로 시작하는 에이전트 팀.</text>
</g>
<path d="M70 533H1210" stroke="#ffffff" stroke-opacity=".22"/>
<g font-family="Menlo,monospace" fill="#f8f8f6" font-weight="700" font-size="22">
  <text x="70" y="597">54 SKILLS</text>
  <text x="377" y="597">3 AGENTS</text>
  <text x="670" y="597">${total} CASES</text>
  <text x="998" y="597">10 REAL TASKS</text>
</g>
<path d="M289 586h15m295 0h15m295 0h15" stroke="#ff531a" stroke-width="5"/>
</svg>`;

// Project a still of the default UI waveform onto the same glass as the site.
const wave = Array.from({length:19}, (_, i) => {
  const depth = i / 18;
  const points = Array.from({length:97}, (_, j) => {
    const t = j / 96, phase = t * Math.PI * 4.8;
    const signal = 45*Math.sin(phase-depth*3.3) + 14*Math.sin(phase*1.81+depth*1.7);
    return [23+4.5*j,111+(depth-.5)*42+Math.sin(t*Math.PI)**1.3*signal].join(",");
  });
  return `<polyline points="${points.join(" ")}" stroke="rgb(255,${66+i*5},${16+i*2})" opacity="${.58+i*.023}"/>`;
}).join("");
const screen = `<svg xmlns="http://www.w3.org/2000/svg" width="1800" height="1548" viewBox="0 0 1000 860">
  <g transform="matrix(.94423 .26141 -.31699 .77866 246.657 146.413)" font-family="Menlo,monospace" font-weight="bold" font-size="24" fill="#fff">
    <g fill="none" stroke-width="2">${wave}</g>
    <text x="23" y="37" fill="#ff672f">■ ASTRA</text><text x="345" y="37">01 / 03</text>
    <text x="23" y="208">UI BUILD</text>
    <path d="M386 206v-5m12 5v-9m12 9v-13m12 13v-17m12 17v-21m12 21v-25" stroke="#ff692c" stroke-width="7"/>
  </g>
  <circle cx="275" cy="391" r="5" fill="#ff531a"/>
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
  const instrument = await sharp("assets/deck.webp")
    .composite([{input:Buffer.from(screen)}]).png().toBuffer();
  const deck = await sharp(instrument).resize(598).png().toBuffer();
  await sharp(Buffer.from(svg), {density:144}).resize(1280)
    .composite([{input:deck, left:636, top:8}]).png().toFile("assets/cover.png");
  if (process.argv.includes("--cover-only")) return;
  const knot = '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="-300 -300 600 600">'+rings+'</svg>';
  await sharp(Buffer.from(knot),{density:144}).webp({lossless:true}).toFile("assets/routes.webp");
}
render().catch(err => {console.error(err);process.exitCode=1;});
