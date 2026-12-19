'use client';

import { useRef, useState, useEffect } from 'react';
import Image from 'next/image';
import { animate, motion, useInView } from 'framer-motion';
import { useStill } from '../components/use-still';

/*
 * "What guides us": three tickets, cut from the same roll as the industries card on the home page
 * (scene on top, a punched dashed tear, the words below). Each scene plays by itself while it is on screen:
 * Orbiting Circles, a phone scan, an Animated Beam route and a Number Ticker. Every fact comes from about-data.ts.
 */

type Item = { title: string; text: string };

/* ---------- small building blocks ---------- */

export function Ticker({ to, suffix = '', still }: { to: number; suffix?: string; still: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const [v, setV] = useState(still ? to : 0);
  useEffect(() => {
    if (still || !seen) return;
    const c = animate(0, to, { duration: 1.8, ease: [0.22, 1, 0.36, 1], onUpdate: x => setV(Math.round(x)) });
    return () => c.stop();
  }, [seen, to, still]);
  return <span ref={ref}>{v}{suffix}</span>;
}

function Ticket({ className, children, i, still }: { className: string; children: React.ReactNode; i: number; still: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  const live = useInView(ref, { amount: 0.35 });
  // the card leans toward the cursor and a light follows it, as the cards on the home page do
  const aim = (e: React.PointerEvent<HTMLLIElement>) => {
    if (e.pointerType !== 'mouse' || still) return;
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${x * 100}%`); el.style.setProperty('--my', `${y * 100}%`);
    el.style.setProperty('--rx', `${(0.5 - y) * 7}deg`); el.style.setProperty('--ry', `${(x - 0.5) * 9}deg`);
  };
  const rest = () => { const el = ref.current; if (el) { el.style.setProperty('--rx', '0deg'); el.style.setProperty('--ry', '0deg'); } };
  return (
    <motion.li
      ref={ref} className={`${className}${live ? ' live' : ''}`} onPointerMove={aim} onPointerLeave={rest}
      initial={still ? false : { opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.8, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
    ><div className="abp-paper">{children}</div></motion.li>
  );
}

const Tick = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>;

/* ---------- 01 Science first: orbiting proof points + the patent years ---------- */

const ORBIT: [string, number, number][] = [['Research', 0, 104], ['IIT Kanpur', 120, 104], ['Patents', 240, 104], ['India', 60, 60], ['US', 180, 60]];
export const YEARS: [string, string][] = [['2016', 'India'], ['2018', 'US'], ['2019', 'India & US'], ['2020', 'India']];

export function Science() {
  return (
    <div className="abp-orb" aria-hidden="true">
      <i className="abp-orb-core"><Tick /></i>
      <svg className="abp-orb-ring" viewBox="0 0 240 240"><circle cx="120" cy="120" r="104" /><circle cx="120" cy="120" r="62" /></svg>
      {ORBIT.map(([t, a, r]) => (
        <span key={t} className="abp-orb-i" style={{ '--a': `${a}deg`, '--r': `${r}px`, '--d': '30s', '--dir': 1 } as React.CSSProperties}>
          <em>{t}</em>
        </span>
      ))}
    </div>
  );
}

/* ---------- 02 Simple for everyone: scan, ripple, result ---------- */

export function Phone() {
  return (
    <div className="abp-pv" aria-hidden="true">
      <span className="abp-chip c1">Any smartphone</span>
      <span className="abp-chip c2">Any light</span>
      <span className="abp-chip c3"><Tick />Genuine</span>
      <div className="abp-ph">
        <div className="abp-ph-screen">
          <Image className="abp-bgimg" src="/assets/ind2/fmcg.webp" alt="" fill sizes="200px" />
          <div className="abp-vf">
            <div className="abp-vf-lab"><Image src="/assets/checko-label.webp" alt="" fill sizes="160px" /></div>
            <i className="abp-focus" /><i className="abp-beam" />
          </div>
          <small className="abp-hint"><span>Point at the label</span><span>Reading…</span></small>
          <i className="abp-flash" />
          <div className="abp-sheet">
            <span className="abp-bigok"><Tick /></span>
            <b>Genuine product</b>
            <small>Whole wheat atta · verified just now</small>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- 03 Built for real supply chains: beam route, industries marquee, counters ---------- */

const D = 'M30 110C75 110 75 40 120 40S175 110 220 110S265 40 310 40';
const STOPS: [number, number, string][] = [[30, 110, 'Factory'], [120, 40, 'Warehouse'], [220, 110, 'Shop'], [310, 40, 'Buyer']];

export function Chain() {
  return (
    <svg className="abp-route" viewBox="0 0 340 170" aria-hidden="true">
      <path className="line" d={D} />
      <path className="flow" d={D} />
      {STOPS.map(([x, y, l], i) => (
        <g key={l} className="stop" style={{ '--n': i } as React.CSSProperties}>
          <circle className="node-ring" cx={x} cy={y} r="19" />
          <circle className="node" cx={x} cy={y} r="9.5" />
          <path className="tick" d={`M${x - 4.4} ${y}l3.2 3.3L${x + 4.8} ${y - 3.5}`} />
          <text x={x} y={y + (y > 80 ? 36 : -28)} textAnchor="middle">{l}</text>
        </g>
      ))}
      <g className="pack"><rect x="-8" y="-8" width="16" height="16" rx="4" /><path d="M-4.5 -1.5h9M-4.5 2h5" /><animateMotion dur="7s" repeatCount="indefinite" path={D} /></g>
    </svg>
  );
}

export default function GuideCards({ items }: { items: Item[] }) {
  const still = useStill();
  const [a, b, c] = items;
  const info = (n: string, it: Item, who: string, extra: React.ReactNode) => (
    <div className="abp-info">
      <span className="abp-who"><i />{who}</span>
      <h3><span className="abp-bt-num">{n}</span>{it.title}</h3>
      <p>{it.text}</p>
      {extra}
    </div>
  );
  return (
    <ul className="abp-tickets">
      <Ticket i={0} still={still} className="abp-tk tk1">
        <div className="abp-poster"><Science /></div>
        <div className="abp-perf" />
        {info('01', a, 'Backed by research', <ul className="abp-chips">{YEARS.map(([y, w]) => <li key={y + w}><b>{y}</b>{w}</li>)}</ul>)}
      </Ticket>
      <Ticket i={1} still={still} className="abp-tk tk2">
        <div className="abp-poster"><Phone /></div>
        <div className="abp-perf" />
        {info('02', b, 'Made for shoppers', <ul className="abp-chips">{['Takes seconds', 'Any smartphone', 'Any light'].map(t => <li key={t}>{t}</li>)}</ul>)}
      </Ticket>
      <Ticket i={2} still={still} className="abp-tk tk3">
        <div className="abp-poster"><Chain /></div>
        <div className="abp-perf" />
        {info('03', c, 'Proven at scale', (
          <div className="abp-counts">
            <div><b><Ticker to={400} suffix="M+" still={still} /></b><small>products protected</small></div>
            <div><b><Ticker to={10} suffix="+" still={still} /></b><small>industries</small></div>
          </div>
        ))}
      </Ticket>
    </ul>
  );
}
