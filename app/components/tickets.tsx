'use client';

import { useEffect } from 'react';

/**
 * Every card on the page is torn from the same roll. The punch and the dashed line have to land in a gap —
 * under a poster, above a footer — and those move with the content, so each card is measured and told where
 * its tear runs (--cutT, from the top of the card). The look itself lives in globals.css.
 */

/** card selector, the child the tear follows, and whether the tear sits below it or above it */
const RULES: [string, string, 'below' | 'above'][] = [
  ['.kc-card', '.kc-poster', 'below'],
  ['.yt-card', '.yt-poster', 'below'],
  ['.bd-card', 'footer', 'above'],
  ['.form-card', '.optin', 'above'],
];

export default function Tickets() {
  useEffect(() => {
    const ro = new ResizeObserver(() => measure());
    let raf = 0;

    const measure = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        for (const [card, child, side] of RULES) {
          for (const el of document.querySelectorAll<HTMLElement>(card)) {
            const kid = el.querySelector<HTMLElement>(child);
            if (!kid) continue;
            const a = el.getBoundingClientRect(), b = kid.getBoundingClientRect();
            // cards deeper in a deck are scaled down, so measurements are brought back to layout pixels
            const k = el.offsetWidth ? a.width / el.offsetWidth : 1;
            let cut: number;
            if (side === 'below') cut = (b.bottom - a.top) / k;
            else {
              const prev = kid.previousElementSibling?.getBoundingClientRect();
              cut = prev ? ((prev.bottom + b.top) / 2 - a.top) / k : (b.top - a.top) / k - 22;
            }
            if (cut > 24 && cut < el.offsetHeight - 24) el.style.setProperty('--cutT', `${Math.round(cut)}px`);
          }
        }
      });
    };

    for (const [card] of RULES) {
      for (const el of document.querySelectorAll<HTMLElement>(card)) ro.observe(el);
    }
    measure();
    const ready = document.fonts ? document.fonts.ready : Promise.resolve();
    ready.then(measure);
    addEventListener('resize', measure);
    return () => { ro.disconnect(); cancelAnimationFrame(raf); removeEventListener('resize', measure); };
  }, []);
  return null;
}
