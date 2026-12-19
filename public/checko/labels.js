/* Label artwork for the "Why Checko" table.
   tagHTML(): the real Checko label, as the five supplied layers (24 x 21.5 mm, 650 x 582 px each).
   holoLabel / qrBarLabel / sealLabel / inkLabel: the four conventional options, drawn in the same 650 x 582 box. */
(function(){
const TAU = Math.PI * 2, f1 = v => Math.round(v * 10) / 10;
const rng = seed => { let h = 2166136261 >>> 0; for (const ch of String(seed)){ h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return (h >>> 0) / 4294967296; }; };
const _F = window.CK_FONTS || {};
const FONT = (_F.display ? _F.display + "," : "Sora,") + (_F.sans ? _F.sans + "," : "Inter,") + "sans-serif", MONO = (_F.mono ? _F.mono + "," : "'IBM Plex Mono',") + "ui-monospace,monospace";

window.CK_LAYERS = [1, 2, 3, 4, 5].map(i => (window.CK_BASE || "") + "img/l" + i + ".png");
window.tagHTML = () => CK_LAYERS.map((s, i) => `<img class="ly l${i + 1}" src="${s}" alt="" draggable="false">`).join("");

const svg = (id, body) => `<svg viewBox="0 0 650 582" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${body}</svg>`;
const paper = (id, tint = "#eef1ee") => `<defs><linearGradient id="${id}pp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="${tint}"/></linearGradient>
  <linearGradient id="${id}gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".38" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".22"/></linearGradient>
  <clipPath id="${id}cp"><rect x="4" y="4" width="642" height="574" rx="40"/></clipPath></defs>
  <rect x="4" y="4" width="642" height="574" rx="40" fill="url(#${id}pp)" stroke="#cfd6d1" stroke-width="2"/>`;
const gloss = id => `<rect x="4" y="4" width="642" height="574" rx="40" fill="url(#${id}gl)" pointer-events="none"/>`;

/* ---------- 1. hologram: iridescent foil seal ---------- */
window.holoLabel = () => {
  const id = "hl", cx = 325, cy = 268, R0 = 212;
  let edge = ""; for (let i = 0; i <= 360; i++){ const a = i / 360 * TAU, rr = R0 + 6 * Math.cos(a * 36); edge += (i ? "L" : "M") + f1(cx + Math.cos(a) * rr) + " " + f1(cy + Math.sin(a) * rr); }
  edge += "Z";
  let wedges = ""; const W = 120;
  for (let i = 0; i < W; i++){ const a0 = i / W * TAU, a1 = (i + 1.05) / W * TAU, hue = (i * 3 * 360 / W + 190) % 360;
    wedges += `<path d="M${cx} ${cy}L${f1(cx + Math.cos(a0) * 260)} ${f1(cy + Math.sin(a0) * 260)}L${f1(cx + Math.cos(a1) * 260)} ${f1(cy + Math.sin(a1) * 260)}Z" fill="hsl(${f1(hue)},80%,74%)"/>`; }
  const rosette = (r0, amp, n, ph, stroke, w, op) => { let p = ""; for (let i = 0; i <= 900; i++){ const a = i / 900 * TAU, rr = r0 + amp * Math.sin(n * a + ph) * Math.cos(a * 3); p += (i ? "L" : "M") + f1(cx + Math.cos(a) * rr) + " " + f1(cy + Math.sin(a) * rr); }
    return `<path d="${p}Z" fill="none" stroke="${stroke}" stroke-width="${w}" opacity="${op}"/>`; };
  let spokes = ""; for (let i = 0; i < 180; i++){ const a = i / 180 * TAU; spokes += `M${f1(cx + Math.cos(a) * 112)} ${f1(cy + Math.sin(a) * 112)}L${f1(cx + Math.cos(a) * 166)} ${f1(cy + Math.sin(a) * 166)}`; }
  let star = ""; for (let i = 0; i < 16; i++){ const a = i / 16 * TAU - Math.PI / 2, rr = i % 2 ? 30 : 66; star += (i ? "L" : "M") + f1(cx + Math.cos(a) * rr) + " " + f1(cy + Math.sin(a) * rr); }
  let dots = ""; for (let i = 0; i < 48; i++){ const a = i / 48 * TAU; dots += `<circle cx="${f1(cx + Math.cos(a) * 186)}" cy="${f1(cy + Math.sin(a) * 186)}" r="2.1"/>`; }
  const txt = "AUTHENTIC · GENUINE · VERIFIED · AUTHENTIC · GENUINE · VERIFIED · ";
  return svg(id, `${paper(id)}
  <defs>
    <clipPath id="${id}s"><path d="${edge}"/></clipPath>
    <linearGradient id="${id}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9fe3f6"/><stop offset=".22" stop-color="#f4b6e6"/><stop offset=".45" stop-color="#fff0a8"/><stop offset=".68" stop-color="#a8f0cb"/><stop offset=".86" stop-color="#b9b3f7"/><stop offset="1" stop-color="#8fd8f2"/></linearGradient>
    <radialGradient id="${id}v" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#55707c" stop-opacity=".32"/></radialGradient>
    <linearGradient id="${id}r" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".3" stop-color="#8fa0aa"/><stop offset=".55" stop-color="#eef3f6"/><stop offset=".8" stop-color="#7f929d"/><stop offset="1" stop-color="#ffffff"/></linearGradient>
    <linearGradient id="${id}h" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <pattern id="${id}g" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><rect width="7" height="1.6" fill="#fff" opacity=".42"/></pattern>
    <filter id="${id}sh" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9"/></filter>
    <path id="${id}t" d="M${cx - 150} ${cy}a150 150 0 1 1 300 0a150 150 0 1 1 -300 0"/>
  </defs>
  <path d="${edge}" transform="translate(5 12)" fill="#0b1f1a" opacity=".28" filter="url(#${id}sh)"/>
  <g clip-path="url(#${id}s)">
    <rect x="0" y="0" width="650" height="582" fill="url(#${id}b)"/>
    <g opacity=".42">${wedges}</g>
    <rect x="0" y="0" width="650" height="582" fill="url(#${id}g)"/>
    <rect x="0" y="0" width="650" height="582" fill="url(#${id}v)"/>
    ${rosette(98, 9, 14, 0, "#ffffff", 1.1, .7)}${rosette(88, 12, 18, 1.2, "#2b4a57", 1, .22)}${rosette(78, 10, 22, .6, "#ffffff", 1, .6)}${rosette(130, 7, 30, .3, "#ffffff", .9, .5)}
    <path d="${spokes}" stroke="#fff" stroke-width=".9" opacity=".4" fill="none"/>
    <circle cx="${cx}" cy="${cy}" r="174" fill="none" stroke="#fff" stroke-width="1.6" opacity=".75"/>
    <circle cx="${cx}" cy="${cy}" r="172" fill="none" stroke="#2b4a57" stroke-width=".8" opacity=".35"/>
    <circle cx="${cx}" cy="${cy}" r="110" fill="none" stroke="#fff" stroke-width="1.4" opacity=".8"/>
    <g fill="#2b4a57" opacity=".5">${dots}</g>
    <text font-family="${MONO}" font-weight="500" font-size="15" letter-spacing="2.6" fill="#1f3a46" opacity=".72"><textPath href="#${id}t">${txt}</textPath></text>
    <circle cx="${cx}" cy="${cy}" r="82" fill="#fff" opacity=".28"/>
    <path d="${star}Z" fill="#fff" opacity=".88" stroke="#2b4a57" stroke-width="1.2"/>
    <circle cx="${cx}" cy="${cy}" r="15" fill="#1f3a46" opacity=".82"/><circle cx="${cx}" cy="${cy}" r="6" fill="#fff"/>
    <g transform="rotate(-28 ${cx} ${cy})"><rect x="${cx - 300}" y="${cy - 40}" width="600" height="80" fill="url(#${id}h)" opacity=".85"/></g>
  </g>
  <path d="${edge}" fill="none" stroke="url(#${id}r)" stroke-width="5"/>
  <path d="${edge}" fill="none" stroke="#fff" stroke-width="1.2" opacity=".8" transform="translate(0 -1.5)"/>
  <text x="325" y="540" text-anchor="middle" font-family="${MONO}" font-weight="500" font-size="17" letter-spacing="4.5" fill="#7b8b84">HOLOGRAM FOIL · LOT 26-0418</text>
  <g stroke="#9aa7b0" stroke-width="2" opacity=".8"><path d="M40 62h24M52 50v24M610 62h-24M598 50v24M40 520h24M52 508v24M610 520h-24M598 508v24"/></g>
  ${gloss(id)}`);
};

/* ---------- 2. QR code & barcode: a printed QR matrix with an EAN-13 strip and serial under it ---------- */
// QR matrix (finders, timing, alignment, random data) as merged black runs, N x N modules of size m from (ox, oy)
function qrMods(seed, N, m, ox, oy){
  const r = rng(seed), M = Array.from({ length: N }, () => Array(N).fill(null));
  const finder = (x0, y0) => { for (let y = -1; y <= 7; y++) for (let x = -1; x <= 7; x++){ const xx = x0 + x, yy = y0 + y; if (xx < 0 || yy < 0 || xx >= N || yy >= N) continue;
    M[yy][xx] = (x < 0 || y < 0 || x > 6 || y > 6) ? 0 : (x === 0 || x === 6 || y === 0 || y === 6 || (x >= 2 && x <= 4 && y >= 2 && y <= 4)) ? 1 : 0; } };
  finder(0, 0); finder(N - 7, 0); finder(0, N - 7);
  for (let i = 8; i < N - 8; i++){ M[6][i] = i % 2 ? 0 : 1; M[i][6] = i % 2 ? 0 : 1; }
  const al = N - 7;
  for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) M[al + dy][al + dx] = (Math.max(Math.abs(dx), Math.abs(dy)) !== 1) ? 1 : 0;
  M[N - 8][8] = 1;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (M[y][x] === null) M[y][x] = r() > .5 ? 1 : 0;
  let mods = "";
  for (let y = 0; y < N; y++){ let x = 0; while (x < N){ if (M[y][x]){ let x2 = x; while (x2 < N && M[y][x2]) x2++; mods += `<rect x="${f1(ox + x * m)}" y="${f1(oy + y * m)}" width="${f1((x2 - x) * m + .3)}" height="${f1(m + .3)}"/>`; x = x2; } else x++; } }
  return mods;
}
// a real EAN-13
const EAN = { L: ["0001101","0011001","0010011","0111101","0100011","0110001","0101111","0111011","0110111","0001011"],
  G: ["0100111","0110011","0011011","0100001","0011101","0111001","0000101","0010001","0001001","0010111"],
  R: ["1110010","1100110","1101100","1000010","1011100","1001110","1010000","1000100","1001000","1110100"],
  P: ["LLLLLL","LLGLGG","LLGGLG","LLGGGL","LGLLGG","LGGLLG","LGGGLL","LGLGLG","LGLGGL","LGGLGL"] };
function ean13(d12){ let s = 0; for (let i = 0; i < 12; i++) s += (+d12[i]) * (i % 2 ? 3 : 1);
  const d = d12 + ((10 - s % 10) % 10), par = EAN.P[+d[0]]; let bits = "101";
  for (let i = 1; i <= 6; i++) bits += EAN[par[i - 1]][+d[i]];
  bits += "01010"; for (let i = 7; i <= 12; i++) bits += EAN.R[+d[i]];
  return { bits: bits + "101", d }; }
// bars (guards run g longer) and the human-readable digits under them
function eanBars(d12, mw, x0, yT, yB, g, fs){
  const { bits, d } = ean13(d12); let bars = "", i = 0;
  while (i < 95){ if (bits[i] === "1"){ let j = i; while (j < 95 && bits[j] === "1") j++;
      const guard = i < 3 || (i >= 45 && i < 50) || i >= 92, h = (yB - yT) + (guard ? g : 0);
      bars += `<rect x="${f1(x0 + i * mw)}" y="${yT}" width="${f1((j - i) * mw)}" height="${h}"/>`; i = j; } else i++; }
  const ty = yB + g + fs * .1;
  let digs = `<text x="${f1(x0 - fs * .9)}" y="${f1(ty)}" text-anchor="middle">${d[0]}</text>`;
  for (let k = 1; k <= 6; k++) digs += `<text x="${f1(x0 + (3 + (k - 1) * 7 + 3.5) * mw)}" y="${f1(ty)}" text-anchor="middle">${d[k]}</text>`;
  for (let k = 7; k <= 12; k++) digs += `<text x="${f1(x0 + (50 + (k - 7) * 7 + 3.5) * mw)}" y="${f1(ty)}" text-anchor="middle">${d[k]}</text>`;
  return `<g fill="#101614">${bars}</g><g font-family="${MONO}" font-weight="500" font-size="${fs}" fill="#101614" letter-spacing="1">${digs}</g>`;
}
window.qrBarLabel = () => {
  const id = "qb", N = 25, m = 11.6, qs = N * m, ox = 325 - qs / 2, oy = 34, L = 34, pad = 14;
  const qx = ox - pad, qy = oy - pad, qw = qs + pad * 2;
  const br = (x, y, dx, dy) => `M${f1(x)} ${f1(y + dy * L)}V${f1(y)}H${f1(x + dx * L)}`;
  const mw = 5.7, x0 = 325 - 95 * mw / 2 + 10, yT = 362, yB = 462;
  return svg(id, `${paper(id)}
  <g fill="#101614" shape-rendering="crispEdges">${qrMods("qr-label", N, m, ox, oy)}</g>
  <g fill="none" stroke="#101614" stroke-width="7" stroke-linecap="round" stroke-linejoin="round">${br(qx, qy, 1, 1)}${br(qx + qw, qy, -1, 1)}${br(qx, qy + qw, 1, -1)}${br(qx + qw, qy + qw, -1, -1)}</g>
  <g shape-rendering="crispEdges">${eanBars("890123456789", mw, x0, yT, yB, 18, 25)}</g>
  <text x="44" y="556" font-family="${MONO}" font-weight="500" font-size="19" letter-spacing="2.5" fill="#101614">SN 0042-1187</text>
  <text x="606" y="556" text-anchor="end" font-family="${MONO}" font-size="16" letter-spacing="2.5" fill="#7b8b84">BATCH B-26118</text>
  ${gloss(id)}`);
};

/* ---------- 3. tamper seal: VOID label with a peeled corner ---------- */
window.sealLabel = () => {
  const id = "vd", A = [472, 578], B = [646, 410], P = [646, 578], Q = [A[0] + B[0] - P[0], A[1] + B[1] - P[1]];
  let chev = ""; for (let k = 0; k < 15; k++){ chev += `M${40 + k * 40} 52l14 11l-14 11M${40 + k * 40} 508l14 11l-14 11`; }
  return svg(id, `${paper(id, "#fbeef1")}
  <defs>
    <pattern id="${id}l" width="9" height="9" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="9" height="1.3" fill="#c2465f" opacity=".2"/></pattern>
    <pattern id="${id}v" width="104" height="52" patternUnits="userSpaceOnUse" patternTransform="rotate(-16)"><text x="6" y="36" font-family="${FONT}" font-weight="700" font-size="32" letter-spacing="4" fill="#9b2c45" opacity=".62">VOID</text><text x="58" y="12" font-family="${FONT}" font-weight="700" font-size="14" letter-spacing="3" fill="#9b2c45" opacity=".3">VOID</text></pattern>
    <linearGradient id="${id}f" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfd6d1"/><stop offset=".25" stop-color="#f8faf9"/><stop offset=".8" stop-color="#ffffff"/><stop offset="1" stop-color="#e3e8e5"/></linearGradient>
    <linearGradient id="${id}d" gradientUnits="userSpaceOnUse" x1="${f1((A[0] + B[0]) / 2)}" y1="${f1((A[1] + B[1]) / 2)}" x2="${f1((A[0] + B[0]) / 2 - 46)}" y2="${f1((A[1] + B[1]) / 2 - 46)}"><stop offset="0" stop-color="#0b1f1a" stop-opacity=".38"/><stop offset="1" stop-color="#0b1f1a" stop-opacity="0"/></linearGradient>
    <filter id="${id}b" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6"/></filter>
  </defs>
  <g clip-path="url(#${id}cp)">
    <rect width="650" height="582" fill="url(#${id}l)"/>
    <path d="${chev}" fill="none" stroke="#c2465f" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".5"/>
    <rect x="40" y="120" width="570" height="330" rx="22" fill="#fff" stroke="#c2465f" stroke-width="3"/>
    <rect x="52" y="132" width="546" height="306" rx="14" fill="none" stroke="#c2465f" stroke-width="1.2" stroke-dasharray="3 5" opacity=".7"/>
    <text x="325" y="232" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="58" letter-spacing="6" fill="#7a1f35">TAMPER</text>
    <text x="325" y="300" text-anchor="middle" font-family="${FONT}" font-weight="700" font-size="58" letter-spacing="6" fill="#c2465f">EVIDENT</text>
    <path d="M110 330H540" stroke="#c2465f" stroke-width="2"/>
    <text x="325" y="372" text-anchor="middle" font-family="${MONO}" font-weight="500" font-size="23" letter-spacing="3.4" fill="#9b2c45">DO NOT ACCEPT IF BROKEN</text>
    <text x="110" y="414" font-family="${MONO}" font-size="16" letter-spacing="3.5" fill="#9b2c45" opacity=".8">VOID IF REMOVED · № 0042118</text>
    <path d="M168 20l16 28l-16 28l16 28l-16 28l16 28l-16 28M168 458l16 28l-16 28l16 28M470 20l-16 28l16 28l-16 28l16 28l-16 28l16 28M470 458l-16 28l16 28l-16 28l16 28" fill="none" stroke="#7a1f35" stroke-width="2.4" stroke-dasharray="9 6" opacity=".6"/>
    <path d="M${A[0]} ${A[1]}L${B[0]} ${B[1]}L${P[0]} ${P[1]}Z" fill="#e9eceb"/>
    <path d="M${A[0]} ${A[1]}L${B[0]} ${B[1]}L${P[0]} ${P[1]}Z" fill="url(#${id}v)"/>
    <path d="M${A[0] + 20} ${A[1]}L${B[0]} ${B[1] + 20}" stroke="#0b1f1a" stroke-width="20" opacity=".2" filter="url(#${id}b)" transform="translate(-2 4)"/>
    <path d="M${A[0]} ${A[1]}L${B[0]} ${B[1]}L${Q[0]} ${Q[1]}Z" fill="url(#${id}f)" stroke="#cfd6d1" stroke-width="1.5"/>
    <path d="M${A[0]} ${A[1]}L${B[0]} ${B[1]}L${Q[0]} ${Q[1]}Z" fill="url(#${id}d)"/>
    <path d="M${f1(Q[0] + 22)} ${f1(Q[1] + 14)}L${f1(Q[0] + 14)} ${f1(Q[1] + 70)}" stroke="#fff" stroke-width="3" opacity=".8" stroke-linecap="round"/>
    <path d="M${A[0]} ${A[1]}L${B[0]} ${B[1]}" stroke="#7b8b84" stroke-width="1.6"/>
  </g>
  ${gloss(id)}`);
};
/* ---------- 5. invisible ink: a plain printed label carrying a covert UV print (class "uv": faint face-on, glows violet on tilt) ---------- */
window.inkLabel = () => {
  const id = "uv", cx = 325, cy = 318;
  const rosette = (r0, amp, n, ph, w) => { let p = ""; for (let i = 0; i <= 720; i++){ const a = i / 720 * TAU, rr = r0 + amp * Math.sin(n * a + ph); p += (i ? "L" : "M") + f1(cx + Math.cos(a) * rr) + " " + f1(cy + Math.sin(a) * rr * .78); }
    return `<path d="${p}Z" fill="none" stroke="#b69cff" stroke-width="${w}"/>`; };
  let micro = ""; for (let k = 0; k < 9; k++) micro += `<text x="${k % 2 ? 26 : -40}" y="${176 + k * 34}" font-family="${MONO}" font-weight="500" font-size="15" letter-spacing="5">GENUINE · GENUINE · GENUINE · GENUINE · GENUINE · GENUINE ·</text>`;
  return svg(id, `${paper(id, "#f3f1ec")}
  <defs>
    <filter id="${id}gw" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <radialGradient id="${id}bg" cx=".5" cy=".55" r=".6"><stop offset="0" stop-color="#7c4dff" stop-opacity=".28"/><stop offset="1" stop-color="#7c4dff" stop-opacity="0"/></radialGradient>
  </defs>
  <text x="44" y="88" font-family="${FONT}" font-weight="600" font-size="38" letter-spacing="1" fill="#101614">PURE COLD-PRESSED OIL</text>
  <text x="44" y="126" font-family="${MONO}" font-size="19" letter-spacing="3" fill="#44544d">500 ML · BATCH S-2611</text>
  <path d="M44 146H606" stroke="#101614" stroke-width="2.5"/>
  <g clip-path="url(#${id}cp)">
    <g class="uv" filter="url(#${id}gw)">
      <rect x="4" y="150" width="642" height="340" fill="url(#${id}bg)"/>
      <g fill="#a78bfa" opacity=".55">${micro}</g>
      ${rosette(190, 14, 22, 0, 2)}${rosette(168, 12, 30, .8, 1.6)}${rosette(140, 10, 18, 1.6, 1.6)}
      <circle cx="${cx}" cy="${cy}" r="70" fill="none" stroke="#c4b5fd" stroke-width="5"/>
      <path d="M${cx - 34} ${cy + 2}l24 24l46 -52" fill="none" stroke="#ddd6fe" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
    </g>
  </g>
  <path d="M44 500H606" stroke="#cfd6d1" stroke-width="1.5" stroke-dasharray="6 6"/>
  <text x="44" y="550" font-family="${MONO}" font-weight="500" font-size="18" letter-spacing="2.5" fill="#7b8b84">UV SECURITY PRINT · 365 NM</text>
  ${gloss(id)}`);
};
})();
