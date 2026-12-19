'use client';

import { useEffect, useRef } from 'react';

/*
 * Scroll life for the Solutions page, all written as CSS variables so nothing re-renders:
 *  - a reading line at the top of the screen,
 *  - --dy on each solution panel (-1 → 1 as it crosses the screen) so its giant number, its picture and its words
 *    drift at different speeds,
 *  - the jump card of the solution on screen lights up.
 */
export default function SolutionsFx() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const panels = [...document.querySelectorAll<HTMLElement>('.svp-row .svp-panel')];
    const jumps = [...document.querySelectorAll<HTMLElement>('.svp-jump')];
    let raf = 0, active = -1;
    const update = () => {
      raf = 0;
      const vh = innerHeight;
      const max = document.documentElement.scrollHeight - vh;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0})`;
      let best = -1, bestD = 1e9;
      panels.forEach((p, i) => {
        const r = p.getBoundingClientRect();
        const dy = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / (vh * 0.9)));
        p.style.setProperty('--dy', dy.toFixed(3));
        const d = Math.abs(r.top + r.height / 2 - vh / 2);
        if (r.bottom > 0 && r.top < vh && d < bestD) { bestD = d; best = i; }
      });
      if (best !== active) { active = best; jumps.forEach((j, i) => j.classList.toggle('on', i === best)); }
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    return () => { removeEventListener('scroll', queue); removeEventListener('resize', queue); cancelAnimationFrame(raf); };
  }, []);

  return <div className="abp-prog" aria-hidden="true"><div ref={bar} /></div>;
}
