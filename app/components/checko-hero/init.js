/* Checko hero: waves to label, on the brand depth gradient. Plain JavaScript, no dependencies.
   initCheckoHero(root, { assetBase }) wires up one hero inside `root` (the .ck-hero element)
   and returns a cleanup function that removes every listener and stops the animation loop. */

export default function initCheckoHero(root, { assetBase = "/checko-hero", shade = .68 } = {}) {
  const $ = s => root.querySelector(`[data-ck="${s}"]`);
  const $$ = s => [...root.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const motion = !matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- the exact Checko label, as five layers: Layer 1 (card) at the bottom, Layer 5 (3D pattern) on top ---------- */
  const tagEl = $("tag");
  tagEl.innerHTML =
    [1, 2, 3, 4, 5].map(n => n === 1
      ? `<img class="ck-ly ck-base" src="${assetBase}/layer-1.png" alt="" data-layer="1">`
      : `<div class="ck-ly ck-lyw" data-layer="${n}"><div class="ck-plate"></div><img src="${assetBase}/layer-${n}.png" alt=""></div>`
    ).join("") +
    `<img class="ck-full" src="${assetBase}/checko-label.webp" alt="Checko label A0000001">`;
  const layers = $$(".ck-ly");
  const fullEl = root.querySelector(".ck-full"), shine = $("shine");

  /* ---------- the waves: a seeded relief drawn as rows of curved lines ---------- */
  const Relief = (() => {
    const cv = $("relief"), ctx = cv.getContext("2d");
    const OV = 1.5; // the relief is drawn this much larger than the screen, so its edges never show
    let T = 0, W = 0, H = 0, dpr = 1, NX = 0, NY = 0, FW = 2.4, FH = 1.35, hA, PX, PY, BX, BY;
    function rng(seed) { let a = 0; for (const c of seed) a = Math.imul(a ^ c.charCodeAt(0), 2654435761); return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
    function field(seed) {
      const r = rng(seed), a = new Float32Array(NX * NY), k = NX / (150 * OV), n = Math.round(NX * NY / 34);
      for (let b = 0; b < n; b++) {
        const cx = r() * NX, cy = r() * NY, rx = (1.8 + r() * 3.6) * k, ry = (1.6 + r() * 3.0) * k, th = r() * Math.PI, hh = .4 + r() * .8;
        const c = Math.cos(th), s = Math.sin(th), R = Math.max(rx, ry) * 2.7;
        const y0 = Math.max(0, cy - R | 0), y1 = Math.min(NY, cy + R + 1 | 0), x0 = Math.max(0, cx - R | 0), x1 = Math.min(NX, cx + R + 1 | 0);
        for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) {
          const dx = x - cx, dy = y - cy, u = (dx * c + dy * s) / rx, v = (-dx * s + dy * c) / ry, d = u * u + v * v;
          if (d < 7) a[y * NX + x] += hh * Math.exp(-d);
        }
      }
      for (let i = 0; i < a.length; i++) { const h = 1 - Math.exp(-a[i] * 1.3); a[i] = Math.pow(h, 1.4); }
      // soften: three box-blur passes (close to a gaussian), so ridges and peaks come out rounded
      const tmp = new Float32Array(a.length), B = 2;
      for (let pass = 0; pass < 3; pass++) {
        for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) { let s = 0, m = 0; for (let d = -B; d <= B; d++) { const xx = x + d; if (xx >= 0 && xx < NX) { s += a[y * NX + xx]; m++; } } tmp[y * NX + x] = s / m; }
        for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) { let s = 0, m = 0; for (let d = -B; d <= B; d++) { const yy = y + d; if (yy >= 0 && yy < NY) { s += tmp[yy * NX + x]; m++; } } a[y * NX + x] = s / m; }
      }
      let mx = 0; for (let i = 0; i < a.length; i++) mx = Math.max(mx, a[i]);
      for (let i = 0; i < a.length; i++) a[i] = Math.pow(a[i] / mx, 1.15);
      return a;
    }
    function size(w, h) {
      dpr = Math.min(devicePixelRatio || 1, 1.75);
      W = Math.round(w * dpr); H = Math.round(h * dpr); cv.width = W; cv.height = H;
      FW = 2.4; FH = FW * clamp(h / w, .5, 1.6);
      NX = w > 900 ? 200 : 120; NY = Math.round(NX * FH / FW);
      hA = field("checko-A0000001");
      // the point the camera zooms into: the emptiest valley near the middle
      let best = 9; T = 0;
      for (let j = Math.round(NY * .4); j < NY * .6; j++) for (let i = Math.round(NX * .42); i < NX * .58; i++) {
        let m = 0; for (let dj = -2; dj <= 2; dj++) for (let di = -2; di <= 2; di++) m += hA[(j + dj) * NX + i + di];
        if (m < best) { best = m; T = j * NX + i; }
      }
      const N = NX * NY;
      PX = new Float32Array(N); PY = new Float32Array(N); BX = new Float32Array(N); BY = new Float32Array(N);
    }
    function draw(st) {
      const c = ctx, w = W, h = H;
      c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, w, h);
      const ct = Math.cos(st.tilt), sn = Math.sin(st.tilt), cyw = Math.cos(st.yaw), syw = Math.sin(st.yaw);
      const F = 3.2, S = w / FW * st.zoom, ox = w / 2, oy = h * (.5 + st.lift), amp = .24;
      const sx = FW * OV / (NX - 1), sy = FH * OV / (NY - 1);
      for (let j = 0; j < NY; j++) {
        const y = j * sy - FH * OV / 2;
        for (let i = 0; i < NX; i++) {
          const k = j * NX + i, x = i * sx - FW * OV / 2, z = hA[k] * amp;
          const x1 = x * cyw - y * syw, y1 = x * syw + y * cyw;
          const d = -y1 * sn - z * ct, s = F / (F + d);
          // rows stay displaced by height even from straight above, so the waves show in the top view too
          PX[k] = ox + x1 * s * S; PY[k] = oy + (y1 * ct - z * Math.max(sn, .55)) * s * S;
          const db = -y1 * sn + .02 * ct, sb = F / (F + db);
          BX[k] = ox + x1 * sb * S; BY[k] = oy + (y1 * ct + .02 * sn) * sb * S;
        }
      }
      const lw = Math.max(1, dpr * 1.05);
      // zoom: scale the whole field about one valley until the lines spread out and fade
      const f = st.focus || 0, Z = Math.pow(60, f);
      const cc = ease(clamp(f * 1.6)), tx = PX[T], ty = PY[T];
      const ox2 = lerp(tx, w / 2, cc), oy2 = lerp(ty, h / 2, cc);
      c.setTransform(Z, 0, 0, Z, ox2 - tx * Z, oy2 - ty * Z);
      const lineA = 1 - seg(f, .35, .85);
      // the stage background as a canvas gradient (CSS 135deg, Evergreen → Deep Cyan, darkened by the black overlay),
      // built in screen space and mapped back through the zoom, so the rows blend into the background with no bands
      const L4 = (w + h) / 4, inv = p => [(p[0] - (ox2 - tx * Z)) / Z, (p[1] - (oy2 - ty * Z)) / Z];
      const g0 = inv([w / 2 - L4, h / 2 - L4]), g1 = inv([w / 2 + L4, h / 2 + L4]);
      const bg = c.createLinearGradient(g0[0], g0[1], g1[0], g1[1]), sh = 1 - shade;
      bg.addColorStop(0, `rgb(${13 * sh},${77 * sh},${53 * sh})`); bg.addColorStop(1, `rgb(${8 * sh},${127 * sh},${140 * sh})`);
      const curve = o => {
        c.moveTo(PX[o], PY[o]);
        for (let i = 1; i < NX - 1; i++) c.quadraticCurveTo(PX[o + i], PY[o + i], (PX[o + i] + PX[o + i + 1]) / 2, (PY[o + i] + PY[o + i + 1]) / 2);
        c.lineTo(PX[o + NX - 1], PY[o + NX - 1]);
      };
      if (lineA > .01) for (let j = 0; j < NY; j++) {
        const near = j / (NY - 1), o = j * NX;
        // hide what is behind with the background, then draw the wave line
        c.beginPath(); curve(o);
        for (let i = NX - 1; i >= 0; i--) c.lineTo(BX[o + i], BY[o + i]);
        c.closePath();
        c.globalAlpha = lineA; c.fillStyle = bg; c.fill(); c.globalAlpha = 1;
        c.beginPath(); curve(o);
        c.strokeStyle = `rgba(190,222,208,${(lineA * (.22 + .58 * near)).toFixed(3)})`;
        c.lineWidth = lw / Z; c.stroke();
      }
      if (st.scan >= 0 && st.scan <= 1) {
        const i0 = Math.round(st.scan * (NX - 1));
        c.save(); c.shadowColor = "rgba(78,171,71,.95)"; c.shadowBlur = 16 * dpr;
        c.strokeStyle = "#4eab47"; c.lineWidth = 3 * dpr; c.lineJoin = "round"; c.beginPath();
        for (let j = 0; j < NY; j++) { const k = j * NX + i0, k2 = Math.min(NY - 1, j + 1) * NX + i0; j ? c.quadraticCurveTo(PX[k], PY[k] - 2 * dpr, (PX[k] + PX[k2]) / 2, (PY[k] + PY[k2]) / 2 - 2 * dpr) : c.moveTo(PX[k], PY[k] - 2 * dpr); }
        c.stroke(); c.restore();
      }
    }
    return { cv, size, draw };
  })();

  /* ---------- copy: split into words/letters; data-hl marks the phrase shown in green, data-hl-honey the one in honey;
     a <br> inside a line is kept as a line break ---------- */
  function hlSet(words, phrase) {
    const out = new Set(); if (!phrase) return out;
    const p = phrase.split(" ");
    for (let i = 0; i + p.length <= words.length; i++) if (p.every((x, j) => words[i + j] === x)) { p.forEach((_, j) => out.add(i + j)); break; }
    return out;
  }
  const lines = $$(".ck-line").map(el => {
    // collect the text of each row, splitting at <br> elements
    const rows = [""];
    el.childNodes.forEach(nd => { if (nd.nodeName === "BR") rows.push(""); else rows[rows.length - 1] += nd.textContent; });
    const rowWords = rows.map(r => r.trim().split(/\s+/).filter(Boolean)).filter(r => r.length);
    const words = rowWords.flat(), g = hlSet(words, el.dataset.hl), h = hlSet(words, el.dataset.hlHoney);
    let n = 0;
    el.innerHTML = rowWords.map(r => r.map(w => { const m = n++;
      return `<span class="ck-w${g.has(m) ? " ck-g" : h.has(m) ? " ck-h" : ""}">${[...w].map(ch => `<i>${ch}</i>`).join("")}</span>`; }).join(" ")).join("<br>");
    return { el, a: +el.dataset.a, b: +el.dataset.b, chars: [...el.querySelectorAll("i")] };
  });
  const h1 = $("h1");
  {
    const hw = h1.textContent.trim().split(" "), g = hlSet(hw, h1.dataset.hl); let n = 0;
    h1.innerHTML = hw.map((w, m) => `<span class="ck-wd${g.has(m) ? " ck-g" : ""}">${[...w].map(ch => `<span class="ck-ch" style="transition-delay:${(n++ * 18)}ms">${ch}</span>`).join("")}</span>`).join(" ");
  }

  /* ---------- mouse tilt on the resting label ---------- */
  const tilt = $("tagtilt"); let tiltOn = false;
  const onMove = e => {
    if (!motion || !tiltOn) return;
    const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
    tilt.style.transform = `perspective(1100px) rotateY(${x * 18}deg) rotateX(${-y * 14}deg)`;
    tilt.style.setProperty("--mx", `${50 + x * 90}%`); tilt.style.setProperty("--my", `${40 + y * 80}%`);
  };
  addEventListener("pointermove", onMove, { passive: true });

  /* ---------- layout + loop ---------- */
  const stage = $("stage"), tagzoom = $("tagzoom"), tagbox = $("tagbox"), copy = $("copy");
  const hud = $("hud"), cue = $("cue"), vig = $("vignette"), scrim = $("scrim"), hudView = $("hud-view"), hudChip = $("hud-chip");
  const railI = $$(".ck-rail i");
  let vh = innerHeight, card = { dx: 0, dy: 0 }, sm = 0, force = true, raf = 0, rt = 0, alive = true;

  function layout() {
    if (!alive) return;
    vh = innerHeight;
    Relief.size(stage.clientWidth, stage.clientHeight);
    const prev = tagzoom.style.transform; tagzoom.style.transform = "none";
    const b = tagbox.getBoundingClientRect(), r = stage.getBoundingClientRect();
    tagzoom.style.transform = prev;
    card = { dx: r.width / 2 - (b.left - r.left + b.width / 2), dy: r.height / 2 - (b.top - r.top + b.height / 2) };
    force = true;
  }
  function progress() {
    const r = root.getBoundingClientRect(), total = r.height - vh;
    return total > 0 ? clamp(-r.top / total) : 0;
  }

  /* P runs 0 → 1 down the hero's scroll:
     0–.27    waves at an angle, scan line, first line
     .22–.47  waves flatten to a top view, second line
     .47–.60  the camera zooms into the waves; they spread out and fade
     .58–.70  the label comes forward with its five layers lifted apart (exploded view)
     .70–.82  the layers close, Layer 1 first, Layer 5 last, into one solid label
     .80–1    the headline writes in; the label tilts with the mouse */
  function render(P, now) {
    const dive = seg(P, .47, .6), handed = P >= .6;
    Relief.cv.style.opacity = String(1 - seg(P, .55, .6));
    vig.style.opacity = String(1 - seg(P, .47, .55));
    if (!handed) {
      const flat = ease(seg(P, .22, .44));
      const idle = motion ? Math.sin(now * .00025) * .05 * (1 - dive) : 0;
      Relief.draw({
        tilt: lerp(1.08, 0, flat),
        yaw: .18 - Math.min(P, .47) * .5 + idle,
        zoom: lerp(1.22, 1.0, flat),
        lift: .17 * (1 - flat),
        focus: dive,
        scan: P > .06 && P < .2 ? seg(P, .07, .19) : -1
      });
    }
    const ct = 1 - Math.pow(1 - seg(P, .58, .7), 3);
    const sc = lerp(.22, 1, ct);
    tagzoom.style.transform = `translate3d(${(card.dx * (1 - ct) * .5).toFixed(1)}px, ${(card.dy * (1 - ct) * .5).toFixed(1)}px, 0) scale(${sc.toFixed(4)})`;
    const fadeIn = seg(P, .58, .65);
    const close = ease(seg(P, .7, .82));                 // 0 = exploded, 1 = solid
    const k = 1 - close, W = tagbox.clientWidth;
    const rx = 56 * k, rz = -26 * k, spin = motion ? Math.sin(now * .0006) * 4 * k : 0;
    tagEl.style.transform = `translateY(${(k * 24).toFixed(2)}%) rotateX(${rx.toFixed(2)}deg) rotateZ(${(rz + spin).toFixed(2)}deg)`;
    tagEl.style.setProperty("--k", (k * k).toFixed(3));
    layers.forEach((el, i) => {
      const li = ease(clamp((close - i * .08) / (1 - .32)));
      const gap = W * .2 * (1 - li);
      el.style.transform = `translateZ(${(i * gap).toFixed(1)}px)`;   // Layer 1 (i = 0) stays put
      el.style.opacity = fadeIn.toFixed(3);
    });
    shine.style.opacity = String(close);
    fullEl.style.opacity = close > .995 ? "1" : "0";     // swap in the high-res finished label once closed
    tiltOn = P > .84;
    if (!tiltOn) tilt.style.transform = "none";
    copy.style.opacity = seg(P, .8, .88).toFixed(3);
    copy.classList.toggle("in", P > .81 || !motion);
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
    scrim.style.opacity = String(1 - seg(P, .44, .49));
    hud.style.opacity = String(1 - seg(P, .44, .5));
    cue.style.opacity = String(1 - seg(P, .02, .08));
    hudView.textContent = P < .34 ? "View · at an angle" : "View · from above";
    const chip = P > .06 && P < .2 ? "Reading the relief" : P < .34 ? "Raised 3D pattern" : "Random · never repeats";
    if (hudChip.dataset.k !== chip) { hudChip.lastElementChild.textContent = chip; hudChip.dataset.k = chip; }
    railI[0].style.transform = `scaleY(${seg(P, 0, .27)})`;
    railI[1].style.transform = `scaleY(${seg(P, .29, .47)})`;
    railI[2].style.transform = `scaleY(${seg(P, .47, .86)})`;
  }

  function frame(now) {
    if (!alive) return;
    raf = requestAnimationFrame(frame);
    const t = motion ? progress() : 1;
    const moved = Math.abs(t - sm) > 1e-4;
    sm = lerp(sm, t, motion ? .14 : 1);
    if (moved || force || (motion && sm < .47)) { render(sm, now); force = false; }
  }
  const onResize = () => { clearTimeout(rt); rt = setTimeout(layout, 120); };
  addEventListener("resize", onResize);
  layout();
  raf = requestAnimationFrame(frame);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);

  return function destroy() {
    alive = false;
    cancelAnimationFrame(raf); clearTimeout(rt);
    removeEventListener("resize", onResize);
    removeEventListener("pointermove", onMove);
  };
}

/* Hero, second beat. Two lines share the screen and trade places as you scroll:
   "Helping brands protect what matters most." opens large with "The consumers who trust them." small beneath it, then the
   first steps back and the second grows to fill the width. The green passes with the emphasis, from one line to the other.
   The line then holds while the relief zooms past, so the screen is never empty before the label arrives.
   initCheckoHeroDuo(root) wires up the [data-duo] block inside `root` and returns a cleanup function. */
export function initCheckoHeroDuo(hero) {
  const duo = hero.querySelector("[data-duo]");
  if (!duo) return () => {};
  const [L1, L2] = duo.querySelectorAll("p"), K1 = L1.querySelector(".k"), K2 = L2.querySelector(".k");
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), seg = (p, a, b) => clamp((p - a) / (b - a)), lerp = (a, b, t) => a + (b - a) * t;
  const ease = t => t * t * (3 - 2 * t), out = t => 1 - Math.pow(1 - t, 3), io = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const motion = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  // share of the hero's scroll: words in, the swap, and the way out
  const IN = [.2, .27], SWAP = [.3, .425], OUT = [.52, .575];
  const IVORY = [247, 245, 240], GREEN = [108, 203, 99], QUIET = [150, 182, 168];
  const col = (a, b, t) => `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], t))).join(",")})`;
  // wrap each word in an <i> so it can rise inside its clipped .w box
  const words = [L1, L2].map(l => [...l.querySelectorAll(".w")].map(w => {
    if (!w.firstElementChild) { const i = document.createElement("i"); i.textContent = w.textContent; w.textContent = ""; w.appendChild(i); }
    return w.firstElementChild;
  }));
  let dead = false, raf = 0, q = 0, h1 = 0, h2 = 0, first = true, shown = -1;

  // each line is set at its largest size, so it is only ever scaled down and stays sharp
  function size() {
    const phone = innerWidth < 700, max = Math.min(innerWidth * (phone ? .8 : .68), 1080);
    [L1, L2].forEach(l => {
      l.style.fontSize = "100px";
      const w = Math.max(l.scrollWidth, l.getBoundingClientRect().width / (l._s || 1));
      l.style.fontSize = Math.min(max / w * 100, innerHeight * (phone ? .075 : .17)).toFixed(2) + "px";
    });
    h1 = L1.offsetHeight; h2 = L2.offsetHeight; shown = -1;
  }
  function draw(p) {
    const m = io(seg(p, ...SWAP)), small = .5, s1 = lerp(1, small, m), s2 = lerp(small, 1, m), gap = lerp(.24, .2, m) * Math.min(h1, h2) + 8;
    const total = h1 * s1 + gap + h2 * s2, x = ease(seg(p, ...OUT)), y1 = -total / 2 + h1 * s1 / 2, y2 = total / 2 - h2 * s2 / 2;
    duo.style.opacity = (1 - x).toFixed(3);
    duo.style.transform = `scale(${(1 + x * .22).toFixed(4)})`;
    duo.style.visibility = p < IN[0] - .01 || x >= 1 ? "hidden" : "visible";
    L1._s = s1; L2._s = s2;
    L1.style.transform = `translate(-50%,-50%) translateY(${y1.toFixed(2)}px) scale(${s1.toFixed(4)})`;
    L2.style.transform = `translate(-50%,-50%) translateY(${y2.toFixed(2)}px) scale(${s2.toFixed(4)})`;
    const c = ease(seg(p, SWAP[0] + .02, SWAP[1] - .02));
    L1.style.color = col(IVORY, QUIET, c); K1.style.color = col(GREEN, QUIET, c);
    L2.style.color = col(QUIET, IVORY, c); K2.style.color = col(QUIET, GREEN, c);
    // the words rise into place one after another
    const n = words[0].length + words[1].length; let k = 0;
    words.forEach(ws => ws.forEach(i => { const t = out(seg(seg(p, ...IN), k / n * .6, k / n * .6 + .4)); i.style.transform = `translateY(${((1 - t) * 108).toFixed(1)}%)`; k++; }));
  }
  function frame() {
    if (dead) return;
    raf = requestAnimationFrame(frame);
    const r = hero.getBoundingClientRect(), room = r.height - innerHeight, p = motion && room > 0 ? clamp(-r.top / room) : 1;
    q = first || !motion ? p : lerp(q, p, .14); if (Math.abs(p - q) < 1e-4) q = p; first = false;
    if (q !== shown) { draw(q); shown = q; }
  }
  addEventListener("resize", size);
  size();
  if (document.fonts) document.fonts.ready.then(() => { if (!dead) size(); });
  frame();
  return () => { dead = true; cancelAnimationFrame(raf); removeEventListener("resize", size); };
}
