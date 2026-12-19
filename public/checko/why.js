/* Why Checko. At rest the four conventional labels stand over their captions. Scrolling brings the Checko label down from
   the problem scene above: the others part to make room, it lands between them, and then the view tilts from front to side.
   The conventional options stay paper-flat; the Checko pattern stands up as a relief, built from the height map of the
   real pattern layer. On small screens nothing is pinned: all the labels are in place and the tilt follows the scroll. */
window.initCheckoWhy = function(root, opts = {}){
  const $ = s => root.querySelector(`[data-ckd="${s}"]`);
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t;
  const seg = (p, a, b) => clamp((p - a) / (b - a)), ease = t => t * t * (3 - 2 * t), eio = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const motion = !matchMedia("(prefers-reduced-motion: reduce)").matches;
  const flowMQ = matchMedia("(max-width:899px),(max-height:599px)");
  const offs = []; let raf = 0, dead = false;
  const on = (t, ev, fn, o) => { t.addEventListener(ev, fn, o); offs.push(() => t.removeEventListener(ev, fn, o)); };

  // the four conventional options, drawn in (hologram, QR code & barcode, tamper seal, invisible ink)
  const art = { holo: window.holoLabel(), qrbar: window.qrBarLabel(), seal: window.sealLabel(), ink: window.inkLabel() };
  root.querySelectorAll("[data-art]").forEach(el => { el.innerHTML = art[el.dataset.art]; });

  const tagHTML = window.tagHTML();
  const face = $("meface"); face.insertAdjacentHTML("afterbegin", tagHTML);
  const patternImg = face.querySelector(".l5");

  // height map of the real pattern: ink is raised, the white gaps are flat
  const RL = window.CK_RELIEF, ROWS = RL.rows, COLS = RL.cols;
  const F = Array.from({ length: ROWS }, (_, j) => Float32Array.from({ length: COLS }, (_, i) => +RL.h.substr((j * COLS + i) * 2, 2) / 99));
  const relief = $("relief");
  relief.innerHTML = F.map(r => {
    let top = "M0 30"; r.forEach((v, i) => top += ` L${(i / (COLS - 1) * 100).toFixed(2)} ${(30 - v * 30).toFixed(2)}`);
    return `<div class="st"><svg viewBox="0 0 100 30" preserveAspectRatio="none"><path d="${top} L100 30 Z" fill="url(#ckrg)"/><path d="${top}" fill="none" stroke="#e9f4ee" stroke-width="1.1" vector-effect="non-scaling-stroke" opacity=".85"/></svg></div>`;
  }).join("") + `<svg width="0" height="0" style="position:absolute"><defs><linearGradient id="ckrg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#050908"/><stop offset=".55" stop-color="#26332e"/><stop offset="1" stop-color="#b9cfc4"/></linearGradient></defs></svg>`;
  const strips = [...relief.querySelectorAll(".st")];
  function sizeRelief(){
    const h = relief.clientHeight, sh = Math.max(10, relief.clientWidth * .62);
    strips.forEach((s, j) => { const y = j / (ROWS - 1) * h; s.style.top = (y - sh) + "px"; s.style.height = sh + "px"; });
  }
  // the Checko caption's profile line is a real row of the pattern
  const mid = F[Math.floor(ROWS * .46)];
  $("meprof").setAttribute("d", "M0 26 " + Array.from(mid).map((v, i) => `L${(i / (COLS - 1) * 200).toFixed(1)} ${(26 - v * 24).toFixed(1)}`).join(" "));
  const profs = [...root.querySelectorAll(".cap .pr path:not(.tr)")];
  profs.forEach(p => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; p.style.opacity = 0; p._L = L; });

  const stage = $("stage"), row = $("row"), light = $("light"), chip = $("chip"), viewT = $("view"), deg = $("deg");
  const its = [...row.querySelectorAll(".it")], meIt = row.querySelector(".it.me"), meI = its.indexOf(meIt);
  const caps = [...root.querySelectorAll(".cap")], meCap = root.querySelector(".cap.me"), capI = caps.indexOf(meCap);
  const artEls = face.querySelectorAll(".ly, .shadow, .edge, .relief");
  const show = (el, v) => { if (el) el.style.visibility = v ? "" : "hidden"; };

  // the label that travels down from the problem scene
  const src = opts.from || null, hero = src ? src.closest(".ckp") : null;
  const hint = hero && hero.querySelector('[data-ckp="hint"]'), hcard = hero && hero.querySelector('[data-ckp="card"]'), hslot = hero && hero.querySelector('[data-ckp="slot"]');
  const fly = document.createElement("div"); fly.className = "ck-flyer"; fly.innerHTML = tagHTML; document.body.appendChild(fly); offs.push(() => fly.remove());

  // pointer orbit on the table
  let ox = 0, oy = 0, tx = 0, ty = 0;
  on(stage, "pointermove", e => { if (e.pointerType === "touch") return; const r = stage.getBoundingClientRect(); tx = (e.clientX - r.left) / r.width - .5; ty = (e.clientY - r.top) / r.height - .5; });
  on(stage, "pointerleave", () => { tx = ty = 0; });

  const GAP = 48, lift = el => (face.offsetHeight - el.firstElementChild.offsetHeight) / 2;
  let sm = 0, started = false, last = performance.now(), fitK = [1, 1, 1, 1], cell0 = 0, capGap = 14, viewText = "";
  const scaleAt = tilt => { const f = clamp(tilt / 66) * 3, i = Math.min(2, Math.floor(f)); return lerp(fitK[i], fitK[i + 1], f - i); };

  // the largest scale at which the row fits the stage at a given tilt
  function measure(tilt, cell){
    row.style.setProperty("--cell", cell + "px"); row.style.setProperty("--gap", (cell ? 0 : GAP) + "px");
    its.forEach((el, i) => { el.style.transform = tilt === 0 && i !== meI ? `translateY(${-lift(el)}px)` : ""; });
    row.style.transform = `translate(-50%,-50%) scale(1) rotateX(${tilt}deg) rotateZ(${(-4 * tilt / 66).toFixed(2)}deg)`;
    const sb = stage.getBoundingClientRect(), cx = sb.left + sb.width / 2, cy = sb.top + sb.height * .54, padX = Math.min(48, sb.width * .06);
    const cl = chip.getBoundingClientRect(), cr = deg.getBoundingClientRect(), front = tilt === 0;
    const rects = its.filter(el => el.offsetParent).map(el => [el, el.querySelector(".face").getBoundingClientRect()]);
    const stand = front ? 0 : relief.clientWidth * .62 * Math.sin(tilt * Math.PI / 180);   // how far the relief rises above the Checko label
    let k = 1.6;
    for (let pass = 0; pass < 2; pass++){
      let kk = 1.6;
      for (const [el, q] of rects){
        const l = q.left - cx, r = q.right - cx, L = cx + l * k, R = cx + r * k;
        const top = (L < cl.right + 12 || (cr.width && R > cr.left - 12)) ? 56 : 16;      // keep clear of the chips in the corners
        kk = Math.min(kk, (sb.width / 2 - padX) / Math.max(-l, r), (sb.height * .54 - top) / (cy - q.top + (el === meIt ? stand : 0)), (sb.height * .46 - (front ? 20 : 26)) / (q.bottom - cy));
      }
      k = kk;
    }
    return k;
  }
  function fit(){
    sizeRelief();
    its.forEach(el => { el.style.transform = ""; });
    capGap = parseFloat(getComputedStyle(meCap.parentNode).columnGap) || 14;
    fitK = [0, 22, 44, 66].map(t => Math.min(1.6, measure(t, 0) * .94));
    cell0 = 0;
    // front view on a pinned desktop scene: every label stands over its own caption
    if (!flowMQ.matches && caps.length === 5 && its.every(el => el.offsetParent)){
      const pitch = caps[1].offsetLeft - caps[0].offsetLeft;
      let k = fitK[0];
      for (let pass = 0; pass < 3; pass++) k = Math.min(k, measure(0, pitch / k) * .96);
      fitK[0] = k; cell0 = pitch / k;
    }
    for (let i = 1; i < 4; i++) fitK[i] = Math.max(fitK[i], Math.min(fitK[i - 1], cell0 ? fitK[i] * 1.06 : fitK[i]));
    started = false;
  }
  on(window, "resize", fit);
  const ro = new ResizeObserver(fit); ro.observe(stage); offs.push(() => ro.disconnect());

  function frame(now){
    if (dead) return;
    raf = requestAnimationFrame(frame);
    const dt = Math.min(.05, (now - last) / 1000); last = now;
    const flow = flowMQ.matches, travel = !!hero && !flow && motion;

    // progress through the scene
    let p;
    if (flow){
      // the tilt follows the table up the screen; if the table is already in view at the top of the page, it starts from there
      const s = stage.getBoundingClientRect(), top0 = s.top + scrollY, room = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      const begin = Math.min(innerHeight * .84, top0), end = Math.min(begin - 60, Math.max(innerHeight * .16, begin - innerHeight * .6, top0 - room + 8));
      p = clamp((begin - s.top) / (begin - end));
    }
    else { const r = root.getBoundingClientRect(), total = r.height - innerHeight; p = total > 0 ? clamp(-r.top / total) : 0; }
    sm = motion && started ? sm + (p - sm) * (1 - Math.exp(-dt * 9)) : p; started = true;
    if (Math.abs(p - sm) < .0004) sm = p;
    ox += (tx - ox) * (1 - Math.exp(-dt * 5)); oy += (ty - oy) * (1 - Math.exp(-dt * 5));

    // the beats: the label travels and lands, the view tilts, the relief stands up
    let kf = 1, open = 1, orb = 1, tl, rs, done;
    if (travel){ kf = seg(sm, .015, .23); open = ease(seg(sm, .015, .17)); orb = ease(seg(sm, .25, .36)); tl = ease(seg(sm, .27, .71)); rs = ease(seg(sm, .37, .79)); done = sm > .81; }
    else if (flow){ tl = ease(seg(sm, .05, .9)); rs = ease(seg(sm, .3, 1)); done = sm > .97; }
    else { tl = ease(seg(sm, .08, .62)); rs = ease(seg(sm, .18, .7)); done = sm > .72; }

    const tilt = tl * 66, tau = ease(clamp(tilt / 22));
    row.style.setProperty("--cell", (cell0 * (1 - tau)).toFixed(1) + "px");
    row.style.setProperty("--gap", (cell0 ? GAP * tau : GAP).toFixed(1) + "px");
    row.style.transform = `translate(-50%,-50%) scale(${scaleAt(tilt).toFixed(4)}) rotateX(${(tilt + oy * -8 * orb).toFixed(2)}deg) rotateY(${(ox * 10 * orb).toFixed(2)}deg) rotateZ(${(tl * -4).toFixed(2)}deg)`;
    relief.style.setProperty("--r", rs.toFixed(3));
    patternImg.style.opacity = (1 - .55 * rs).toFixed(3);
    light.style.setProperty("--t", tl.toFixed(3));
    root.style.setProperty("--tl", tl.toFixed(3));   // drives the invisible-ink glow
    deg.textContent = `Tilt ${Math.round(tilt)}°`;
    const side = tl > .55;
    root.classList.toggle("side", side); root.classList.toggle("done", done); chip.classList.toggle("side", side);
    const vt = side ? "Side view · only one has depth" : "Front view · they all look real";
    if (vt !== viewText) viewT.textContent = viewText = vt;
    profs.forEach(pp => { pp.style.strokeDashoffset = (pp._L * (1 - rs)).toFixed(1); pp.style.opacity = rs > .004 ? 1 : 0; });

    // the others make way: labels on the table and their captions below move apart together
    const sh = travel && open < 1 ? (meIt.offsetWidth + (cell0 ? GAP * tau : GAP)) / 2 * (1 - open) : 0;
    its.forEach((el, i) => { if (i !== meI) el.style.transform = sh || tau < 1 ? `translate(${((i < meI ? 1 : -1) * sh).toFixed(1)}px,${(-lift(el) * (1 - tau)).toFixed(1)}px)` : ""; });
    const cs = travel && open < 1 ? (meCap.offsetWidth + capGap) / 2 * (1 - open) : 0;
    caps.forEach((el, i) => { if (i !== capI) el.style.transform = cs ? `translateX(${((i < capI ? 1 : -1) * cs).toFixed(1)}px)` : ""; });
    const co = travel ? ease(seg(kf, .45, 1)) : 1;
    meCap.style.opacity = co < 1 ? co.toFixed(3) : "";
    meCap.style.transform = co < 1 ? `translateY(${((1 - co) * 10).toFixed(1)}px) scale(${(.97 + .03 * co).toFixed(4)})` : "";

    if (!travel){
      fly.style.display = "none"; artEls.forEach(x => { x.style.visibility = ""; }); show(src, true); show(hint, true);
      if (hero){ hero.dataset.away = ""; hero.dataset.protect = ""; if (hcard) hcard.style.transform = ""; }
      return;
    }
    // while the label is away the counter closes up beside the globe; once the comparison is settled the leak is stopped
    hero.dataset.away = kf > 0 ? "1" : ""; hero.dataset.protect = done ? "1" : "";
    const cshift = ease(seg(kf, .42, .95));
    hcard.style.transform = cshift ? `translateX(${(-(hslot.offsetWidth + 20) * cshift).toFixed(1)}px)` : "";
    if (kf >= 1){ fly.style.display = "none"; artEls.forEach(x => { x.style.visibility = ""; }); show(src, false); show(hint, false); return; }
    if (kf <= 0){ fly.style.display = "none"; artEls.forEach(x => { x.style.visibility = "hidden"; }); show(src, true); show(hint, true); return; }
    // in flight: it drops clear of the counter, then sweeps across into the gap the others have opened
    const a = src.getBoundingClientRect(), b = face.getBoundingClientRect(), t = eio(kf), u = 1 - t, w = lerp(a.width, b.width, t), h = w * 582 / 650;
    const ax = a.left + a.width / 2, ay = a.top + a.height / 2, bx = b.left + b.width / 2, by = b.top + b.height / 2, qx = lerp(ax, bx, .36), qy = lerp(ay, by, .62);
    const x = u * u * ax + 2 * u * t * qx + t * t * bx, y = u * u * ay + 2 * u * t * qy + t * t * by;
    fly.style.display = "block"; fly.style.width = w.toFixed(1) + "px"; fly.style.height = h.toFixed(1) + "px";
    fly.style.transform = `translate3d(${(x - w / 2).toFixed(1)}px,${(y - h / 2).toFixed(1)}px,0) rotate(${(Math.sin(t * Math.PI) * -4).toFixed(2)}deg)`;
    artEls.forEach(el => { el.style.visibility = "hidden"; }); show(src, false); show(hint, false);
  }
  fit(); requestAnimationFrame(fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (!dead) fit(); });
  raf = requestAnimationFrame(frame);
  return () => { dead = true; cancelAnimationFrame(raf); offs.forEach(f => f()); show(src, true); show(hint, true); if (hero){ hero.dataset.away = ""; hero.dataset.protect = ""; } };
};
