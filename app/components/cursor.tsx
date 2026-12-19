'use client';

import { useEffect } from 'react';
import './cursor.css';

/** Surfaces that behave as raised things under the lamp. */
const SURF = [
  'a[href]', 'button', '[role="tab"]',
  '.bd-card', '.kc-card', '.yt-card', '.form-card', '.vix-card', '.ish-card',
  '.sx2-panel', '.sx2-tab', '.veg-panel', '.vau-panel', '.vau-chip', '.bot-panel',
  '.ckd .cap', '.ish-tab', '.k-tile', '.fq-item', '.ft-card',
].join(',');

/** Never inject into these: their children are picked out by position. */
const NO_SHEEN = '.sx2-pane, .ih-copy, .sx2-copy, .mega-links, .in';

type Surf = {
  el: HTMLElement;
  base: string;
  lift: number;
  dark: boolean;
  sheen: HTMLElement | null;
  sx: number; sy: number; sa: number; la: number;
};

export default function Cursor() {
  useEffect(() => {
    const fine = matchMedia('(hover: hover) and (pointer: fine)');
    const rm = matchMedia('(prefers-reduced-motion: reduce)');
    if (!fine.matches) return;

    const root = document.documentElement;
    const ring = document.createElement('div');
    ring.id = 'ck-ring';
    ring.className = 'ck-cur';
    ring.setAttribute('aria-hidden', 'true');
    ring.innerHTML = '<svg class="ck-tick" viewBox="0 0 14 14"><path d="M2 7.4l3 3L12 3.6"/></svg>';
    const shade = document.createElement('div');
    shade.id = 'ck-shade';
    shade.className = 'ck-cur';
    shade.setAttribute('aria-hidden', 'true');
    document.body.append(shade, ring);
    root.classList.add('ck-on');

    /* ---- is the ground under this element dark? ---- */
    const tone = new WeakMap<Element, boolean>();
    const isDark = (el: Element | null): boolean => {
      if (!el) return false;
      const hit = tone.get(el);
      if (hit !== undefined) return hit;
      /* average the colour stops of a paint, weighted by their alpha */
      const read = (paint: string) => {
        let lum = 0, wt = 0;
        for (const m of paint.matchAll(/rgba?\(([^)]+)\)/g)) {
          const v = m[1].split(',').map((x) => parseFloat(x));
          const al = v.length > 3 ? v[3] : 1;
          lum += (v[0] * 0.299 + v[1] * 0.587 + v[2] * 0.114) * al;
          wt += al;
        }
        return wt > 0.5 ? lum / wt : null;
      };
      let n: Element | null = el, out = false;
      while (n && n !== document.documentElement) {
        const cs = getComputedStyle(n);
        const img = cs.backgroundImage;
        const got = (img !== 'none' ? read(img) : null) ?? read(cs.backgroundColor);
        if (got !== null) { out = got < 110; break; }
        n = n.parentElement;
      }
      tone.set(el, out);
      return out;
    };

    const lift = (el: HTMLElement) =>
      el.matches('a[href],button,[role="tab"]') ? 1 : 0.5;

    /* ---- the surfaces, and which of them are on screen ---- */
    let surfs: Surf[] = [];
    const live = new Set<Surf>();
    const seen = new WeakMap<Element, Surf>();

    const io = new IntersectionObserver((es) => {
      for (const e of es) {
        const s = seen.get(e.target);
        if (!s) continue;
        if (e.isIntersecting) live.add(s);
        else { live.delete(s); reset(s); }
      }
    }, { rootMargin: '120px' });

    const reset = (s: Surf) => {
      if (s.sa || s.la) {
        s.sa = s.la = s.sx = s.sy = 0;
        s.el.style.boxShadow = s.base;
        s.sheen?.style.setProperty('--cka', '0');
      }
    };

    const collect = () => {
      for (const el of Array.from(document.querySelectorAll<HTMLElement>(SURF))) {
        if (seen.has(el) || el.closest('.ck-cur')) continue;
        const cs = getComputedStyle(el);
        let sheen: HTMLElement | null = null;
        if (!el.closest(NO_SHEEN) && el.offsetWidth > 60 && el.offsetHeight > 36) {
          sheen = document.createElement('i');
          sheen.className = 'ck-sheen';
          sheen.setAttribute('aria-hidden', 'true');
          if (cs.position === 'static') el.style.position = 'relative';
          el.append(sheen);
        }
        const s: Surf = {
          el, base: cs.boxShadow === 'none' ? '' : cs.boxShadow,
          lift: lift(el), dark: isDark(el), sheen,
          sx: 0, sy: 0, sa: 0, la: 0,
        };
        surfs.push(s);
        seen.set(el, s);
        io.observe(el);
      }
      surfs = surfs.filter((s) => s.el.isConnected);
    };
    collect();

    let pending = 0;
    const mo = new MutationObserver(() => {
      clearTimeout(pending);
      pending = window.setTimeout(collect, 350);
    });
    mo.observe(document.body, { childList: true, subtree: true });

    /* ---- pointer state ---- */
    let mx = -400, my = -400, rx = -400, ry = -400;
    let sx = 10, sy = 12, alt = 0;
    let inside = false, pressed = false, hot = false, wasHot = false, under = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      mx = e.clientX; my = e.clientY;
      if (!inside) { inside = true; rx = mx; ry = my; root.classList.add('ck-in'); }
      const t = e.target as Element | null;
      if (!t?.closest) return;
      root.classList.toggle('ck-in', !t.closest('input,textarea,select'));
      hot = !!t.closest('a[href],button,[role="tab"],summary');
      under = hot ? 1 : t.closest(SURF) ? 0.5 : 0;
      root.classList.toggle('ck-dk', isDark(t));
    };
    const leave = () => { inside = false; root.classList.remove('ck-in'); };

    addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', leave);
    addEventListener('blur', leave);
    addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse') pressed = true; });
    let popT = 0;
    addEventListener('pointerup', () => {
      if (!pressed) return;
      pressed = false;
      clearTimeout(popT);
      ring.classList.remove('is-pop');
      void ring.offsetWidth;
      ring.classList.add('is-pop');
      popT = window.setTimeout(() => ring.classList.remove('is-pop'), 380);
    });

    /* ---- each frame: the lamp, the sheen, the pointer ---- */
    const ease = rm.matches ? 1 : 0.16;

    const surfaces = () => {
      for (const s of live) {
        const r = s.el.getBoundingClientRect();
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        const nx = Math.max(0, Math.abs(mx - cx) - r.width / 2);
        const ny = Math.max(0, Math.abs(my - cy) - r.height / 2);
        const near = Math.hypot(nx, ny);

        let tx = 0, ty = 0, ta = 0;
        if (inside && near < 620) {
          let dx = cx - mx, dy = cy - my;
          const d = Math.hypot(dx, dy) || 1;
          dx /= d; dy /= d;
          const m = Math.min(11, d * s.lift * 0.085);
          tx = dx * m; ty = dy * m;
          ta = Math.exp(-(near * near) / (2 * 230 * 230));
        }
        s.sx += (tx - s.sx) * ease;
        s.sy += (ty - s.sy) * ease;
        s.sa += (ta - s.sa) * ease;

        if (s.sa > 0.01) {
          const m = Math.hypot(s.sx, s.sy);
          const c = s.dark
            ? `rgba(0,0,0,${(0.4 * s.sa).toFixed(3)})`
            : `rgba(11,31,26,${(0.15 * s.sa).toFixed(3)})`;
          s.el.style.boxShadow =
            `${s.base ? s.base + ',' : ''}${s.sx.toFixed(1)}px ${s.sy.toFixed(1)}px ${(10 + m * 1.6).toFixed(1)}px ${c}`;
        } else if (s.el.style.boxShadow) {
          s.el.style.boxShadow = s.base;
        }

        if (!s.sheen) continue;
        const tl = inside && near < 420 ? Math.exp(-(near * near) / (2 * 145 * 145)) : 0;
        s.la += (tl - s.la) * ease;
        if (s.la > 0.004 || tl) {
          s.sheen.style.setProperty('--ckx', `${(mx - r.left).toFixed(0)}px`);
          s.sheen.style.setProperty('--cky', `${(my - r.top).toFixed(0)}px`);
          s.sheen.style.setProperty('--cka', s.la.toFixed(3));
        }
      }
    };

    let raf = 0;
    const loop = () => {
      raf = requestAnimationFrame(loop);
      surfaces();
      if (!inside) return;

      const k = rm.matches ? 1 : 0.2;
      rx += (mx - rx) * k; ry += (my - ry) * k;
      const sc = pressed ? 0.86 : 1;
      ring.style.transform =
        `translate3d(${rx.toFixed(2)}px,${ry.toFixed(2)}px,0) translate(-50%,-50%) scale(${sc})`;

      /* the pointer flies at one height; light comes from the top left, so a
         lower gap over raised things pulls its shadow in tight */
      const target = pressed ? 0.05 : 1.25 - under;
      alt = rm.matches ? target : alt + (target - alt) * 0.2;
      const o = alt * 12, tsx = o * 0.62, tsy = o * 0.78;
      sx += (tsx - sx) * 0.3; sy += (tsy - sy) * 0.3;
      shade.style.transform =
        `translate3d(${(rx + sx).toFixed(2)}px,${(ry + sy).toFixed(2)}px,0) translate(-50%,-50%) scale(${(sc * (1 + alt * 0.08)).toFixed(3)})`;
      shade.style.setProperty('--ckb', `${(0.8 + alt * 2.6).toFixed(1)}px`);
      shade.style.opacity = (0.95 - alt * 0.35).toFixed(2);

      if (hot !== wasHot) {
        wasHot = hot;
        ring.classList.toggle('is-hot', hot);
        shade.classList.toggle('is-hot', hot);
      }
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(pending);
      clearTimeout(popT);
      mo.disconnect();
      io.disconnect();
      removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', leave);
      removeEventListener('blur', leave);
      for (const s of surfs) { s.el.style.boxShadow = s.base; s.sheen?.remove(); }
      root.classList.remove('ck-on', 'ck-in', 'ck-dk');
      ring.remove(); shade.remove();
    };
  }, []);

  return null;
}
