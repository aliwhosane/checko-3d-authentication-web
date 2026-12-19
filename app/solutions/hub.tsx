'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

/*
 * Pinned scroll scene. The label is read first, then a beam draws from it to each solution in turn; each card lights up
 * when its beam arrives and shows a small picture of what that scan gave back.
 */

const Ic = {
  shield: <path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6z M9 12l2.2 2.2L15.5 10" />,
  chat: <path d="M5 5h14v10H10l-4 4v-4H5z M9 9.5h6" />,
  route: <path d="M6 18a2 2 0 1 0 0-.01M18 6a2 2 0 1 0 0-.01M8 18h6a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h6" />,
  chart: <path d="M5 19V9M12 19V5M19 19v-7" />,
};

type K = keyof typeof Ic;
const ROWS: { k: K; name: string; q: string; said: string; sub: string }[] = [
  { k: 'shield', name: 'Authenticate', q: 'Is it genuine?', said: 'Genuine', sub: '3D pattern matched' },
  { k: 'chat', name: 'Engage', q: 'Talk to the buyer', said: 'Offer unlocked', sub: 'Warranty registered' },
  { k: 'route', name: 'Trace', q: 'Where did it go?', said: 'At distributor', sub: 'Factory to shelf' },
  { k: 'chart', name: 'Insights', q: 'What does it mean?', said: 'Hot spot found', sub: 'Fakes show up early' },
];

const Y = [12.5, 37.5, 62.5, 87.5];
const START = 0.18;
const clamp = (v: number) => Math.min(1, Math.max(0, v));

function Mini({ i }: { i: number }) {
  if (i === 0) return <svg viewBox="0 0 48 48" className="mn"><circle cx="24" cy="24" r="19" /><path d="M15 25l6 6 12-13" /></svg>;
  if (i === 1) return <svg viewBox="0 0 48 48" className="mn"><rect x="6" y="12" width="36" height="24" rx="5" /><path d="M6 20h36M14 29h9" /></svg>;
  if (i === 2) return <svg viewBox="0 0 48 48" className="mn"><circle cx="8" cy="30" r="4" /><circle cx="24" cy="16" r="4" /><circle cx="40" cy="30" r="4" /><path d="M11 28l10-9M27 19l10 9" /></svg>;
  return <svg viewBox="0 0 48 48" className="mn"><path d="M8 38V28M18 38V20M28 38V32M38 38V12" className="hot" /></svg>;
}

export default function Hub() {
  const wrap = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0);
  const [still, setStill] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const [sz, setSz] = useState({ w: 1100, h: 500 });

  useEffect(() => {
    const el = stage.current; if (!el) return;
    const ro = new ResizeObserver(() => setSz({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el); return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setStill(true); return; }
    let raf = 0;
    const tick = () => {
      raf = 0;
      const el = wrap.current; if (!el) return;
      const r = el.getBoundingClientRect();
      setP(clamp(-r.top / Math.max(1, r.height - innerHeight)));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick();
    addEventListener('scroll', on, { passive: true }); addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); if (raf) cancelAnimationFrame(raf); };
  }, []);

  const scan = still ? 1 : clamp(p / START);
  const t = still ? 1 : clamp((p - START) / (1 - START - 0.06));
  const beam = (i: number) => still ? 1 : clamp(t * 4 - i);

  return (
    <div ref={wrap} className={`hb-wrap${still ? ' still' : ''}`}>
      <div className="hb-stick">
        <p className="hb-k"><i />One scan, four answers</p>
        <div ref={stage} className="hb-stage">
          <div className="hb-left">
            <div className="hb-card">
              <div className="hb-img" style={{ '--s': scan } as React.CSSProperties}>
                <Image src="/assets/checko-label.webp" alt="A Checko label being scanned" fill sizes="420px" priority />
                <i className="hb-frame"><u /></i>
              </div>
              <div className="hb-meta">
                <span className="hb-read"><i className={scan >= 1 ? 'ok' : ''} />{scan < 1 ? 'Reading the signature' : 'Signature read'}</span>
                <span className="hb-bar"><u style={{ transform: `scaleX(${scan})` }} /></span>
              </div>
            </div>
          </div>

          <svg className="hb-beams" viewBox={`0 0 ${sz.w} ${sz.h}`} aria-hidden="true">
            <defs>
              <linearGradient id="hbg" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stopColor="#4eab47" /><stop offset="1" stopColor="#c9962b" /></linearGradient>
            </defs>
            {Y.map((y, i) => {
              const X0 = sz.w * .37, X1 = sz.w * .6, Y0 = sz.h / 2, Yi = sz.h * y / 100, M = (X0 + X1) / 2;
              const d = `M ${X0} ${Y0} C ${M} ${Y0}, ${M} ${Yi}, ${X1} ${Yi}`;
              return (
                <g key={i}>
                  <path d={d} className="base" pathLength={1} />
                  <path d={d} className="draw" pathLength={1} style={{ strokeDashoffset: 1 - beam(i) }} />
                </g>
              );
            })}
          </svg>
          <i className={`hb-hub${scan >= 1 ? ' on' : ''}`} />

          <div className="hb-rows">
            {ROWS.map((r, i) => {
              const b = beam(i);
              const st = b >= 1 && (i === 3 || beam(i + 1) < 0.05 || still) ? 'on' : b >= 1 ? 'done' : '';
              return (
                <div key={r.name} className={`hb-row ${st}`}>
                  <span className="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{Ic[r.k]}</svg></span>
                  <div className="tx"><b>{r.name}</b><small>{r.q}</small></div>
                  <div className="res"><em>{r.said}</em></div>
                  <Mini i={i} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
