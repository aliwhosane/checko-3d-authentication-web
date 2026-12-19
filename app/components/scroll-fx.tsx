'use client';

import { useEffect, type CSSProperties } from 'react';

/**
 * Scroll-to-experience, in the manner of Apple's product pages: elements are not timed, they are scrubbed.
 * As an element travels up the screen its progress (0 → 1) is written to a CSS variable, and the styles
 * in globals.css turn that number into movement, scale and light. Scroll back and it plays in reverse.
 *
 *   data-sx="rise"   fades up into place            --p
 *   data-sx="zoom"   starts small and grows to full --p
 *   data-sx="words"  a sentence lights up word by word --p (see <Words>)
 *   data-sx="lift"   drifts for depth as it passes     --q  (-1 → 1)
 *   data-sx="out"    the hero lets go as it leaves  --o
 *
 * Reduced motion: nothing is scrubbed, everything is simply shown.
 */
export default function ScrollFx() {
  useEffect(() => {
    const root = document.documentElement;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { root.classList.add('sx-off'); return; }
    const els = [...document.querySelectorAll<HTMLElement>('[data-sx]')];
    const last = new WeakMap<HTMLElement, number>();
    const clamp = (v: number) => Math.max(0, Math.min(1, v));
    const smooth = (v: number) => v * v * (3 - 2 * v);
    let raf = 0;

    // one element's own progress, written only when it actually changed
    const measure = (el: HTMLElement, vh: number) => {
      const r = el.getBoundingClientRect();
      const kind = el.dataset.sx;
      let name = '--p', v: number;
      if (kind === 'out') { name = '--o'; v = clamp(-r.top / (r.height * 0.75)); }
      else if (kind === 'words') v = clamp((vh * 0.9 - r.top) / (vh * 0.42));
      else if (kind === 'lift') {
        // depth: -1 when the element sits low on the screen, +1 when it has risen past the middle
        name = '--q';
        v = Math.max(-1, Math.min(1, ((vh / 2 - (r.top + r.height / 2)) / (vh / 2))));
      }
      else v = smooth(clamp((vh * 0.99 - r.top) / (vh * 0.5)));
      const q = Math.round(v * 500) / 500;
      if (last.get(el) === q) return;
      last.set(el, q);
      el.style.setProperty(name, String(q));
    };

    // Measuring an element costs a layout, so each frame measures only the ones near the screen.
    // The rest cannot be changing anyway, and measuring all of them every frame is what makes a
    // scroll stutter on a phone. One last measurement as an element leaves settles it at its end.
    const near = new Set<HTMLElement>();
    const io = new IntersectionObserver(entries => {
      for (const e of entries) {
        const el = e.target as HTMLElement;
        if (e.isIntersecting) near.add(el);
        else if (near.delete(el)) measure(el, window.innerHeight);
      }
    }, { rootMargin: '320px 0px 320px 0px' });
    els.forEach(el => io.observe(el));

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      for (const el of near) measure(el, vh);
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => { window.removeEventListener('scroll', queue); window.removeEventListener('resize', queue); cancelAnimationFrame(raf); io.disconnect(); };
  }, []);
  return null;
}

/** A sentence that lights up word by word as it scrolls into view. */
export function Words({ children }: { children: string }) {
  const w = children.split(' ');
  return (
    <span className="sx-words" data-sx="words" style={{ '--n': w.length } as CSSProperties}>
      {w.map((t, i) => <span key={i} className="sx-w" style={{ '--i': i } as CSSProperties}>{t}{i < w.length - 1 ? ' ' : ''}</span>)}
    </span>
  );
}
