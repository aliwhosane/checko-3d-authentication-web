'use client';
import { useEffect, useRef, useState } from 'react';
import { INDUSTRIES, USES, type UseKey } from './data';
import { Icon } from './explorer';

/** Pick a use case, see which industries rely on it. Cycles by itself until you touch it. */
export default function Uses() {
  const keys = Object.keys(USES) as UseKey[];
  const [a, setA] = useState(0);
  const [auto, setAuto] = useState(true);
  const [hold, setHold] = useState(false);
  const [seen, setSeen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const k = keys[a];
  const hits = INDUSTRIES.filter(x => x.uses.includes(k));

  // only run the auto-cycle while the block is on screen
  useEffect(() => {
    const el = box.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    io.observe(el); return () => io.disconnect();
  }, []);
  // auto-cycle through the use cases; stops after a manual pick, on hover, off-screen or with reduced motion
  useEffect(() => {
    if (!auto || hold || !seen || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => setA(v => (v + 1) % keys.length), 3800);
    return () => clearTimeout(t);
  }, [a, auto, hold, seen, keys.length]);

  /** Manual selection ends the auto-cycle. */
  const pick = (i: number) => { setA(i); setAuto(false); };
  return (
    <div className="ixu" ref={box} data-rv onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
      <ul className="ixu-list" role="tablist" aria-label="Use cases">
        {keys.map((u, i) => {
          const n = INDUSTRIES.filter(x => x.uses.includes(u)).length;
          return (
            <li key={u}>
              <button type="button" role="tab" aria-selected={i === a} className={i === a ? 'on' : ''} onClick={() => pick(i)}>
                <small>{String(i + 1).padStart(2, '0')}</small>
                <b>{USES[u].name}</b>
                <em>{n}<span>/{INDUSTRIES.length}</span></em>
                <i className="bar"><u style={{ width: `${(n / INDUSTRIES.length) * 100}%` }} /></i>
                {i === a && auto && seen && !hold && <i key={`t${a}`} className="timer" />}
              </button>
            </li>
          );
        })}
      </ul>
      <div className="ixu-stage" role="tabpanel" aria-live="polite">
        <div className="ixu-head" key={k}>
          <span className="ixu-count"><b>{hits.length}</b> of {INDUSTRIES.length} industries</span>
          <h3>{USES[k].name}</h3>
          <p>{USES[k].d}</p>
        </div>
        <ul className="ixu-grid">
          {INDUSTRIES.map((x, i) => {
            const on = x.uses.includes(k);
            return (
              <li key={x.id} className={on ? 'on' : ''} style={{ ['--i' as string]: i }}>
                <button type="button" tabIndex={on ? 0 : -1} onClick={() => { location.hash = x.id; }}>
                  <span className="ic-wrap"><Icon k={x.icon} /></span>
                  <b>{x.name}</b>
                  <svg className="tick" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
                </button>
              </li>
            );
          })}
        </ul>
        <button type="button" className="ixu-go" onClick={() => window.dispatchEvent(new CustomEvent('ck-usecase', { detail: k }))}>
          Show these in the showcase <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  );
}
