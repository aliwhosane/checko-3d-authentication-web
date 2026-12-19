'use client';

import { useEffect } from 'react';

/**
 * Section headings in Checko's ink.
 *
 * The heading is ordinary, solid, selectable text. A canvas sits over it holding a copy drawn in the very
 * same colours (so highlighted words keep theirs), and where the cursor passes the letters break into drops
 * of raised ink, then heal back. Nothing is permanently dotted, so the type is as crisp as the browser draws it.
 *
 * Without a mouse — phones, tablets, reduced motion — the canvas never appears and the heading is plain text.
 * The arrival of a heading is handled in CSS (see .ink-rv), so it works with or without this.
 */

type Cell = { x: number; y: number; cov: number; col: string; m: number };
type Head = {
  el: HTMLElement; cv: HTMLCanvasElement; src: HTMLCanvasElement | null;
  cells: Cell[]; step: number; fs: number; pad: number; dpr: number; w: number; h: number;
  trail: { x: number; y: number; l: number }[]; on: boolean; x: number; y: number; px: number; py: number;
};

const LIFE = 1.6;     // seconds a touched spot stays broken up
const REACH = 0.58;   // trail radius, as a share of the font size

function build(S: Head) {
  const { el, cv } = S;
  const box = el.getBoundingClientRect();
  if (!box.width || !box.height) return;
  const cs = getComputedStyle(el);
  const fs = parseFloat(cs.fontSize) || 40;
  const pad = Math.ceil(fs * 0.3);
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  const w = Math.ceil(box.width) + pad * 2, h = Math.ceil(box.height) + pad * 2;
  Object.assign(S, { fs, pad, dpr, w, h });

  cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
  cv.style.width = `${w}px`; cv.style.height = `${h}px`;
  cv.style.left = `${-pad}px`; cv.style.top = `${-pad}px`;

  const src = S.src || (S.src = document.createElement('canvas'));
  src.width = cv.width; src.height = cv.height;
  const g = src.getContext('2d', { willReadFrequently: true })!;
  g.setTransform(dpr, 0, 0, dpr, 0, 0);
  g.clearRect(0, 0, w, h);
  g.textBaseline = 'alphabetic';

  // the DOM text has to be visible while we read its colours and positions
  el.classList.remove('ink-live');
  const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const range = document.createRange();
  for (let n = walk.nextNode() as Text | null; n; n = walk.nextNode() as Text | null) {
    const parent = n.parentElement;
    if (!parent || parent.closest('canvas') || !n.data.trim()) continue;
    const ps = getComputedStyle(parent);
    g.font = `${ps.fontStyle} ${ps.fontWeight} ${ps.fontSize} ${ps.fontFamily}`;
    g.fillStyle = ps.color;
    const met = g.measureText('Hg');
    const asc = met.fontBoundingBoxAscent || parseFloat(ps.fontSize) * 0.8;
    const desc = met.fontBoundingBoxDescent || parseFloat(ps.fontSize) * 0.2;
    for (let i = 0; i < n.data.length; i++) {
      if (/\s/.test(n.data[i])) continue;
      range.setStart(n, i); range.setEnd(n, i + 1);
      const r = range.getClientRects()[0];
      if (!r) continue;
      g.fillText(n.data[i], r.left - box.left + pad, r.top - box.top + pad + (r.height - (asc + desc)) / 2 + asc);
    }
  }
  el.classList.add('ink-live');

  // a hex grid over the letters; every cell remembers how much ink it covers and in what colour
  const img = g.getImageData(0, 0, src.width, src.height).data;
  const step = Math.max(3, fs / 15);
  const cells: Cell[] = [];
  let row = 0;
  for (let y = step / 2; y < h; y += step, row++) {
    for (let x = (row % 2 ? step / 2 : 0) + step / 2; x < w; x += step) {
      let cov = 0, best = 0, bi = -1;
      for (let yy = -1; yy <= 1; yy++) for (let xx = -1; xx <= 1; xx++) {
        const px = Math.floor((x + xx * step * 0.3) * dpr), py = Math.floor((y + yy * step * 0.3) * dpr);
        if (px < 0 || py < 0 || px >= src.width || py >= src.height) continue;
        const i = (py * src.width + px) * 4, a = img[i + 3];
        if (a > 100) cov++;
        if (a > best) { best = a; bi = i; }
      }
      if (!cov || bi < 0) continue;
      cells.push({ x, y, cov: cov / 9, col: `rgb(${img[bi]},${img[bi + 1]},${img[bi + 2]})`, m: 0 });
    }
  }
  S.cells = cells; S.step = step;
  paint(S);
}

function paint(S: Head) {
  const c = S.cv.getContext('2d')!;
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.clearRect(0, 0, S.cv.width, S.cv.height);
  if (!S.src) return;
  c.drawImage(S.src, 0, 0);
  c.setTransform(S.dpr, 0, 0, S.dpr, 0, 0);
  const live = S.cells.filter(p => p.m > 0.04);
  if (!live.length) return;
  const st = S.step;
  c.globalCompositeOperation = 'destination-out';
  for (const p of live) { c.globalAlpha = Math.min(1, p.m * 1.8); c.fillRect(p.x - st / 2 - 0.3, p.y - st / 2 - 0.3, st + 0.6, st + 0.6); }
  c.globalCompositeOperation = 'source-over';
  for (const p of live) {
    if (p.cov < 0.34) continue;
    c.globalAlpha = Math.min(1, p.m * 1.8);
    c.fillStyle = p.col;
    c.beginPath();
    c.arc(p.x, p.y, Math.max(0.5, st * 0.44 * Math.sqrt(p.cov) * (0.5 + 0.5 * p.m)), 0, 6.283);
    c.fill();
  }
  c.globalAlpha = 1;
}

export default function InkTrail() {
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>('#main section h2')]
      .filter(h => !h.closest('.ih') && !h.classList.contains('sr-only'));

    // the arrival runs everywhere, with or without a mouse
    const seen = new IntersectionObserver(es => {
      for (const e of es) if (e.isIntersecting) { e.target.classList.add('ink-in'); seen.unobserve(e.target); }
    }, { threshold: 0, rootMargin: '0px 0px -4% 0px' });
    els.forEach(el => seen.observe(el));
    // a heading inside a pinned frame can be skipped by a fast scroll, so anything already passed is shown
    const sweep = () => {
      for (const el of els) {
        if (el.classList.contains('ink-in')) continue;
        if (el.getBoundingClientRect().top < innerHeight) { el.classList.add('ink-in'); seen.unobserve(el); }
      }
    };
    addEventListener('scroll', sweep, { passive: true });
    const sweepId = window.setInterval(sweep, 400);

    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return () => { seen.disconnect(); removeEventListener('scroll', sweep); clearInterval(sweepId); };
    if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return () => { seen.disconnect(); removeEventListener('scroll', sweep); clearInterval(sweepId); };

    let dead = false, raf = 0, last = 0;
    const heads: Head[] = [];
    const live = new Set<Head>();
    const undo: (() => void)[] = [];

    const tick = (now: number) => {
      raf = 0;
      const dt = Math.min(0.04, (now - last) / 1000); last = now;
      for (const S of [...live]) {
        if (S.on) {
          const d = Math.hypot(S.x - S.px, S.y - S.py);
          if (d > S.fs * 0.08) { S.trail.push({ x: S.x, y: S.y, l: 1 }); S.px = S.x; S.py = S.y; }
        }
        for (const t of S.trail) t.l -= dt / LIFE;
        S.trail = S.trail.filter(t => t.l > 0);
        const R = S.fs * REACH;
        let any = S.trail.length > 0;
        for (const p of S.cells) {
          let m = 0;
          for (const t of S.trail) {
            const rr = R * (0.5 + t.l * 0.5), dx = p.x - t.x;
            if (dx > rr || dx < -rr) continue;
            const d = Math.hypot(dx, p.y - t.y);
            if (d < rr) { const k = t.l * (1 - (d / rr) * 0.4); if (k > m) m = k; }
          }
          p.m += (m - p.m) * Math.min(1, dt * (m > p.m ? 14 : 5));
          if (p.m > 0.01) any = true; else p.m = 0;
        }
        paint(S);
        if (!any && !S.on) live.delete(S);
      }
      if (live.size && !dead) raf = requestAnimationFrame(tick);
    };
    const wake = (S: Head) => { live.add(S); if (!raf && !dead) { last = performance.now(); raf = requestAnimationFrame(tick); } };

    const ready = document.fonts ? document.fonts.ready : Promise.resolve();
    ready.then(() => {
      if (dead) return;
      for (const el of els) {
        if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
        const cv = document.createElement('canvas');
        cv.className = 'ink-canvas';
        cv.setAttribute('aria-hidden', 'true');
        el.prepend(cv);
        const S: Head = { el, cv, src: null, cells: [], step: 4, fs: 40, pad: 10, dpr: 1, w: 0, h: 0, trail: [], on: false, x: 0, y: 0, px: -1e4, py: -1e4 };
        heads.push(S);

        const at = (e: PointerEvent) => { const r = el.getBoundingClientRect(); S.x = e.clientX - r.left + S.pad; S.y = e.clientY - r.top + S.pad; };
        const move = (e: PointerEvent) => { if (e.pointerType !== 'mouse') return; at(e); S.on = true; wake(S); };
        const out = () => { S.on = false; };
        el.addEventListener('pointermove', move, { passive: true });
        el.addEventListener('pointerleave', out);
        let rt = 0;
        const ro = new ResizeObserver(() => { clearTimeout(rt); rt = window.setTimeout(() => build(S), 120); });
        ro.observe(el);
        undo.push(() => {
          ro.disconnect(); clearTimeout(rt);
          el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', out);
          cv.remove(); el.classList.remove('ink-live');
        });
        build(S);
      }
    });

    return () => { dead = true; seen.disconnect(); removeEventListener('scroll', sweep); clearInterval(sweepId); cancelAnimationFrame(raf); live.clear(); undo.forEach(fn => fn()); };
  }, []);
  return null;
}
