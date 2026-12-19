'use client';

import { useEffect, useRef } from 'react';

/**
 * One background for the whole page (after unityess.ai): Ivory, with soft brand-colour light
 * (Evergreen, Cyan, Sage, a touch of Gold) drifting behind everything, a faint grid that fades out,
 * and fine grain. It stays put while the sections slide over it; the light also shifts a little with
 * the scroll (each orb at its own rate), so the page feels like it moves through it.
 * Reduced motion: still, no drift.
 */
export default function Backdrop() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    // the page's own height is measured when it changes, not on every scroll: reading it mid-scroll
    // forces a layout of the whole document for a number that is the same as it was last frame
    let max = 1;
    const remeasure = () => { max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight); };
    remeasure();
    const ro = new ResizeObserver(remeasure);
    ro.observe(document.body);
    const on = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        el.style.setProperty('--sp', (window.scrollY / max).toFixed(4));   // 0 at the top, 1 at the foot
      });
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    const onResize = () => { remeasure(); on(); };
    window.addEventListener('resize', onResize);
    return () => { ro.disconnect(); cancelAnimationFrame(raf); window.removeEventListener('scroll', on); window.removeEventListener('resize', onResize); };
  }, []);
  return (
    <div ref={root} className="fx" aria-hidden="true">
      <div className="fx-aurora">
        <span className="fx-orb o1"><i /></span>
        <span className="fx-orb o2"><i /></span>
        <span className="fx-orb o3"><i /></span>
        <span className="fx-orb o4"><i /></span>
      </div>
      <div className="fx-grid" />
      <div className="fx-grain" />
    </div>
  );
}
