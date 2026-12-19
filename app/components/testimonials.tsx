'use client';

import { useEffect, useRef, useState } from 'react';
import './voices.css';

/*
 * Section · In their words. The three places sit side by side on a rail that moves along on its
 * own, one to the next; the section is a plain block of the page, so scrolling past it does
 * nothing but scroll. Pointing at it or touching it stops the rail so a quote can be read, and
 * the arrows, the dots, a swipe and the arrow keys all move it by hand.
 * The quotes and logos are Checko's own, carried over word for word from the live site.
 */

type Q = { co: string; ind: string; c: string; bg: string; logo: string; pre: string; hl: string; post: string };

const QS: Q[] = [
  { co: 'Havells India', ind: 'Electricals', c: '#087F8C', bg: 'elec', logo: 'logo-havells',
    pre: 'Checko is a significant milestone in ', hl: 'combating the counterfeit market', post: '.' },
  { co: 'Ashok Leyland', ind: 'Commercial vehicles', c: '#7A1F35', bg: 'cv', logo: 'logo-ashok-leyland',
    pre: 'Every business relies on products that consumers trust. With Checko’s 3D label, customers can ', hl: 'authenticate and be at peace of mind', post: '.' },
  { co: 'Chambal Fertilisers', ind: 'Agriculture', c: '#4EAB47', bg: 'agro', logo: 'logo-chambal',
    pre: 'Checko is a must for seed and crop companies to ', hl: 'fight counterfeiting', post: '. We’ve adopted it and are taking it to the next level.' },
];

const A = '/assets/voices/';
const DWELL = 5200;

const Tick = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);
const Mark = () => (
  <svg className="vx-mark" viewBox="0 0 32 24" aria-hidden="true"><path fill="currentColor" d="M13 24V13.2C13 5.9 8.6 1.2 1.4 0L0 3.3c4.2 1.1 6.4 3.6 6.6 7.4H0V24zM32 24V13.2C32 5.9 27.6 1.2 20.4 0L19 3.3c4.2 1.1 6.4 3.6 6.6 7.4H19V24z" /></svg>
);

export default function Testimonials() {
  const rail = useRef<HTMLDivElement>(null);
  const atRef = useRef(0);
  const [at, setAt] = useState(0);

  const go = (i: number) => {
    const n = QS.length, k = ((i % n) + n) % n;
    atRef.current = k; setAt(k);
  };

  useEffect(() => {
    const rl = rail.current;
    if (!rl) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let timer = 0, held = false, seen = false;
    const stop = () => { if (timer) { window.clearInterval(timer); timer = 0; } };
    const start = () => { stop(); timer = window.setInterval(() => { if (!held && seen) go(atRef.current + 1); }, DWELL); };

    // it moves only while it is on screen, and picks up again each time it comes back
    const io = new IntersectionObserver(es => { seen = es[0].isIntersecting; if (seen) start(); else stop(); }, { threshold: 0.25 });
    io.observe(rl);

    const hold = () => { held = true; };
    const release = () => { held = false; };
    rl.addEventListener('pointerenter', hold);
    rl.addEventListener('pointerleave', release);
    rl.addEventListener('focusin', hold);
    rl.addEventListener('focusout', release);

    let x0: number | null = null;
    const down = (e: TouchEvent) => { x0 = e.touches[0].clientX; hold(); };
    const up = (e: TouchEvent) => {
      if (x0 !== null) {
        const dx = e.changedTouches[0].clientX - x0;
        if (Math.abs(dx) > 40) go(atRef.current + (dx < 0 ? 1 : -1));
      }
      x0 = null; release();
    };
    rl.addEventListener('touchstart', down, { passive: true });
    rl.addEventListener('touchend', up);

    const key = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(atRef.current + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(atRef.current - 1); }
    };
    rl.addEventListener('keydown', key);

    return () => {
      stop(); io.disconnect();
      rl.removeEventListener('pointerenter', hold);
      rl.removeEventListener('pointerleave', release);
      rl.removeEventListener('focusin', hold);
      rl.removeEventListener('focusout', release);
      rl.removeEventListener('touchstart', down);
      rl.removeEventListener('touchend', up);
      rl.removeEventListener('keydown', key);
    };
  }, []);

  return (
    <section className="vx" id="testimonials" aria-labelledby="testimonials-title">
      <div className="vx-head">
        <h2 id="testimonials-title">Brands that put their <span className="hl">name next to ours.</span></h2>
        <p className="vx-sub">Results that speak in our customers&rsquo; own words.</p>
      </div>

      <div className="vx-rail" ref={rail} tabIndex={0} role="group" aria-roledescription="carousel" aria-label="What our customers say">
        <div className="vx-track" style={{ transform: `translate3d(${-at * 100}%, 0, 0)` }}>
          {QS.map((q, i) => (
            <article className="vx-scene" key={q.co} style={{ ['--acc' as string]: q.c }} aria-label={`${q.co}, ${i + 1} of ${QS.length}`}>
              <img className="vx-cover" src={`${A}bg-${q.bg}.webp`} srcSet={`${A}bg-${q.bg}-sm.webp 960w, ${A}bg-${q.bg}.webp 1920w`} sizes="(max-width: 760px) 100vw, 92vw" alt="" loading={i === 0 ? 'eager' : 'lazy'} decoding="async" />
              <div className="vx-scrim" />
              <div className="vx-q">
                <span className="vx-ind"><i />{q.ind}</span>
                <div className="vx-logo"><img src={`${A}${q.logo}.webp`} alt={q.co} /></div>
                <Mark />
                <blockquote>{q.pre}<b>{q.hl}</b>{q.post}</blockquote>
                <div className="vx-who"><span>{q.co}</span><span className="vx-ok"><Tick />Verified customer</span></div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="vx-nav">
        <button type="button" aria-label="Previous customer" onClick={() => go(atRef.current - 1)}>
          <svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 3L5 8l5 5" /></svg>
        </button>
        <div className="vx-count" role="tablist" aria-label="Choose a customer">
          {QS.map((q, i) => (
            <button key={q.co} type="button" role="tab" aria-selected={i === at} aria-label={q.co} className={i === at ? 'on' : undefined} onClick={() => go(i)} />
          ))}
        </div>
        <button type="button" aria-label="Next customer" onClick={() => go(atRef.current + 1)}>
          <svg viewBox="0 0 16 16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 3l5 5-5 5" /></svg>
        </button>
      </div>

    </section>
  );
}
