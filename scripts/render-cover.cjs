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
    <linearGradient id="sky" x2="68%" y2="100%">
      <stop stop-color="#f7f7ff"/>
      <stop offset=".65" stop-color="#dbdfff"/>
      <stop offset="1" stop-color="#b2c1ff"/>
    </linearGradient>
    <radialGradient id="opal" cx="72%" cy="62%" r="54%">
      <stop stop-color="#ffedf9"/>
      <stop offset=".63" stop-color="#c9b7fd" stop-opacity=".62"/>
      <stop offset="1" stop-color="#c3b1ff" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="1280" height="640" fill="url(#sky)"/>
  <rect width="1280" height="640" fill="url(#opal)"/>
  <g fill="#101116" font-family="Arial,sans-serif">
    <text x="64" y="84" font-size="25" font-weight="800">✳  GPT-6.3 Astra  ×  GPT-6.2 Sol</text>
    <g font-family="Arial Black,Arial,sans-serif" font-size="126" font-weight="900" letter-spacing="-5">
      <text x="55" y="214">Codex</text>
      <text x="55" y="332">Agent Kit</text>
    </g>
    <g font-family="Apple SD Gothic Neo,sans-serif" font-size="41" font-weight="800" letter-spacing="-1.5">
      <text x="63" y="428">요청에 맞는 스킬,</text>
      <text x="63" y="480">결과로 보는 차이.</text>
    </g>
    <text x="65" y="569" font-size="19" font-weight="bold">79 Skills　　 3 Agents　　 ${total} Cases</text>
  </g>
  <g transform="translate(698 121) rotate(-11 130 205)">
    <rect width="282" height="405" rx="20" fill="#111431"/>
    <text x="24" y="44" fill="#b6c2ff" font-family="Arial,sans-serif" font-weight="700" font-size="19">01　 SOLO</text>
    <circle cx="136" cy="190" r="107" fill="#fee35a"/>
    <path d="M0 174l55 60 57-39 60 37 40-62 70 31V375H0Z" fill="#111431"/>
    ${Array.from({length:9},(_,i)=>'<path d="M18 '+(250+i*14)+'q30 -25 60 0t60 0 60 0 60 0" stroke="#a5baff" stroke-width="5" fill="none"/>').join("")}
  </g>
  <g transform="translate(905 89) rotate(10 143 214)">
    <rect width="292" height="430" rx="20" fill="#fffbed"/>
    <text x="24" y="45" fill="#153dbd" font-family="Arial,sans-serif" font-weight="800" font-size="19">02　 AGENT KIT</text>
    <g stroke="#ff5125" stroke-width="15" transform="translate(146 198)">
      ${Array.from({length:16},(_,i)=>'<path d="M-125 0H125" transform="rotate('+i*11.25+')"/>').join("")}
    </g>
    <path d="M0 212Q45 183 96 212T193 212T292 212V410Q292 430 272 430H20Q0 430 0 410Z" fill="#173ebd"/>
    <g fill="#fffbed" font-family="Apple SD Gothic Neo,sans-serif" font-size="74" font-weight="900" letter-spacing="-4">
      <text x="22" y="305">밤섬</text>
      <text x="22" y="382">사운드</text>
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
  await sharp(Buffer.from(svg)).png().toFile("assets/cover.png");
  if (process.argv.includes("--cover-only")) return;
  const knot = '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="-300 -300 600 600">'+rings+'</svg>';
  await sharp(Buffer.from(knot),{density:144}).webp({lossless:true}).toFile("assets/routes.webp");
}
render().catch(err => {console.error(err);process.exitCode=1;});
