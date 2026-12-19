'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';
import { useStill } from '../components/use-still';

/* The four solution scenes and the platform band. Each plays by itself while it is on screen (CSS loops). */

const Tick = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.500 4.500 4.500L19 7.500" /></svg>;
const Cross = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M7 7l10 10M17 7 7 17" /></svg>;

function useLive() {
  const ref = useRef<HTMLDivElement>(null);
  const live = useInView(ref, { amount: 0.3 });
  return [ref, live] as const;
}

const rnd = (seed: number, n: number) => { const x = Math.sin(seed * 12.9898 + n * 78.233) * 43758.5453; return x - Math.floor(x); };
const f1 = (v: number) => +v.toFixed(1);

/* 01 Authenticate: a label is scanned; the first time it is a genuine one, the second time a copy */
export function SceneAuth() {
  const [ref, live] = useLive();
  return (
    <div ref={ref} className={`sc sa2${live ? ' live' : ''}`} aria-hidden="true">
      <div className="sa2-top"><span className="sa2-dot" /><small>Live scan</small><small className="sa2-id">A0000001</small></div>
      <div className="sa2-lab">
        <Image src="/assets/checko-label.webp" alt="" fill sizes="360px" />
        <i className="sa2-fr"><u /></i>
        <b className="sa2-warn">Grain pattern differs</b>
      </div>
      <div className="sa2-res a">
        <b className="sa2-ic"><Tick /></b>
        <div><em>Genuine</em><small>3D pattern matched</small></div>
        <span className="num" />
      </div>
      <div className="sa2-res b">
        <b className="sa2-ic"><Cross /></b>
        <div><em>Copy detected</em><small>Signature does not match</small></div>
        <span className="num" />
      </div>
      <ul className="sa2-checks"><li>Pattern</li><li>Grain depth</li><li>Signature</li></ul>
    </div>
  );
}

/* 02 Engage: everything a scan can open for the customer, on a turning ring of cards you can tilt */
const CARDS: [string, string, React.ReactNode][] = [
  ['Product information', 'Whole wheat atta', <div className="mc info" key="i"><i /><i /><i /></div>],
  ['Demo', 'See how it is made', <div className="mc play" key="p"><span><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor" /></svg></span></div>],
  ['AR experience', 'View it at home', <div className="mc cube" key="c"><div className="cb"><i /><i /><i /><i /><i /><i /></div></div>],
  ['Offer for you', '10% off', <div className="mc offer" key="o"><b>10%</b><small>off</small></div>],
  ['Digital warranty', 'Registered', <div className="mc warr" key="w"><span><Tick /></span></div>],
  ['Scan-to-win', 'You won', <div className="mc win" key="s"><s /><s /><s /><s /><s /><s /><b>★</b></div>],
];

export function SceneEngage() {
  const [ref, live] = useLive();
  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--ty', `${((e.clientX - r.left) / r.width - 0.5) * 36}deg`);
    e.currentTarget.style.setProperty('--tx', `${(0.5 - (e.clientY - r.top) / r.height) * 18}deg`);
  };
  const leave = (e: React.PointerEvent<HTMLDivElement>) => { e.currentTarget.style.setProperty('--ty', '0deg'); e.currentTarget.style.setProperty('--tx', '0deg'); };
  return (
    <div ref={ref} className={`sc se${live ? ' live' : ''}`} onPointerMove={move} onPointerLeave={leave} aria-hidden="true">
      <div className="se-base"><i /><i /><div className="lab"><Image src="/assets/checko-label.webp" alt="" fill sizes="120px" /></div></div>
      <div className="se-stage">
        <div className="se-ring">
          {CARDS.map(([k, t, vis], i) => (
            <div key={k} className="se-card" style={{ '--i': i } as React.CSSProperties}>
              <small>{k}</small>{vis}<b>{t}</b>
            </div>
          ))}
        </div>
      </div>
      <span className="se-hint">Move to tilt</span>
    </div>
  );
}

/* 03 Trace: a carton leaves the factory, is scanned at the distributor and the shelf; one carton is diverted and caught */
const StopTick = ({ x, y, cls }: { x: number; y: number; cls: string }) => (
  <g className={`tf-ok ${cls}`} transform={`translate(${x} ${y})`}><circle r="8" /><path d="m-3.5 0.5 2.500 2.500L4 -2.500" /></g>
);
export function SceneTrace() {
  const [ref, live] = useLive();
  return (
    <div ref={ref} className={`sc st${live ? ' live' : ''}`} aria-hidden="true">
      <svg viewBox="0 0 560 300" className="st-svg tf">
        <text x="70" y="22" className="cap" textAnchor="middle">Factory</text>
        <text x="280" y="22" className="cap" textAnchor="middle">Distributor</text>
        <text x="490" y="22" className="cap" textAnchor="middle">Shelf</text>
        <StopTick x={70} y={40} cls="t1" /><StopTick x={280} y={40} cls="t2" /><StopTick x={490} y={40} cls="t3" />

        {/* factory: sawtooth roof, chimney with smoke, a gear */}
        <g className="bld fac" transform="translate(70 172)"><path d="M-34 0V-44l23 14v-14l23 14v-14l23 14V0z" /><rect x="20" y="-70" width="10" height="28" rx="2" /><circle cx="25" cy="-80" r="5" className="sm s1" /><circle cx="25" cy="-80" r="5" className="sm s2" /><g transform="translate(-8 -16)"><circle r="8" className="gr" /><circle r="3" className="gh" /></g></g>
        {/* distributor: a delivery truck */}
        <g className="bld trk" transform="translate(280 172)"><rect x="-52" y="-52" width="62" height="46" rx="4" /><path d="M-40 -34h38M-40 -24h38" className="dr" /><path d="M10 -40h22l15 17v17H10z" /><path d="M16 -35h13l9 12H16z" className="win" /><circle cx="-32" cy="-4" r="8" className="wh" /><circle cx="30" cy="-4" r="8" className="wh" /></g>
        {/* shelf */}
        <g className="bld" transform="translate(490 172)"><rect x="-36" y="-60" width="72" height="60" rx="4" /><path d="M-36 -40H36M-36 -20H36" className="dr" /><rect x="-28" y="-54" width="14" height="12" rx="2" className="bx" /><rect x="-8" y="-54" width="14" height="12" rx="2" className="bx" /><rect x="14" y="-34" width="14" height="12" rx="2" className="bx" /><rect x="-18" y="-34" width="14" height="12" rx="2" className="bx" /></g>

        {/* the road and the diversion path */}
        <g className="belt">
          <path d="M70 196v18M200 196v18M340 196v18" className="leg" />
          <rect x="26" y="178" width="508" height="18" rx="9" className="bb" />
          <path d="M40 187H520" className="tread" />
          <circle cx="35" cy="187" r="7" className="rl" /><circle cx="525" cy="187" r="7" className="rl" />
        </g>
        <path pathLength="1" className="dvp" d="M340 172C384 172 392 232 424 242" />
        <g className="zone"><rect x="396" y="224" width="136" height="66" rx="14" /><path className="wn" d="M512 238l8 14h-16z" /><text x="464" y="281" textAnchor="middle" className="cap">Unauthorised</text></g>

        {/* scan pulses at each stop */}
        <circle cx="70" cy="172" r="6" className="ring r1" /><circle cx="280" cy="172" r="6" className="ring r2" /><circle cx="490" cy="172" r="6" className="ring r3" />

        {/* cartons */}
        <g className="ct a"><rect x="59" y="162" width="22" height="18" rx="4" /><rect x="64" y="167" width="12" height="7" rx="1.500" className="lb" /></g>
        <g className="ct b"><rect x="59" y="162" width="22" height="18" rx="4" /><rect x="64" y="167" width="12" height="7" rx="1.500" className="lb" /></g>
      </svg>
      <span className="st-alert"><b>!</b>Diversion spotted · carton 2</span>
    </div>
  );
}

/* 04 Insights: a dashboard with a scan map, the counts and an alert */
function Count({ to, live, still }: { to: number; live: boolean; still: boolean }) {
  const [v, setV] = useState(still ? to : 0);
  useEffect(() => {
    if (still || !live) return;
    const c = animate(0, to, { duration: 1.8, ease: [0.22, 1, 0.36, 1], onUpdate: x => setV(Math.round(x)) });
    return () => c.stop();
  }, [live, to, still]);
  return <>{v.toLocaleString('en-US')}</>;
}

/* a radar over the market: dots light up as the beam passes them, the cluster of suspect scans flares when it is found */
const HOT = { x: 66, y: 60 };
const angle = (x: number, y: number) => { const a = Math.atan2(x - 50, -(y - 50)) * 180 / Math.PI; return a < 0 ? a + 360 : a; };
const DOTS = Array.from({ length: 52 }, (_, i) => {
  const a = rnd(i, 1) * Math.PI * 2, d = Math.sqrt(rnd(i, 2)) * 44;
  const x = f1(50 + Math.cos(a) * d), y = f1(50 + Math.sin(a) * d);
  return { x, y, s: 4 + Math.round(rnd(i, 3) * 3), t: f1(angle(x, y) / 360 * 6) };
});
const HOT_T = f1(angle(HOT.x, HOT.y) / 360 * 6);

export function SceneInsights() {
  const [ref, live] = useLive();
  const still = useStill();
  return (
    <div ref={ref} className={`sc si${live ? ' live' : ''}`} aria-hidden="true">
      <div className="si-top"><span><i />Dashboard</span><span>Genuine and suspect scans</span></div>
      <div className="si-body">
        <div className="si-map" style={{ '--ht': `${HOT_T}s` } as React.CSSProperties}>
          <svg viewBox="0 0 100 100" className="si-grid"><circle cx="50" cy="50" r="48" /><circle cx="50" cy="50" r="32" /><circle cx="50" cy="50" r="16" /><path d="M50 2V98M2 50H98" /></svg>
          {DOTS.map((d, i) => <i key={i} className="d" style={{ left: `${d.x}%`, top: `${d.y}%`, width: d.s, height: d.s, animationDelay: `${d.t}s` }} />)}
          <span className="hot" style={{ left: `${HOT.x}%`, top: `${HOT.y}%` }}><i /><i /><i /><i /><u /></span>
          <i className="sweep" />
          <span className="si-alert"><b>!</b>Suspect scans rising · West zone</span>
        </div>
        <div className="si-side">
          <div><b className="g"><Count to={12480} live={live} still={still} /></b><small>Genuine scans</small></div>
          <div><b className="r"><Count to={36} live={live} still={still} /></b><small>Suspect scans</small></div>
          <div className="si-bars">{[38, 52, 44, 66, 58, 80, 72].map((h, i) => <i key={i} style={{ '--h': `${h}%`, '--i': i } as React.CSSProperties} />)}</div>
        </div>
      </div>
    </div>
  );
}

/* 5 · the platform: four solutions standing on one base, a pulse running along it */
const PLAT: [string, string][] = [['Authenticate', 'Is it genuine?'], ['Engage', 'Talk to the buyer'], ['Trace', 'Where did it go?'], ['Insights', 'What does it mean?']];
export function Platform() {
  return (
    <div className="sp" data-rv>
      <ul>
        {PLAT.map(([n, q], i) => (
          <li key={n} style={{ '--i': i } as React.CSSProperties}><small>0{i + 1}</small><b>Checko {n}</b><span>{q}</span><i /></li>
        ))}
      </ul>
      <div className="sp-base"><div className="lab"><Image src="/assets/checko-label.webp" alt="" fill sizes="80px" /></div><b>One label. One scan. One platform.</b><i className="run" /></div>
    </div>
  );
}
