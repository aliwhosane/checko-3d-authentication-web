'use client';

import { Ticker } from './guide-cards';

/* The three pictures for "What guides us". Every fact in them comes from about-data.ts or the home page. */

const Tick = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>;

/* 01 · the label under a lens, and the patent years lighting up one by one */
const YEARS: [string, string][] = [['2016', 'India'], ['2018', 'US'], ['2019', 'India & US'], ['2020', 'India']];
export function SceneScience() {
  return (
    <div className="sc sc-sci" aria-hidden="true">
      <span className="sc-badge a"><i />Born at IIT Kanpur</span>
      <span className="sc-badge b">Patented in India and US</span>
      <div className="sc-lab"><img src="/assets/checko-label.webp" alt="" /></div>
      <div className="sc-tl">
        <i className="sc-tl-line"><b /></i>
        {YEARS.map(([y, w], i) => (
          <div key={y + w} className="sc-tl-i" style={{ '--i': i } as React.CSSProperties}>
            <span className="dot"><Tick /></span>
            <b>{y}</b><small>{w}</small>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 02 · what the shopper sees: the result screen, in seconds, on any phone */
export function SceneSimple() {
  return (
    <div className="sc sc-sim" aria-hidden="true">
      <span className="sc-chip c1">Any smartphone</span>
      <span className="sc-chip c2">Any light</span>
      <span className="sc-chip c3">No special hardware</span>
      <div className="sc-phone">
        <i className="sc-btn b1" /><i className="sc-btn b2" /><i className="sc-btn b3" />
        <div className="sc-screen">
          <div className="sc-status"><b>9:41</b><i className="sc-notch" /><span><u /><u /><u /><s /></span></div>
          <div className="sc-cam">
            <img className="sc-pack" src="/assets/ind-belt/fmcg.webp" alt="" />
            <i className="sc-focus" /><i className="sc-beam" /><i className="sc-flash" />
          </div>
          <div className="sc-res">
            <div className="sc-top">
              <svg className="sc-ring" viewBox="0 0 64 64"><circle cx="32" cy="32" r="27" /><path d="m20 33 8 8 16-17" /></svg>
              <div><b>Genuine product</b><small>Verified just now</small></div>
            </div>
            <div className="sc-item"><img src="/assets/ind-belt/fmcg.webp" alt="" /><div><b>Whole wheat atta</b><small>1 kg · A0000001</small></div></div>
            <div className="sc-rows"><span><Tick />3D pattern matched</span><span><Tick />Verified in the app</span></div>
          </div>
          <i className="sc-home" />
          <i className="sc-glare" />
        </div>
      </div>
      <span className="sc-time"><i />3 sec</span>
    </div>
  );
}

/* 03 · the products already carrying the label, in motion, with the numbers */
const A = ['fmcg', 'pharma', 'lub', 'apparel', 'auto', 'agro', 'nutra', 'elec', 'home', 'sports', 'build', 'ecom'];
const BELT = new Set(['fmcg', 'pharma', 'lub', 'apparel']);
const src = (k: string) => `/assets/${BELT.has(k) ? 'ind-belt' : 'ind2'}/${k}.webp`;
export function SceneScale({ still }: { still: boolean }) {
  const row = (list: string[], cls: string) => (
    <div className={`sc-row ${cls}`}><div>{[...list, ...list].map((k, i) => <span key={k + i} className="sc-prod"><img src={src(k)} alt="" loading="lazy" /></span>)}</div></div>
  );
  return (
    <div className="sc sc-sca" aria-hidden="true">
      {row(A.slice(0, 6), 'r1')}{row(A.slice(6), 'r2')}{row([...A.slice(3, 9)], 'r3')}
      <div className="sc-stat">
        <div><b><Ticker to={400} suffix="M+" still={still} /></b><small>products protected</small></div>
        <i />
        <div><b><Ticker to={10} suffix="+" still={still} /></b><small>industries</small></div>
      </div>
    </div>
  );
}
