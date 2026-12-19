'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { INDUSTRIES, USES, LOGOS, type UseKey } from './data';
import Pack from './pack';

/** Industry icons as SVG path data, keyed by industry. */
const ICON: Record<string, string> = {
  drop: 'M12 3s6 6.4 6 10.5A6 6 0 0 1 6 13.5C6 9.4 12 3 12 3z',
  leaf: 'M5 19c0-8 5-13 14-14 0 9-5 14-13 14M5 19l7-7',
  gear: 'M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1',
  bolt: 'M13 3 5 13h6l-1 8 8-10h-6z',
  pill: 'M8.5 15.5 15.5 8.5a3.5 3.5 0 0 1 5 5l-7 7a3.5 3.5 0 0 1-5-5zM12 12l3.5 3.5',
  stamp: 'M9 4h6v6l3 4H6l3-4zM5 18h14v2H5z',
  box: 'M3 7.5 12 3l9 4.5v9L12 21l-9-4.5zM3 7.5 12 12l9-4.5M12 12v9',
  tag: 'M3 12V4h8l10 10-8 8zM7.5 7.5h.01',
  doc: 'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6',
  parcel: 'M3 8l9-5 9 5v8l-9 5-9-5zM7.5 5.5l9 5M12 12v9',
};
export function Icon({ k }: { k: string }) { return <svg viewBox="0 0 24 24" className="ic" aria-hidden="true"><path d={ICON[k]} /></svg>; }

/** The section holds still while you scroll, and the industries step down the list one by one, each with its own card.
 *  Click one to jump to it. On a phone it does not hold: tap an industry. */
export default function Explorer({ children }: { children?: React.ReactNode }) {
  const box = useRef<HTMLElement>(null);
  const [idx, setIdx] = useState(0);                    // industry currently shown
  const [p, setP] = useState(0);                        // scroll progress through the pinned section, 0 to 1
  const [use, setUse] = useState<UseKey | null>(null);  // active use-case filter, if any
  const N = INDUSTRIES.length;
  /** The pinned (scroll-driven) layout only applies on screens wider than 960px. */
  const pinned = () => window.matchMedia('(min-width: 961px)').matches;
  /** Jumps to industry `i`: scrolls the pinned track to that industry's slice, or the section top on small screens. */
  const scrollToIdx = useCallback((i: number) => {
    const el = box.current; if (!el) return;
    if (!pinned()) { setIdx(i); el.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (el.offsetHeight - window.innerHeight) * ((i + .5) / N), behavior: 'smooth' });
    setIdx(i);
  }, [N]);
  // scroll-driven: progress through the pinned section picks the industry. Also handles #hash deep links and the
  // 'ck-usecase' event (fired by the use-case picker) which filters and jumps to the first matching industry.
  useEffect(() => {
    let raf = 0;
    const calc = () => {
      raf = 0; const el = box.current; if (!el || !pinned()) return;
      const r = el.getBoundingClientRect();
      const v = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - window.innerHeight)));
      setP(v); setIdx(Math.min(N - 1, Math.floor(v * N)));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(calc); };
    window.addEventListener('scroll', on, { passive: true }); window.addEventListener('resize', on);
    const h = () => { const i = INDUSTRIES.findIndex(x => x.id === location.hash.slice(1)); if (i >= 0) setTimeout(() => scrollToIdx(i), 80); };
    h(); window.addEventListener('hashchange', h);
    const u = (e: Event) => {
      const k = (e as CustomEvent<UseKey | null>).detail; setUse(k);
      const i = k ? INDUSTRIES.findIndex(x => x.uses.includes(k)) : 0; scrollToIdx(Math.max(0, i));
    };
    window.addEventListener('ck-usecase', u);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on); window.removeEventListener('resize', on); window.removeEventListener('hashchange', h); window.removeEventListener('ck-usecase', u); };
  }, [N, scrollToIdx]);
  // number of industries that match the active filter
  const n = use ? INDUSTRIES.filter(i => i.uses.includes(use)).length : N;
  const cur = INDUSTRIES[idx];
  return (
    <section ref={box} className="ix-find ixs-pin" id="find" aria-labelledby="ix-s1">
     <div className="ixs-sticky"><div className="abp-wrap">
      {children}
    <div className="ixs">
      {use && (
        <div className="ixs-note" role="status">
          <span>Showing industries that use <b>{USES[use].name}</b> ({n} of {INDUSTRIES.length})</span>
          <button type="button" onClick={() => setUse(null)}>Show all</button>
        </div>
      )}
      <div className="ixs-grid">
        <div className="ixs-side">        <ul className="ixs-tabs" role="tablist" aria-label="Industries">
          {INDUSTRIES.map((x, i) => {
            const hit = !use || x.uses.includes(use);
            return (
              <li key={x.id} role="presentation">
                <button type="button" role="tab" aria-selected={i === idx} className={`${i === idx ? 'on' : ''}${hit ? '' : ' dim'}`} onClick={() => scrollToIdx(i)}>
                  <small>{String(i + 1).padStart(2, '0')}</small><Icon k={x.icon} /><b>{x.name}</b>
                </button>
              </li>
            );
          })}
        </ul><p className="ixs-pick"><span>Scroll to explore</span><i style={{ transform: `scaleX(${p.toFixed(3)})` }} /></p></div>
        <div className="ixs-card" key={cur.id} role="tabpanel" aria-label={cur.name}>
          <div className={`ixs-photo${cur.img ? '' : ' nophoto'}`}>
            {cur.img ? <Pack img={cur.img} className="ixs-px" /> : <Icon k={cur.icon} />}
            {cur.img && <><i className="ixs-scan" /><span className="ixs-ok"><svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>Genuine</span></>}
            <span className="ixs-badge">{String(idx + 1).padStart(2, '0')} · {cur.name}</span>
          </div>
          <div className="ixs-info">
            <div className="ixs-blk rk"><small>The risk</small><h3>{cur.risk}</h3></div>
            <div className="ixs-blk ft"><small>How Checko helps</small><p>{cur.fit}</p></div>
            <div className="ixs-blk us"><small>Used for</small><ul className="tags">{cur.uses.map(u => <li key={u} className={u === use ? 'on' : ''}>{USES[u].name}</li>)}</ul></div>
            <div className="ixs-blk tb"><small>Trusted by</small>
            {cur.by.length ? (
              <ul className="by">{cur.by.map(b => <li key={b}>{LOGOS[b] ? <img src={`/assets/logos/${LOGOS[b]}`} alt={b} loading="lazy" /> : <span>{b}</span>}</li>)}</ul>
            ) : <p className="soft">Talk to our team for references in this category.</p>}</div>
          </div>
        </div>
      </div>
    </div>
     </div></div>
    </section>
  );
}
