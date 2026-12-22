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
const art = '<g transform="translate(974,310)">'+rings+'</g>';
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="640">
<defs>
 <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#25435c"/></pattern>
 <linearGradient id="ink"><stop stop-color="#080f18"/><stop offset="1" stop-color="#0c1b2a"/></linearGradient>
</defs>
<rect width="1280" height="640" fill="url(#ink)"/>
<rect x="624" width="656" height="640" fill="url(#dots)" opacity=".7"/>
<g fill="#f6fafc" font-family="Helvetica Neue,Arial,sans-serif">
<g transform="translate(74 66)" fill="none" stroke="#5fe9c2" stroke-width="5.5"><path d="M0 0l14 13L0 26M22 26h23"/></g>
<text x="141" y="87" fill="#8beacf" font-size="19" font-weight="600" letter-spacing="2">GPT-6.3 ASTRA</text>
<text x="65" y="255" font-size="124" font-weight="700" letter-spacing="-5">Codex</text>
<text x="62" y="383" font-size="124" font-weight="700" letter-spacing="-5">Agent Kit<tspan fill="#5fe9c2">.</tspan></text>
<text x="76" y="478" font-family="Apple SD Gothic Neo,sans-serif" font-size="29" font-weight="500" fill="#cedce9" letter-spacing="-1">요청에 맞춰 스킬을 고르고 결과를 검증합니다</text>
<path d="M77 523H580" stroke="#405567"/>
<text x="76" y="573" fill="#a8bed2" font-family="Menlo,monospace" font-size="19">03 AGENTS   /   48 + 6 SKILLS   /   ${total} CASES</text>
</g>
${art}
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
  fs.writeFileSync("assets/routes-light.svg", daylight());
  if (process.argv.includes("--light-only")) return;
  const sharp = require("sharp");
  await sharp(Buffer.from(svg),{density:144}).resize(1280).png().toFile("assets/cover.png");
  const knot = '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="-300 -300 600 600">'+rings+'</svg>';
  await sharp(Buffer.from(knot),{density:144}).webp({lossless:true}).toFile("assets/routes.webp");
}
render().catch(err => {console.error(err);process.exitCode=1;});
