'use client';

import { useEffect, useRef, useState } from 'react';

/*
 * Engage: one big phone. As you scroll, its screen moves through the four items from the brief. The list beside it is
 * the control. On small screens, or when motion is reduced, it simply turns by itself every few seconds.
 */
const clamp = (v: number) => Math.min(1, Math.max(0, v));

export default function EngageShowcase({ title, body, chips }: { title: React.ReactNode; body: string; chips: string[] }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [pin, setPin] = useState(false);
  const [p, setP] = useState(0);
  const [auto, setAuto] = useState(0);

  useEffect(() => {
    const mq = () => matchMedia('(min-width: 980px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)').matches;
    const set = () => setPin(mq());
    set(); addEventListener('resize', set);
    return () => removeEventListener('resize', set);
  }, []);

  useEffect(() => {
    if (!pin) return;
    let raf = 0;
    const tick = () => {
      raf = 0;
      const el = wrap.current; if (!el) return;
      const r = el.getBoundingClientRect();
      setP(clamp(-r.top / Math.max(1, r.height - innerHeight)));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick(); addEventListener('scroll', on, { passive: true });
    return () => { removeEventListener('scroll', on); if (raf) cancelAnimationFrame(raf); };
  }, [pin]);

  useEffect(() => {
    if (pin) return;
    const t = setInterval(() => setAuto(v => (v + 1) % 4), 3400);
    return () => clearInterval(t);
  }, [pin]);

  const a = pin ? Math.min(3, Math.floor(p * 4)) : auto;
  const f = (i: number) => (pin ? clamp(p * 4 - i) : a === i ? 1 : 0);

  const go = (i: number) => {
    if (!pin) { setAuto(i); return; }
    const el = wrap.current; if (!el) return;
    const top = el.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top + (el.offsetHeight - innerHeight) * ((i + 0.5) / 4), behavior: 'smooth' });
  };

  const s = (i: number, cls: string) => `ep-s bq-vis ${cls}${a === i ? ' on' : ''}`;

  return (
    <div ref={wrap} className={`ep${pin ? ' pin' : ''}`}>
      <div className="ep-stick">
        <div className="ep-copy">
          <span className="problem-pill" data-rv>02 · Engage</span>
          <h2 id="svp-engage" data-rv>{title}</h2>
          <p className="svp-body" data-rv>{body}</p>
          <ol className="ep-list">
            {chips.map((c, i) => (
              <li key={c}>
                <button type="button" className={a === i ? 'on' : ''} onClick={() => go(i)}>
                  <b>{c}</b>
                  <i><u style={{ transform: `scaleX(${f(i)})` }} /></i>
                </button>
              </li>
            ))}
          </ol>
        </div>

        <div className="ep-stage" aria-hidden="true">
          <div className="ep-deck">
            <div className={`ep-card${a === 0 ? ' front' : ''}`} style={{ '--d': 0 - a } as React.CSSProperties}>
              <div className={s(0, 'q1')}>
                <div className="pf1">
                  <div className="pf1-img"><img src="/assets/ind-belt/fmcg.webp" alt="" /><i className="k k1" /><i className="k k2" /><i className="k k3" /><i className="k k4" /><i className="beam" /></div>
                  <div className="pf1-side">
                    <div className="hd"><b>Whole Wheat Atta</b><span>Net Wt. 1 kg</span></div>
                    <ul><li><s><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.500 4.500 4.500L19 7.500" /></svg></s>Product information</li><li><s><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.500 4.500 4.500L19 7.500" /></svg></s>Demos</li><li><s><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.500 4.500 4.500L19 7.500" /></svg></s>AR/VR</li><li><s><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.500 4.500 4.500L19 7.500" /></svg></s>Offers</li></ul>
                  </div>
                </div>
              </div>
              <b className="ep-cap">{chips[0]}</b>
            </div>

            <div className={`ep-card${a === 1 ? ' front' : ''}`} style={{ '--d': 1 - a } as React.CSSProperties}>
              <div className={s(1, 'q2')}>
                <div className="pf2 v2">
                  <img className="bg" src="/assets/ind-belt/apparel.webp" alt="" />
                  <div className="seg"><i className="pill" /><span className="s1"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="6.500" width="12.500" height="11" rx="2.500" /><path d="m15.500 10.500 5.500-3v9l-5.500-3" /></svg> Demos</span><span className="s2"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 8h16a1.500 1.500 0 0 1 1.500 1.500v5A1.500 1.500 0 0 1 20 16h-4.200l-1.600-2.500h-4.400L8.200 16H4a1.500 1.500 0 0 1-1.500-1.500v-5A1.500 1.500 0 0 1 4 8z" /></svg> AR/VR</span></div>
                  <span className="bigplay"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor" /></svg></span>
                  <div className="arl"><i className="k k1" /><i className="k k2" /><i className="k k3" /><i className="k k4" /><span className="chip"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 8h16a1.500 1.500 0 0 1 1.500 1.500v5A1.500 1.500 0 0 1 20 16h-4.200l-1.600-2.500h-4.400L8.200 16H4a1.500 1.500 0 0 1-1.500-1.500v-5A1.500 1.500 0 0 1 4 8z" /></svg></span></div>
                  <div className="ctl"><span className="pb"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor" /></svg></span><span className="tr"><u /><em /></span></div>
                </div>
              </div>
              <b className="ep-cap">{chips[1]}</b>
            </div>

            <div className={`ep-card${a === 2 ? ' front' : ''}`} style={{ '--d': 2 - a } as React.CSSProperties}>
              <div className={s(2, 'q3')}>
                <div className="pf1 pf5">
                  <div className="pf1-img"><img src="/assets/ind-belt/lub.webp" alt="" /><i className="k k1" /><i className="k k2" /><i className="k k3" /><i className="k k4" /><i className="beam" /></div>
                  <div className="pf1-side">
                    <div className="pf5ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3 5 6v5c0 4.500 3 8 7 10 4-2 7-5.500 7-10V6z M9 12l2.200 2.200L15 10" /></svg></div>
                    <div className="hd"><b>Digital warranty</b><span>Register warranties digitally.</span></div>
                    <div className="meter"><u /></div>
                  </div>
                </div>
              </div>
              <b className="ep-cap">{chips[2]}</b>
            </div>

            <div className={`ep-card${a === 3 ? ' front' : ''}`} style={{ '--d': 3 - a } as React.CSSProperties}>
              <div className={s(3, 'q4')}>
                <div className="pf1 pf5">
                  <div className="pf1-img"><img src="/assets/ind-belt/pharma.webp" alt="" /><i className="k k1" /><i className="k k2" /><i className="k k3" /><i className="k k4" /><i className="beam" /></div>
                  <div className="pf1-side">
                    <div className="pf5ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 11h16v9H4z M3 7h18v4H3z M12 7v13 M12 7c-2-3-5-3-5-1s3 1 5 1 M12 7c2-3 5-3 5-1s-3 1-5 1" /></svg></div>
                    <div className="hd"><b>Scan-to-win</b><span>Run scan-to-win programmes.</span></div>
                    <div className="meter"><u /></div>
                  </div>
                </div>
              </div>
              <b className="ep-cap">{chips[3]}</b>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
