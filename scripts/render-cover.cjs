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
// The README and sharing preview use the same controller as the interactive page.
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="640">
  <defs>
    <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill="#cdd2e6"/></pattern>
    <radialGradient id="shadow"><stop stop-color="#0e2077" stop-opacity=".22"/><stop offset="1" stop-color="#0e2077" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="1280" height="640" fill="#f8f8f6"/>
  <rect x="640" y="0" width="640" height="555" fill="url(#dots)"/>
  <ellipse cx="974" cy="478" rx="238" ry="66" transform="rotate(-10 974 478)" fill="url(#shadow)"/>
  <g fill="#101012" font-family="Arial,sans-serif" font-weight="bold">
    <circle cx="78" cy="78" r="8" fill="#173ef5"/>
    <text x="102" y="86" font-size="24">GPT-6.3 Astra  ×  GPT-6.2 Sol</text>
    <g font-family="Arial Black,Arial,sans-serif" font-size="126" letter-spacing="-7" font-weight="900">
      <text x="59" y="234">Codex</text>
      <text x="59" y="361">Agent Kit<tspan fill="#ff550d">.</tspan></text>
    </g>
    <text x="69" y="462" font-family="Apple SD Gothic Neo,sans-serif" font-size="32" letter-spacing="-1">요청부터 검증까지, 네 개의 키로 체험하세요.</text>
    <rect y="555" width="1280" height="85" fill="#173ef5"/>
    <g fill="white" font-size="26" text-anchor="middle">
      <text x="160" y="607">122 Skills</text><text x="480" y="607">3 Agents</text>
      <text x="800" y="607">${total} Routes</text><text x="1120" y="607">20 Skill Reads</text>
    </g>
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
  const pad = await sharp("assets/keypad.webp").resize(458).png().toBuffer();
  await sharp(Buffer.from(svg)).composite([{input:pad,left:733,top:46}]).png().toFile("assets/cover.png");
  if (process.argv.includes("--cover-only")) return;
  const knot = '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="-300 -300 600 600">'+rings+'</svg>';
  await sharp(Buffer.from(knot),{density:144}).webp({lossless:true}).toFile("assets/routes.webp");
}
render().catch(err => {console.error(err);process.exitCode=1;});
