'use client';
/**
 * Features page, chapter layout.
 * Four chapters (label, app, platform, security) stacked vertically. Each chapter shows an animated scene next to a list
 * of points; the scene acts out whichever point is highlighted. A sticky index at the top follows the scroll position.
 */
import { useEffect, useRef, useState } from 'react';
import Scene from './scenes';

export type FGroup = { id: string; n: string; name: string; who: string; title: React.ReactNode; intro: string; items: string[]; pills?: { n: string; t: string }[] };

/** How long each point stays highlighted before the next one takes over (ms). */
const AUTO = 5600;
/** A big picture on the left and the points on the right. The point that is lit is the one the picture is acting out. */
/** `live` is true only for the chapter currently in view, so off-screen chapters stay idle. */
function Body({ k, g, live }: { k: number; g: FGroup; live: boolean }) {
  const [j, setJ] = useState(0);          // index of the highlighted point
  const [hold, setHold] = useState(false); // true while the pointer is over the chapter: pauses the auto-advance
  // leaving a chapter resets it to its first point
  useEffect(() => { if (!live) setJ(0); }, [live]);
  // auto-advance; the timer restarts whenever the point changes (including by click)
  useEffect(() => {
    if (!live || hold) return;
    const t = window.setTimeout(() => setJ(v => (v + 1) % g.items.length), AUTO);
    return () => window.clearTimeout(t);
  }, [j, live, hold, g.items.length]);
  return (
    <div className="fcx-body" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      {/* Decorative stage: the pointer position tilts the scene slightly (CSS variables --rx / --ry) */}
      <div className="fcx-stage" aria-hidden="true" onMouseMove={e => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - .5) * 10}deg`); e.currentTarget.style.setProperty('--rx', `${-((e.clientY - r.top) / r.height - .5) * 8}deg`); }} onMouseLeave={e => { e.currentTarget.style.setProperty('--ry', '0deg'); e.currentTarget.style.setProperty('--rx', '0deg'); }}><Scene k={k} step={j} /></div>
      <ul className="fsp">
        {g.items.map((t, i) => (
          <li key={t} className={i === j ? 'on' : i < j ? 'done' : ''}>
            <button type="button" onClick={() => setJ(i)} aria-current={i === j}>
              <i className="n">{String(i + 1).padStart(2, '0')}</i>
              <span>{t}</span>
              <u key={i === j ? `p${j}${hold}` : 'x'} style={i === j && live && !hold ? { animation: `fsp-fill ${AUTO}ms linear forwards` } : undefined} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Renders all chapters plus the sticky index. The active chapter is the last one whose top edge has passed 45% of the viewport. */
export default function Tabs({ groups }: { groups: FGroup[] }) {
  const [a, setA] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  // track the active chapter on scroll/resize, throttled to one update per animation frame
  useEffect(() => {
    let raf = 0;
    const pick = () => {
      raf = 0;
      let best = 0;
      refs.current.forEach((r, k) => { if (r && r.getBoundingClientRect().top <= window.innerHeight * .45) best = k; });
      setA(best);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(pick); };
    pick(); window.addEventListener('scroll', on, { passive: true }); window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); if (raf) cancelAnimationFrame(raf); };
  }, []);
  /** Index click: smooth-scroll to that chapter. */
  const go = (k: number) => refs.current[k]?.scrollIntoView({ behavior: 'smooth', block: 'start' });

  return (
    <section className="fcx" id="features-tour" aria-label="What is inside Checko">
      <nav className="fcx-nav" aria-label="Chapters">
        <div className="fcx-navin">
          {groups.map((g, k) => (
            <button key={g.id} type="button" className={a === k ? 'on' : ''} onClick={() => go(k)}><b>{g.n}</b><span>{g.name}</span></button>
          ))}
          <i className="fcx-ind" style={{ transform: `translateX(${a * 100}%)`, width: `${100 / groups.length}%` }} />
        </div>
      </nav>
      {groups.map((g, k) => (
        <article key={g.id} id={g.id} ref={el => { refs.current[k] = el; }} data-k={k} className="fcx-ch seen">
          <header>
            <span className="fcx-pill"><b>{g.n}</b>For {g.who.toLowerCase()}</span>
            <h2>{g.title}</h2>
            <p className="in">{g.intro}</p>
          </header>
          <Body k={k} g={g} live={a === k} />
          {g.pills && <ul className="fcx-fmt">{g.pills.map(f => <li key={f.n}><b>{f.n}</b><small>{f.t}</small></li>)}</ul>}
        </article>
      ))}
    </section>
  );
}
