'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/** Matches `scroll-padding-top` on html: room for the sticky header above a section we land on. */
const HEADER_ROOM = 96;

let lenis: Lenis | null = null;

/*
 * Anything that moves with the scroll subscribes here instead of running its own rAF: Lenis writes
 * the new scroll position and then calls these in the SAME frame, so what they paint matches where
 * the page actually is. A loop of its own would read the position Lenis wrote on the previous frame
 * and always paint one frame behind — which is what makes a pinned or flying element look like it
 * is sliding loose from the page.
 */
const frameSubs = new Set<() => void>();
export function onScrollFrame(fn: () => void) { frameSubs.add(fn); return () => { frameSubs.delete(fn); }; }

/**
 * Smooth scrolling for the whole page (Lenis), kept in step with GSAP ScrollTrigger.
 * Lenis moves the real window scroll, so every plain scroll listener on the page keeps working.
 * Reduced motion: nothing is installed and the browser scrolls as usual.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const instance = new Lenis({ duration: 1.15 });
    lenis = instance;
    instance.on('scroll', () => { ScrollTrigger.update(); frameSubs.forEach(fn => fn()); });
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    // in-page links (#contact, #trust…) glide through Lenis instead of jumping
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.('a[href^="#"], a[href^="/#"]') as HTMLAnchorElement | null;
      if (!link || (link.pathname && link.pathname !== location.pathname)) return;
      const id = decodeURIComponent(link.hash.slice(1));
      const target = id ? document.getElementById(id) : null;
      if (id && !target) return;
      e.preventDefault();
      scrollToTarget(target ?? 0);
      history.pushState(null, '', id ? `#${id}` : location.pathname);
    };
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('click', onClick);
      gsap.ticker.remove(tick);
      instance.destroy();
      if (lenis === instance) lenis = null;
    };
  }, []);

  // The pinned sections measure where they start once. Fonts, images and the ink headings change the page's height
  // after that, so re-measure every pin whenever the page settles at a new height (not for the change a re-measure
  // makes itself, which would loop).
  useEffect(() => {
    const body = document.body;
    let settled = body.scrollHeight, t = 0;
    const ro = new ResizeObserver(() => {
      clearTimeout(t);
      t = window.setTimeout(() => {
        if (Math.abs(body.scrollHeight - settled) < 3) return;
        ScrollTrigger.refresh();
        settled = body.scrollHeight;
      }, 250);
    });
    ro.observe(body);
    const onRefresh = () => { settled = body.scrollHeight; };
    ScrollTrigger.addEventListener('refresh', onRefresh);
    return () => { ro.disconnect(); clearTimeout(t); ScrollTrigger.removeEventListener('refresh', onRefresh); };
  }, []);
  return null;
}

/** Scroll the page to an element (header room left above it) or to a y position. */
export function scrollToTarget(target: HTMLElement | number | null | undefined) {
  if (target == null) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (lenis) {
    lenis.scrollTo(target, typeof target === 'number' ? {} : { offset: -HEADER_ROOM });
    return;
  }
  const top = typeof target === 'number' ? target : target.getBoundingClientRect().top + window.scrollY - HEADER_ROOM;
  window.scrollTo({ top, behavior: reduced ? 'auto' : 'smooth' });
}
