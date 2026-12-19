'use client';
import { useEffect, useRef, useState } from 'react';
import { BASE, ID, INK } from './label-layers';

/** The three layers described beside the exploding label. */
const ITEMS = [
  { t: 'The fingerprint', d: 'A random raised 3D pattern, formed during printing.', k: 'Layer 01' },
  { t: 'The identity', d: 'A unique serial number linked to that exact pattern, with a cryptographic 2D code tied to it.', k: 'Layer 02' },
  { t: 'The proof', d: 'A depth check that confirms the pattern is physical, not printed.', k: 'Layer 03' },
];
const clamp = (v: number) => Math.min(1, Math.max(0, v));

/** Pinned: the real label comes apart, layer by layer, as you scroll. */
export default function Exploded() {
  const box = useRef<HTMLElement>(null);
  const [p, setP] = useState(0); // scroll progress through the pinned section, 0 to 1
  // update `p` on scroll/resize, at most once per animation frame
  useEffect(() => {
    let raf = 0;
    const calc = () => {
      raf = 0; const el = box.current; if (!el) return;
      const r = el.getBoundingClientRect();
      setP(clamp(-r.top / Math.max(1, r.height - window.innerHeight)));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(calc); };
    calc(); window.addEventListener('scroll', on, { passive: true }); window.addEventListener('resize', on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, []);
  // the layers fan out during the first 22% of the scroll, with a smoothstep ease (exposed as CSS variable --e)
  const e = clamp(p / .22);
  const ease = e * e * (3 - 2 * e);
  // the remaining scroll is split in three: which layer (0-2) is being described
  const a = Math.min(2, Math.floor(clamp((p - .1) / .88) * 3));
  /** Clicking a layer scrolls to the middle of its third of the track. */
  const jump = (i: number) => {
    const el = box.current; if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + (el.offsetHeight - window.innerHeight) * (.1 + (i + .5) * .29), behavior: 'smooth' });
  };
  return (
    <section ref={box} className="hw-ex" data-a={a} data-ex={p > .12 ? 1 : 0} style={{ ['--e' as string]: ease.toFixed(3) }} aria-labelledby="hw-s2">
      <div className="hw-ex-in">
        <div className="hw-ex-head">
          <span className="problem-pill">Three layers</span>
          <h2 id="hw-s2">Three layers. <span className="hl">One clear answer.</span></h2>
        </div>
        <div className="hw-ex-body">
          <div className="hw-ex-txt">
            {ITEMS.map((x, i) => (
              <div key={x.t} className={i === a ? 'on' : ''} aria-hidden={i !== a}>
                <em>{x.k} of 3</em><b>{x.t}</b><p>{x.d}</p>
              </div>
            ))}
          </div>
          <div className="hw-pin-rail" role="tablist" aria-label="Layers">
            {ITEMS.map((x, i) => <button key={x.t} type="button" role="tab" aria-selected={i === a} className={i <= a ? 'on' : ''} onClick={() => jump(i)}><i /><span>{x.t.replace('The ', '')}</span></button>)}
          </div>
        </div>
        <div className="hw-ex-stage" role="img" aria-label="The Checko label coming apart into its layers: the raised pattern, the serial and 2D code, and the depth check">
          <div className="glow" />
          <div className="stack">
            <div className="ly l0" dangerouslySetInnerHTML={{ __html: BASE }} />
            <div className={`ly l1${a === 0 ? ' on' : ''}`} dangerouslySetInnerHTML={{ __html: INK }} />
            <div className={`ly l2${a === 1 ? ' on' : ''}`} dangerouslySetInnerHTML={{ __html: ID }} />
            <div className={`ly l3${a === 2 ? ' on' : ''}`}>
              <svg viewBox="0 0 160 70"><path className="b" d="M0 56 H160" /><path className="r" d="M0 56 L14 56 L22 20 L32 58 L44 12 L56 60 L68 26 L80 56 L92 8 L106 58 L118 22 L130 56 L160 56" /></svg>
              <i className="hw-scanline" />
            </div>
          </div>
          <div className="call c1"><i /><span>Depth check</span></div>
          <div className="call c2"><i /><span>Serial · 2D code</span></div>
          <div className="call c3"><i /><span>Raised ink</span></div>
        </div>
      </div>
    </section>
  );
}
