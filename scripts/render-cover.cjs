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
  <rect width="1280" height="640" fill="#ff552b"/>
  <g fill="#101012" font-family="Arial,sans-serif" font-weight="bold">
    <circle cx="78" cy="78" r="8" fill="#171612"/>
    <text x="102" y="86" font-size="24">GPT-6.3 Astra  ×  GPT-6.2 Sol</text>
    <g font-family="Arial Black,Arial,sans-serif" font-size="126" letter-spacing="-7" font-weight="900">
      <text x="59" y="234">Codex</text>
      <text x="59" y="361">Agent Kit<tspan fill="#fffbed">.</tspan></text>
    </g>
    <text x="69" y="462" font-family="Apple SD Gothic Neo,sans-serif" font-size="42" letter-spacing="-1">한 줄 넣고, 결과 뽑기.</text>
    <rect y="555" width="1280" height="85" fill="#171612"/>
    <g fill="white" font-size="26" text-anchor="middle">
      <text x="160" y="607">122 Skills</text><text x="480" y="607">3 Agents</text>
      <text x="800" y="607">${total} Routes</text><text x="1120" y="607">20 Skill Reads</text>
    </g>
  </g>
</svg>`;
const stock = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="510">
  <defs>
    <linearGradient id="feed" x2="0" y2="1">
      <stop stop-color="#847c6c"/><stop offset=".09" stop-color="#fffdf4"/>
    </linearGradient>
    <pattern id="bar" width="29" height="25" patternUnits="userSpaceOnUse">
      <path d="M0 0h3v25H0zM6 0h1v25H6zM9 0h6v25H9zM18 0h3v25H18zM24 0h2v25H24z"/>
    </pattern>
  </defs>
  <g font-family="Menlo,monospace" font-weight="bold" font-size="14" fill="#141310">
    <text x="118" y="146" fill="#dfffac" text-anchor="middle">01 / 03</text>
    <path fill="url(#feed)" d="M76 202h328v282${"l-4 4 -4 -4".repeat(41)}Z"/>
    <text x="96" y="234">CODEX AGENT KIT</text><text x="384" y="234" text-anchor="end">Nº 001</text>
    <path d="M96 241h288" stroke="black" stroke-width="2"/>
    <text x="240" y="383" text-anchor="middle" font-family="Apple SD Gothic Neo,sans-serif" font-weight="900" font-size="37">밤섬 사운드</text>
    <text x="240" y="412" text-anchor="middle" fill="#1338ad">frontend-design × verifier</text>
    <path d="M96 427h288" stroke="black" stroke-dasharray="4 3"/>
    <rect fill="url(#bar)" x="96" y="440" width="288" height="25"/>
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
  const pad = await sharp("assets/printer.webp").resize(480).png().toBuffer();
  const art = await sharp("assets/bamseom.svg").resize(170).png().toBuffer();
  const print = await sharp({create:{width:480,height:510,channels:4,background:"#0000"}})
    .composite([{input:pad,left:0,top:0},{input:Buffer.from(stock),left:0,top:0},
      {input:art,left:155,top:247}]).png().toBuffer();
  const angled = await sharp(print).rotate(-9,{background:"#0000"}).png().toBuffer();
  const machine = await sharp(angled).resize({height:540}).png().toBuffer();
  const shadow = await sharp(machine).blur(10).linear([0,0,0,.34],[65,20,0,0]).png().toBuffer();
  await sharp(Buffer.from(svg)).composite([{input:shadow,left:692,top:27},
    {input:machine,left:690,top:10}]).png().toFile("assets/cover.png");
  if (process.argv.includes("--cover-only")) return;
  const knot = '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" viewBox="-300 -300 600 600">'+rings+'</svg>';
  await sharp(Buffer.from(knot),{density:144}).webp({lossless:true}).toFile("assets/routes.webp");
}
render().catch(err => {console.error(err);process.exitCode=1;});
