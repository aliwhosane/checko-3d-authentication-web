'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrollToTarget } from './smooth-scroll';
import SolutionViz from './solutions-viz/SolutionViz';

gsap.registerPlugin(ScrollTrigger);

/*
 * Section · Solutions — "Everything your brand needs. All in one place."
 * The four Checko products, laid out like stric.com.br's product block (see the Solutions component below).
 */

/** The four products, in the order they appear. */
type Kind = 'auth' | 'engage' | 'trace' | 'insights';
/** Copy for each product tab/panel. `n` is the position number, `q` the question, `strong` an optional emphasised line. */
const CARDS: { kind: Kind; n: string; name: string; q: string; h: [string, string, string]; body: string; strong?: string; cta: string; label: string; href: string }[] = [
  {
    kind: 'auth', n: '01', name: 'Checko Authenticate', label: 'Authenticate', href: '/solutions#authenticate',
    q: 'Can your product prove it’s genuine?', h: ['Can your product', '', 'prove it’s genuine?'],
    body: 'Checko’s tactile 3D label uses AI to distinguish genuine depth from a flat copy, instantly proving authenticity.',
    strong: 'Any smartphone. Anytime. Anywhere.', cta: 'Explore Checko Authenticate',
  },
  {
    kind: 'engage', n: '02', name: 'Checko Engage', label: 'Engage', href: '/solutions#engage',
    q: 'Can your product talk to your customers?', h: ['Can your product talk', '', 'to your customers?'],
    body: 'Connect with customers through every genuine purchase — with warranty registration, loyalty programmes, product demos, offers and personalised experiences.',
    cta: 'Explore Checko Engage',
  },
  {
    kind: 'trace', n: '03', name: 'Checko Trace', label: 'Trace', href: '/solutions#trace',
    q: 'Can you trust every step of your supply chain?', h: ['Can you trust every step', '', 'of your supply chain?'],
    body: 'Authenticate products as they move through the supply chain — from factory to shelf. Verify movement at every stage and identify diversion, tampering or anomalies before they become bigger problems.',
    cta: 'Explore Checko Trace',
  },
  {
    kind: 'insights', n: '04', name: 'Checko Insights', label: 'Insights', href: '/solutions#insights',
    q: 'Are you listening to every signal?', h: ['Are you listening', 'to ', 'every signal?'],
    body: 'Turn product interactions into actionable market intelligence. Understand genuine demand, discover consumer behaviour, identify suspicious activity and see what is happening across regions in real time.',
    cta: 'Explore Checko Insights',
  },
];

/** Four features per product, each with a small icon (stroke paths on a 24 grid). */
const FEAT: Record<Kind, [string, string][]> = {
  auth: [
    ['<path d="M12 3l8 4v5c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V7z"/><path d="M9 12l2 2 4-4"/>', 'A raised 3D pattern that no printer can copy'],
    ['<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>', 'Verified in seconds'],
    ['<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>', 'Anywhere, Anytime and by Anyone'],
    ['<path d="M4 12h4l2-5 4 10 2-5h4"/>', 'AI reads depth, not a photo'],
  ],
  engage: [
    ['<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 14l2 2 3-4"/>', 'Warranty registration'],
    ['<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>', 'Loyalty programmes'],
    ['<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9l5 3-5 3z"/>', 'Product demos'],
    ['<path d="M3 12V4h8l10 10-7 7z"/><circle cx="7.5" cy="7.5" r="1.5"/>', 'Personalised offers'],
  ],
  trace: [
    ['<path d="M3 21V9l6-4v4l6-4v4l6-4v16z"/>', 'From factory to shelf'],
    ['<path d="M4 7h11l5 5-5 5H4z"/>', 'Every supply chain node'],
    ['<path d="M12 3L2 20h20z"/><path d="M12 9v5M12 17h.01"/>', 'Diversion alerts'],
    ['<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>', 'Tampering flagged'],
  ],
  insights: [
    ['<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', 'Genuine demand by region'],
    ['<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M17 11a3 3 0 1 0 0-6M21.5 20c0-2.6-1.6-4.5-4-5.2"/>', 'Consumer behaviour'],
    ['<circle cx="11" cy="11" r="7"/><path d="M16 16l5 5"/>', 'Suspicious activity spotted'],
    ['<path d="M3 12h4l3 7 4-14 3 7h4"/>', 'Live, across every market'],
  ],
};
const Ico = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: d }} />
);

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/*
 * Laid out after stric.com.br's product block: a header (headline left, lead right) in a rounded frame,
 * then a ruled row of the four products as tabs, then one product at a time: its visual on its own colour
 * pane on the left, its tag, question, description and four features on the right.
 * Wider screens: the block pins and scrolling moves through the four products; the active tab rises and
 * a line fills under it as you go. Small screens: the four products simply stack.
 */
/** The ticket's punch sits where the picture meets the words; that point moves, so it is measured. */
function useTicketCut(host: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const set = () => {
      for (const panel of el.querySelectorAll<HTMLElement>('.sx2-panel')) {
        const pane = panel.querySelector<HTMLElement>('.sx2-pane');
        if (pane) panel.style.setProperty('--cut', `${pane.offsetHeight}px`);
      }
    };
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    el.querySelectorAll('.sx2-pane').forEach(p => ro.observe(p));
    return () => ro.disconnect();
  }, [host]);
}

/** Shrinks each panel's copy (never past the design's size) when it would not fit beside its animation. */
function useCopyFit(host: React.RefObject<HTMLDivElement | null>, pinned: boolean) {
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const copies = [...el.querySelectorAll<HTMLElement>('.sx2-copy')];
    const fit = () => copies.forEach(copy => {
      copy.style.removeProperty('--fit');
      if (!pinned) return;
      const cs = getComputedStyle(copy);
      const room = copy.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      const kids = [...copy.children] as HTMLElement[];
      if (!kids.length || room <= 0) return;
      // the copy's natural height, to the fraction of a pixel: each item's height plus its top margin
      // (rect heights ignore the rise-in transform, and fractions keep the button from ending a pixel past the card)
      const natural = () => kids.reduce((h, k, i) => { const ks = getComputedStyle(k); return h + k.getBoundingClientRect().height + (i ? parseFloat(ks.marginTop) : 0) + (i < kids.length - 1 ? parseFloat(ks.marginBottom) : 0); }, 0);
      // the design's sizes are scale 1; only shrink when the copy would not fit beside the animation
      copy.style.setProperty('--fit', '1');
      if (natural() <= room + 0.5) return;
      let lo = 0.6, hi = 1;
      for (let n = 0; n < 12; n++) {
        const mid = (lo + hi) / 2;
        copy.style.setProperty('--fit', String(mid));
        if (natural() <= room + 0.5) lo = mid; else hi = mid;
      }
      // the largest scale that still fits
      copy.style.setProperty('--fit', lo.toFixed(4));
    });
    fit();
    // again after a resize (the panel height follows the window) and once the web fonts have loaded
    let raf = 0;
    const again = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(fit); };
    const ro = new ResizeObserver(again);
    ro.observe(el);
    el.querySelectorAll('.sx2-pane').forEach(p => ro.observe(p));
    window.addEventListener('resize', again);
    let live = true;
    document.fonts?.ready.then(() => { if (live) fit(); });
    return () => { live = false; cancelAnimationFrame(raf); ro.disconnect(); window.removeEventListener('resize', again); copies.forEach(c => c.style.removeProperty('--fit')); };
  }, [host, pinned]);
}

/** The Solutions section: tabs, one product panel at a time, pinned on wide screens. */
export default function Solutions() {
  const frame = useRef<HTMLDivElement>(null);
  const stageHost = useRef<HTMLDivElement>(null);
  const bars = useRef<(HTMLElement | null)[]>([]);
  const [cur, setCur] = useState(0);            // active product index
  const [pinned, setPinned] = useState(false);  // true while the scroll-pinned layout is active (wide screens)
  const [seen, setSeen] = useState(false);      // the section has reached the viewport
  const [shown, setShown] = useState<number[]>([]);   // stacked: each product starts its animation when it scrolls into view
  const trigR = useRef<ScrollTrigger | null>(null); // the pin's ScrollTrigger (null when stacked)
  const curR = useRef(0);                           // mirror of `cur` readable inside the scroll callback
  const N = CARDS.length;
  useTicketCut(stageHost);
  useCopyFit(stageHost, pinned);

  // the tab row's height decides how much is left for the panel; it moves with width, so it is measured
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const tabs = el.querySelector<HTMLElement>('.sx2-tabs');
    if (!tabs) return;
    const set = () => el.style.setProperty('--tabs-h', `${Math.round(tabs.getBoundingClientRect().height)}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(tabs);
    return () => ro.disconnect();
  }, []);

  // visibility + pinning: mark the section as seen, start each stacked panel when it scrolls in, and (wide screens only)
  // pin the block so scrolling steps through the products and fills each tab's progress bar
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setSeen(true); }, { threshold: 0.2 });
    io.observe(el.querySelector('.sx2-tabs') ?? el);
    const panels = [...el.querySelectorAll<HTMLElement>('.sx2-panel')];
    const pio = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { const k = panels.indexOf(e.target as HTMLElement); setShown(v => (v.includes(k) ? v : [...v, k])); } });
    }, { threshold: 0.3 });
    panels.forEach(p => pio.observe(p));
    const mm = gsap.matchMedia();
    mm.add('(min-width: 980px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)', () => {
      setPinned(true);
      const trig = ScrollTrigger.create({
        trigger: el, start: 'top 76px', end: `+=${N * 38}%`, pin: true, invalidateOnRefresh: true,
        refreshPriority: 1,   // after the hero's and Problem's pins (page order)
        onUpdate: self => {
          const t = clamp(self.progress, 0, 0.9999) * N, k = Math.floor(t);
          if (k !== curR.current) { curR.current = k; setCur(k); }
          bars.current.forEach((b, i) => { if (b) b.style.transform = `scaleX(${clamp(t - i, 0, 1).toFixed(3)})`; });
        },
      });
      trigR.current = trig;
      return () => { trigR.current = null; setPinned(false); bars.current.forEach(b => { if (b) b.style.transform = ''; }); };
    });
    return () => { io.disconnect(); pio.disconnect(); mm.revert(); };
  }, [N]);

  /** Tab click: in the pinned layout scroll to that product's slice of the pin; otherwise switch directly. */
  const go = (i: number) => {
    const t = trigR.current;
    if (!t) { setCur(i); return; }
    scrollToTarget(t.start + (t.end - t.start) * ((i + 0.02) / N));
  };

  return (
    <section className="solutions sx2" id="solutions" aria-labelledby="solutions-title">
      <div className="sx2-head">
        <div className="sx2-head-l">
          <h2 id="solutions-title">Everything your brand needs. <span className="hl">All in one place.</span></h2>
        </div>
        <p className="sx2-lead">From proving product authenticity to protecting supply chain integrity, connecting with customers and uncovering market intelligence, Checko turns every product interaction into intelligence and action.</p>
      </div>

      {/* GSAP wraps the pinned frame in a spacer; this div is React's, so React never loses track of the frame */}
      <div className="pin-host">
      <div ref={frame} className={`sx2-frame${pinned ? ' pinned' : ''}`}>
        <div className="sx2-tabs" role="tablist" aria-label="Checko solutions">
          {CARDS.map((c, i) => (
            <button key={c.kind} type="button" role="tab" aria-selected={i === cur} className={`sx2-tab t-${c.kind}${i === cur ? ' on' : ''}`} onClick={() => go(i)}>
              <span className="sx2-num">{c.n}</span>
              <b>{c.name}</b>
              <span className="sx2-q">{c.q}</span>
              <i className="sx2-bar"><em ref={el => { bars.current[i] = el; }} /></i>
            </button>
          ))}
        </div>

        <div className="sx2-stage" ref={stageHost}>
          {CARDS.map((c, i) => {
            const on = pinned ? i === cur : true;
            const live = pinned ? seen && i === cur : shown.includes(i);
            return (
              <article key={c.kind} className={`sx2-panel p-${c.kind}${on ? ' on' : ''}`} role="tabpanel" aria-label={c.name} aria-hidden={pinned && !on}>
                <div className={`sx2-pane k-${c.kind}${live ? ' on' : ''}`}>
                  <SolutionViz kind={c.kind} on={live} />
                </div>
                <div className="sx2-copy">
                  <h3>{c.h[0]}<br />{c.h[1]}<span className="g">{c.h[2]}</span></h3>
                  <p className="sx2-body">{c.body}</p>
                  <ul className="sx2-feat">
                    {FEAT[c.kind].map(([d, t]) => <li key={t}><Ico d={d} />{t}</li>)}
                  </ul>
                  <a className="sx2-cta" href={c.href}>{c.cta}<span aria-hidden="true">→</span></a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      </div>
    </section>
  );
}
