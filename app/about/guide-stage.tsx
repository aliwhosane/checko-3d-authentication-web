'use client';

import { useEffect, useRef, useState } from 'react';
import { SceneScience, SceneSimple, SceneScale } from './guide-scenes';
import './guide-stage.css';
import { useStill } from '../components/use-still';

/*
 * "What guides us", laid out exactly like the Solutions block on the home page: a numbered tab strip, and one big
 * ticket below it (picture on the left, words and a short list on the right). The section holds still while you
 * scroll, and the tabs, the ticket and its scene follow the scroll. It reuses the Solutions styles (sx2-*).
 * Every fact comes from about-data.ts and the pages it links to.
 */

type Item = { title: string; text: string };
type Kind = 'auth' | 'engage' | 'trace';

const ICON: Record<string, string> = {
  patent: 'M7 3h8l4 4v14H7zM15 3v4h4M10 12h6M10 16h4',
  lab: 'M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M8 15h8',
  award: 'M12 14a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM8.5 13.5 7 21l5-3 5 3-1.5-7.5',
  check: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 12.5l3 3 5-6',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  phone: 'M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM11 18h2',
  sun: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5',
  box: 'M3 7.5 12 3l9 4.5v9L12 21l-9-4.5zM3 7.5 12 12l9-4.5M12 12v9',
  globe: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18',
  route: 'M5 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM19 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM7 17h6a3 3 0 0 0 0-6h-2a3 3 0 0 1 0-6h6',
  grid: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
};

const MORE: { kind: Kind; who: string; feat: [string, string][]; cta: string; href: string }[] = [
  { kind: 'auth', who: 'Backed by research', cta: 'How the label works', href: '/features',
    feat: [['lab', 'Born at IIT Kanpur'], ['patent', 'Patents in India and US'], ['award', 'Recognised by IESA'], ['check', 'Claims backed by research']] },
  { kind: 'engage', who: 'Made for shoppers', cta: 'See how it works', href: '/how-it-works',
    feat: [['clock', 'Takes seconds'], ['phone', 'Any smartphone'], ['sun', 'Any light'], ['check', 'No special hardware']] },
  { kind: 'trace', who: 'Proven at scale', cta: 'Explore industries', href: '/industries',
    feat: [['box', '400M+ products protected'], ['grid', '10+ industries'], ['route', 'Factory to shopper'], ['globe', 'Real devices, real networks']] },
];

const Ico = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);
const clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));

export default function GuideStage({ items }: { items: Item[] }) {
  const N = items.length;
  const root = useRef<HTMLDivElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLDivElement>(null);
  const bars = useRef<(HTMLElement | null)[]>([]);
  const still = useStill();
  const [wide, setWide] = useState(false);
  const [cur, setCur] = useState(0);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const mq = matchMedia('(min-width: 980px) and (min-height: 700px)');
    const on = () => setWide(mq.matches && !still);
    on(); mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [still]);

  useEffect(() => {
    const el = root.current; if (!el) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.1 });
    io.observe(el);
    if (!wide) return () => io.disconnect();
    let raf = 0;
    const fit = () => {
      const t = tabs.current, h = head.current;
      if (t && h) el.style.setProperty('--tabs-h', `${t.offsetHeight + h.offsetHeight + 84}px`);
    };
    const update = () => {
      raf = 0;
      const range = el.offsetHeight - innerHeight;
      const v = clamp(-el.getBoundingClientRect().top / range, 0, 0.9999) * N;
      const k = Math.floor(v);
      setCur(c => (c === k ? c : k));
      bars.current.forEach((b, i) => { if (b) b.style.transform = `scaleX(${clamp(v - i).toFixed(3)})`; });
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(update); };
    fit(); update();
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', () => { fit(); queue(); });
    return () => { io.disconnect(); removeEventListener('scroll', queue); cancelAnimationFrame(raf); };
  }, [wide, N]);

  const go = (i: number) => {
    const el = root.current; if (!el) return;
    if (!wide) { setCur(i); return; }
    const range = el.offsetHeight - innerHeight;
    scrollTo({ top: el.getBoundingClientRect().top + scrollY + range * ((i + 0.05) / N), behavior: 'smooth' });
  };

  return (
    <div className={`gs2${wide ? ' pin' : ''}`} ref={root}>
      <div className="gs2-stick">
        <div className="gs2-head" ref={head}>
          <span className="problem-pill">Our principles</span>
          <h2 id="abp-guide-title">What <span className="hl">guides</span> us.</h2>
        </div>
        <div className={`sx2-frame${wide ? ' pinned' : ''}`}>
          <div className="sx2-tabs" ref={tabs} role="tablist" aria-label="Our principles">
            {items.map((it, i) => (
              <button key={it.title} type="button" role="tab" aria-selected={i === cur} className={`sx2-tab t-${MORE[i].kind}${i === cur ? ' on' : ''}`} onClick={() => go(i)}>
                <span className="sx2-num">0{i + 1}</span>
                <b>{it.title}</b>
                <span className="sx2-q">{it.text}</span>
                <i className="sx2-bar"><em ref={el => { bars.current[i] = el; }} /></i>
              </button>
            ))}
          </div>
          <div className="sx2-stage">
            {items.map((it, i) => {
              const m = MORE[i];
              const on = wide ? i === cur : true;
              const live = wide ? seen && i === cur : seen;
              return (
                <article key={it.title} className={`sx2-panel p-${m.kind}${on ? ' on' : ''}`} role="tabpanel" aria-label={it.title} aria-hidden={wide && !on}>
                  <div className={`sx2-pane k-${m.kind}${live ? ' on' : ''} gs2-pane`}>
                    <div className={`gs2-vis${live ? '' : ' paused'}`}>{i === 0 ? <SceneScience /> : i === 1 ? <SceneSimple /> : <SceneScale still={still} />}</div>
                  </div>
                  <div className="sx2-copy">
                    <span className="sx2-tag">{m.who}</span>
                    <h3>{it.title}</h3>
                    <p className="sx2-body">{it.text}</p>
                    <ul className="sx2-feat">{m.feat.map(([d, t]) => <li key={t}><Ico d={ICON[d]} />{t}</li>)}</ul>
                    <a className="sx2-cta" href={m.href}>{m.cta}<span aria-hidden="true">→</span></a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
