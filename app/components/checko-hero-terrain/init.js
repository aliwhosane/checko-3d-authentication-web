/* Checko hero animation. initTerrainHero(root, { logo }) starts it on the .tk-hero element and returns a cleanup function. */
export function initTerrainHero(root, opts = {}) {
  const q = s => s.replace(/#([a-z0-9-]+)/g, '[data-ck="$1"]');
    const $ = s => root.querySelector(q(s)), $$ = s => [...root.querySelectorAll(q(s))];
    const offs = []; let raf = 0, dead = false;
    const on = (t, ev, fn, o) => { t.addEventListener(ev, fn, o); offs.push(() => t.removeEventListener(ev, fn, o)); };
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const motion = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const LOGO = opts.logo || "/checko-logo.png";

  /* ---------- the Checko label (SVG) ---------- */
  function checkoTag(seed, serial){
    let h = 2166136261 >>> 0; for (const ch of seed){ h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
    const r = () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return (h >>> 0) / 4294967296; };
    const f = v => v.toFixed(1), LA = 479 / 139, id = "ct" + Math.floor(r() * 1e6).toString(36);
    let maze = "";
    for (let i = 0; i < 190; i++){
      const side = r(), t = r(); let x, y;
      if (side < .3){ x = 30 + t * 202; y = 30 + r() * 20; }
      else if (side < .6){ x = 30 + t * 202; y = 420 + r() * 20; }
      else if (side < .8){ x = 30 + r() * 20; y = 30 + t * 410; }
      else { x = 212 + r() * 20; y = 30 + t * 410; }
      const a = r() * Math.PI * 2, L = 8 + r() * 16, b = a + (r() - .5) * 2.4;
      maze += `<path d="M${f(x)} ${f(y)} q${f(Math.cos(a)*L)} ${f(Math.sin(a)*L)} ${f(Math.cos(a)*L+Math.cos(b)*L)} ${f(Math.sin(a)*L+Math.sin(b)*L)}" stroke-width="${f(3.5+r()*4)}"/>`;
    }
    let cells = "";
    for (let i = 0; i < 175; i++){
      const cx = 94 + r() * 74, cy = 60 + r() * 350, rx = 3.5 + r() * 7, ry = 3 + r() * 6, rot = r() * 180;
      cells += `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" transform="rotate(${f(rot)} ${f(cx)} ${f(cy)})"/>`;
    }
    let qr = ""; const Q = 21, S = 7;
    const finder = (x, y) => (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
    for (let y = 0; y < Q; y++) for (let x = 0; x < Q; x++){
      let on;
      if (finder(x, y)){ const fx = x > 13 ? x - 14 : x, fy = y > 13 ? y - 14 : y; on = fx === 0 || fx === 6 || fy === 0 || fy === 6 || (fx > 1 && fx < 5 && fy > 1 && fy < 5); }
      else on = r() > .52;
      if (on) qr += `<rect x="${290 + x * S}" y="${118 + y * S}" width="${S + .3}" height="${S + .3}"/>`;
    }
    const ghost = `<rect class="ghost" x="26" y="26" width="210" height="418" rx="10" fill="rgba(169,203,189,.06)" stroke="rgba(169,203,189,.6)" stroke-width="2.5"/>`;
    const svg = (body, cls) => `<svg class="ly ${cls}" viewBox="0 0 520 470" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
    // the card and its print stay flat; only the ink section (frame, pattern, words, seal) lifts apart
    return [
      svg(`<rect x="5" y="5" width="510" height="460" rx="28" fill="#FFFFFF" stroke="#0b1f1a" stroke-width="7"/>
        <rect x="16" y="16" width="488" height="438" rx="20" fill="none" stroke="#cfd6d1" stroke-width="1.5" stroke-dasharray="5 5"/>
        <image href="${LOGO}" x="258" y="30" width="226" height="${f(226 / LA)}"/>
        <g fill="#0b1f1a">${qr}</g>
        <text x="262" y="336" font-family="Arial, Helvetica, sans-serif" font-size="45" fill="#0b1f1a" letter-spacing="1">${serial}</text>
        <text font-family="Arial, Helvetica, sans-serif" font-size="21" font-weight="700" fill="#0b1f1a"><tspan x="262" y="386">VERIFY USING</tspan><tspan x="262" y="412">“CHECKO” APP</tspan></text>
        <path d="M452 368 L500 392 L452 416 Z" fill="#0b1f1a"/>`, "base"),
      svg(`${ghost}<defs><clipPath id="${id}b"><path d="M30 30 H232 V440 H30 Z M50 50 V420 H212 V50 Z" clip-rule="evenodd"/></clipPath></defs>
        <path d="M30 36 a6 6 0 0 1 6 -6 H226 a6 6 0 0 1 6 6 V434 a6 6 0 0 1 -6 6 H36 a6 6 0 0 1 -6 -6 Z M50 50 V420 H212 V50 Z" fill="#0b1f1a" fill-rule="evenodd"/>
        <g clip-path="url(#${id}b)" fill="none" stroke="#FFFFFF" stroke-linecap="round">${maze}</g>`, "frame"),
      svg(`${ghost}<text transform="translate(76 300) rotate(-90)" font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="700" fill="#0b1f1a">checko</text>
        <text transform="translate(200 330) rotate(-90)" font-family="Arial, Helvetica, sans-serif" font-size="30" font-weight="700" letter-spacing="3" fill="#0b1f1a">VERIFY</text>`, "words"),
      svg(`${ghost}<defs><clipPath id="${id}w"><rect x="92" y="58" width="78" height="354" rx="4"/></clipPath></defs>
        <rect x="92" y="58" width="78" height="354" rx="4" fill="#0b1f1a"/>
        <g clip-path="url(#${id}w)"><g fill="#FFFFFF">${cells}</g></g>`, "pattern"),
      svg(`${ghost}<rect x="88" y="54" width="86" height="362" rx="6" fill="none" stroke="#4eab47" stroke-width="4"/>`, "seal")
    ].join("");
  }
  $("#tag").innerHTML = checkoTag("checko-hero", "A0000001");
  const layers = $$("#tag .ly");

  /* ---------- relief: the label's 3D window up close, in Checko greens ---------- */
  const Relief = (() => {
    const cv = $("#relief"), ctx = cv.getContext("2d");
    let T = 0, W = 0, H = 0, dpr = 1, NX = 0, NY = 0, FW = 2.4, FH = 1.35, hA, PX, PY, BX, BY, HV;
    function rng(seed){ let a = 0; for (const c of seed) a = Math.imul(a ^ c.charCodeAt(0), 2654435761); return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
    function field(seed){
      const r = rng(seed), a = new Float32Array(NX * NY), k = NX / 150, n = Math.round(NX * NY / 21);
      for (let b = 0; b < n; b++){
        const cx = r() * NX, cy = r() * NY, rx = (1.1 + r() * 3.3) * k, ry = (1 + r() * 2.6) * k, th = r() * Math.PI, hh = .4 + r() * .8;
        const c = Math.cos(th), s = Math.sin(th), R = Math.max(rx, ry) * 2.7;
        const y0 = Math.max(0, cy - R | 0), y1 = Math.min(NY, cy + R + 1 | 0), x0 = Math.max(0, cx - R | 0), x1 = Math.min(NX, cx + R + 1 | 0);
        for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++){
          const dx = x - cx, dy = y - cy, u = (dx * c + dy * s) / rx, v = (-dx * s + dy * c) / ry, d = u * u + v * v;
          if (d < 7) a[y * NX + x] += hh * Math.exp(-d);
        }
      }
      for (let i = 0; i < a.length; i++){ let h = 1 - Math.exp(-a[i] * 1.3); h = Math.pow(h, 1.4) + (r() - .5) * .02; a[i] = Math.max(0, h); }
      return a;
    }
    function size(w, h){
      dpr = Math.min(devicePixelRatio || 1, 1.75);
      W = Math.round(w * dpr); H = Math.round(h * dpr); cv.width = W; cv.height = H;
      FW = 2.4; FH = FW * clamp(h / w, .5, 1.6);
      NX = w > 900 ? 140 : 90; NY = Math.round(NX * FH / FW);
      hA = field("checko-A0000001");
      // the point the camera dives into: the emptiest valley near the middle
      let best = 9; T = 0;
      for (let j = Math.round(NY * .4); j < NY * .6; j++) for (let i = Math.round(NX * .42); i < NX * .58; i++){
        let m = 0; for (let dj = -2; dj <= 2; dj++) for (let di = -2; di <= 2; di++) m += hA[(j + dj) * NX + i + di];
        if (m < best){ best = m; T = j * NX + i; }
      }
      const N = NX * NY;
      PX = new Float32Array(N); PY = new Float32Array(N); BX = new Float32Array(N); BY = new Float32Array(N); HV = new Float32Array(N);
    }
    function draw(st){
      const c = ctx, w = W, h = H;
      c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, w, h);
      const ct = Math.cos(st.tilt), sn = Math.sin(st.tilt), cyw = Math.cos(st.yaw), syw = Math.sin(st.yaw);
      const F = 3.2, S = w / FW * st.zoom, ox = w / 2, oy = h * (.5 + st.lift), amp = .14 * st.amp;
      const sx = FW / (NX - 1), sy = FH / (NY - 1), spacing = sx * S;
      for (let j = 0; j < NY; j++){
        const y = j * sy - FH / 2;
        for (let i = 0; i < NX; i++){
          const k = j * NX + i, x = i * sx - FW / 2, hv = hA[k], z = hv * amp;
          const x1 = x * cyw - y * syw, y1 = x * syw + y * cyw;
          const d = -y1 * sn - z * ct, s = F / (F + d);
          PX[k] = ox + x1 * s * S; PY[k] = oy + (y1 * ct - z * sn) * s * S; HV[k] = hv;
          const db = -y1 * sn + .02 * ct, sb = F / (F + db);
          BX[k] = ox + x1 * sb * S; BY[k] = oy + (y1 * ct + .02 * sn) * sb * S;
        }
      }
      const lineA = clamp((st.tilt - .1) / .5), lw = Math.max(1, dpr * .9);
      // dive: scale the whole field about the target dot until that dot covers the screen
      const f = st.focus || 0, Z = Math.pow(60, f);
      const cc = ease(clamp(f * 1.6)), tx = PX[T], ty = PY[T];
      const ox2 = lerp(tx, w / 2, cc), oy2 = lerp(ty, h / 2, cc);
      c.setTransform(Z, 0, 0, Z, ox2 - tx * Z, oy2 - ty * Z);
      const others = 1 - seg(f, .35, .85);
      for (let j = 0; j < NY; j++){
        const near = j / (NY - 1), o = j * NX;
        if (lineA > .01){
          // occlude what is behind with the ground colour, then the contour line in sage
          c.beginPath(); c.moveTo(PX[o], PY[o]);
          for (let i = 1; i < NX; i++) c.lineTo(PX[o + i], PY[o + i]);
          for (let i = NX - 1; i >= 0; i--) c.lineTo(BX[o + i], BY[o + i]);
          c.closePath();
          c.fillStyle = `rgba(${Math.round(lerp(11, 13, near))},${Math.round(lerp(36, 64, near))},${Math.round(lerp(29, 46, near))},${(lineA * .96).toFixed(3)})`; c.fill();
          c.beginPath(); c.moveTo(PX[o], PY[o]);
          for (let i = 1; i < NX; i++) c.lineTo(PX[o + i], PY[o + i]);
          c.strokeStyle = `rgba(169,203,189,${(lineA * (.18 + .5 * near)).toFixed(3)})`;
          c.lineWidth = lw; c.stroke();
        }
        if (others <= 0) continue;
        for (let i = 0; i < NX; i++){
          const k = o + i, hv = HV[k], r = spacing * (.05 + .32 * hv);
          if (r < .35) continue;
          if (f > 0){ const qx = (PX[k] - tx) * Z + ox2, qy = (PY[k] - ty) * Z + oy2, rr = r * Z; if (qx < -rr || qy < -rr || qx > w + rr || qy > h + rr) continue; }
          // higher = brighter: deep evergreen valleys, ivory peaks
          const t = hv;
          c.fillStyle = `rgba(${Math.round(lerp(120, 247, t))},${Math.round(lerp(170, 245, t))},${Math.round(lerp(150, 240, t))},${(lerp(.28, .82, t) * lerp(1, .85, lineA) * others).toFixed(3)})`;
          c.fillRect(PX[k] - r, PY[k] - r, r * 2, r * 2);
        }
      }
      if (st.scan >= 0 && st.scan <= 1){
        const i0 = Math.round(st.scan * (NX - 1));
        c.save(); c.shadowColor = "rgba(78,171,71,.95)"; c.shadowBlur = 16 * dpr;
        c.strokeStyle = "#4eab47"; c.lineWidth = 3 * dpr; c.lineJoin = "round"; c.beginPath();
        for (let j = 0; j < NY; j++){ const k = j * NX + i0; j ? c.lineTo(PX[k], PY[k] - 2 * dpr) : c.moveTo(PX[k], PY[k] - 2 * dpr); }
        c.stroke(); c.restore();
      }
    }
    return { cv, size, draw };
  })();

  /* ---------- copy: words for scrubbing, chars for the headline ---------- */
  const lines = $$(".line").map(el => {
    const words = el.textContent.split(" ");
    el.innerHTML = words.map(w => `<span class="w">${[...w].map(ch => `<i>${ch}</i>`).join("")}</span>`).join(" ");
    return { el, a: +el.dataset.a, b: +el.dataset.b, chars: [...el.querySelectorAll("i")] };
  });
  (() => {
    const h1 = $("#h1"); let n = 0;
    h1.innerHTML = h1.textContent.split(" ").map(w => `<span class="wd">${[...w].map(ch => `<span class="ch" style="transition-delay:${(n++ * 18)}ms">${ch}</span>`).join("")}</span>`).join(" ");
  })();

  /* ---------- mouse tilt on the resting label ---------- */
  const tilt = $("#tagtilt"); let tiltOn = false;
  on(window, "pointermove", e => {
    if (!motion || !tiltOn) return;
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    tilt.style.transform = `perspective(1100px) rotateY(${x * 18}deg) rotateX(${-y * 14}deg)`;
    tilt.style.setProperty("--mx", `${50 + x * 90}%`); tilt.style.setProperty("--my", `${40 + y * 80}%`);
  }, { passive: true });

  /* ---------- layout + loop ---------- */
  const hero = root, stage = $("#stage"), tagzoom = $("#tagzoom"), tagbox = $("#tagbox"), copy = $("#copy");
  const hud = $("#hud"), cue = $("#cue"), vig = $("#vig"), hudView = $("#hud-view"), hudChip = $("#hud-chip");
  const railI = $$("#rail i");
  let vh = innerHeight, card = { dx: 0, dy: 0, sx: 10, sy: 10 }, sm = 0, force = true;

  function layout(){
    vh = innerHeight;
    Relief.size(stage.clientWidth, stage.clientHeight);
    const prev = tagzoom.style.transform; tagzoom.style.transform = "none";
    const b = tagbox.getBoundingClientRect(), r = stage.getBoundingClientRect();
    tagzoom.style.transform = prev;
    // the card starts as the dot did at the end of the dive: a square a little wider than the screen's diagonal
    const S0 = Math.hypot(r.width, r.height) * 1.1;
    card = { dx: r.width / 2 - (b.left - r.left + b.width / 2), dy: r.height / 2 - (b.top - r.top + b.height / 2), sx: S0 / b.width, sy: S0 / b.height };
    force = true;
  }
  function progress(){
    const r = hero.getBoundingClientRect(), total = r.height - vh;
    return total > 0 ? clamp(-r.top / total) : 0;
  }

  /* P runs 0 → 1 down the scroll:
     0–.47   inside the label: the relief at an angle, then flattening to a top view, with the page's two lines
     .47–.60 the camera dives into an empty valley; the dots fly past and leave only the green
     .58–.70 the label comes forward out of that space with its ink section lifted apart in layers
     .70–.82 the layers close into one solid label
     .80–1   the headline writes in beside the label; the label answers the mouse */
  function render(P, now){
    const dive = seg(P, .47, .6), handed = P >= .6;
    Relief.cv.style.opacity = String(1 - seg(P, .55, .6));
    vig.style.opacity = String(1 - seg(P, .47, .55));
    if (!handed){
      const flat = ease(seg(P, .22, .44));
      const idle = motion ? Math.sin(now * .00025) * .05 * (1 - dive) : 0;
      Relief.draw({
        tilt: lerp(1.08, 0, flat),
        yaw: .18 - Math.min(P, .47) * .5 + idle,
        amp: 1,
        zoom: lerp(1.22, 1.0, flat),
        lift: .17 * (1 - flat),
        focus: dive,
        scan: P > .06 && P < .2 ? seg(P, .07, .19) : -1
      });
    }
    // the label: comes forward out of the green with its ink section lifted apart in layers, then closes into one solid label
    const ct = 1 - Math.pow(1 - seg(P, .58, .7), 3);            // travel forward
    const sc = lerp(.22, 1, ct);
    tagzoom.style.transform = `translate3d(${(card.dx * (1 - ct) * .5).toFixed(1)}px, ${(card.dy * (1 - ct) * .5).toFixed(1)}px, 0) scale(${sc.toFixed(4)})`;
    const fadeIn = seg(P, .58, .65);
    const close = ease(seg(P, .7, .82));                        // 0 = exploded, 1 = solid
    const k = 1 - close, W = tagbox.clientWidth;
    const rx = 56 * k, rz = -26 * k, spin = motion ? Math.sin(now * .0006) * 4 * k : 0;
    $("#tag").style.transform = `translateY(${(k * 14).toFixed(2)}%) rotateX(${rx.toFixed(2)}deg) rotateZ(${(rz + spin).toFixed(2)}deg)`;
    $("#tag").style.setProperty("--k", (k * k).toFixed(3));
    layers.forEach((el, i) => {
      // each layer lands in turn, top layers last
      const li = ease(clamp((close - i * .08) / (1 - .32)));
      const gap = W * .16 * (1 - li);
      el.style.transform = `translateZ(${(i * gap).toFixed(1)}px)`;      // the card (i = 0) stays put
      el.style.opacity = fadeIn.toFixed(3);
    });
    $(".shine").style.opacity = String(close);
    tiltOn = P > .84;
    if (!tiltOn) tilt.style.transform = "none";
    // headline
    const cIn = seg(P, .8, .88);
    copy.style.opacity = cIn.toFixed(3);
    copy.classList.toggle("in", P > .81 || !motion);
    // lines over the relief, word by word
    lines.forEach(l => {
      const inA = seg(P, l.a - (l.a === 0 ? 1 : .02), l.a + (l.a === 0 ? 0 : .02)), outB = 1 - seg(P, l.b - .03, l.b);
      const o = Math.min(l.a === 0 ? 1 : inA, outB);
      l.el.style.opacity = o.toFixed(3);
      l.el.style.transform = `translateY(calc(-50% + ${(((1 - inA) * 30) - (1 - outB) * 30).toFixed(1)}px))`;
      l.el.style.filter = o < 1 ? `blur(${((1 - o) * 8).toFixed(1)}px)` : "none";
      const prog = l.a === 0 ? 1 : seg(P, l.a, l.a + (l.b - l.a) * .55);
      const on = Math.round(prog * l.chars.length);
      l.chars.forEach((c, i) => c.classList.toggle("on", i < on || !motion));
    });
    $("#scrim").style.opacity = String(1 - seg(P, .44, .49));
    // HUD + cue + rail
    hud.style.opacity = String(1 - seg(P, .44, .5));
    cue.style.opacity = String(1 - seg(P, .02, .08));
    hudView.textContent = P < .34 ? "View · at an angle" : "View · from above";
    const chip = P > .06 && P < .2 ? "Reading the relief" : P < .34 ? "Raised 3D pattern" : "Random · never repeats";
    if (hudChip.dataset.k !== chip){ hudChip.lastElementChild.textContent = chip; hudChip.dataset.k = chip; }
    railI[0].style.transform = `scaleY(${seg(P, 0, .27)})`;
    railI[1].style.transform = `scaleY(${seg(P, .29, .47)})`;
    railI[2].style.transform = `scaleY(${seg(P, .47, .86)})`;
  }

  function frame(now){
    if (dead) return;
    raf = requestAnimationFrame(frame);
    const t = motion ? progress() : 1;
    const moved = Math.abs(t - sm) > 1e-4;
    sm = lerp(sm, t, motion ? .14 : 1);
    if (moved || force || (motion && sm < .47)) { render(sm, now); force = false; }
  }
  on(window, "resize", () => { clearTimeout(layout.t); layout.t = setTimeout(layout, 120); });
  layout();
  raf = requestAnimationFrame(frame);
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(() => { if (!dead) layout(); });
  return () => { dead = true; cancelAnimationFrame(raf); clearTimeout(layout.t); offs.forEach(f => f()); };
}
