'use client';

import { useEffect, useRef } from 'react';

/* A thin Checko-green-to-gold line under the header that fills as the page is read. */
export default function ScrollBar() {
  const bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = bar.current; if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      el.style.transform = `scaleX(${max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0})`;
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    return () => { removeEventListener('scroll', queue); removeEventListener('resize', queue); cancelAnimationFrame(raf); };
  }, []);
  return <div className="abp-prog" aria-hidden="true"><div ref={bar} /></div>;
}
