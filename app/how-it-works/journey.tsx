'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { labelSvg } from '../components/checko-label';

/** The three stages the pinned story walks through. */
const STEPS = [
  { t: 'Label', d: 'Every product carries a Checko label with a unique 3D pattern and serial number.', chips: ['Raised 3D pattern', 'Unique serial number'] },
  { t: 'Scan', d: 'Anyone scans it with the free Checko app.', chips: ['Free Checko app', 'Any everyday smartphone'] },
  { t: 'Verify', d: 'The app checks the pattern’s depth and identity, and shows “Genuine” or “Copy detected” in seconds.', chips: ['Genuine', 'Copy detected'] },
];

/** Label artwork shown on the stage, rendered once at module load. */
const LABEL = labelSvg({ logo: '/assets/checko.svg', seed: 3, ink: 'drops' });

/** Pinned story: the section holds still while you scroll, and the stage moves from label, to scan, to answer. */
export default function Journey() {
  const box = useRef<HTMLElement>(null);
  const [step, setStep] = useState(0);
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const calc = () => {
      raf = 0;
      const el = box.current; if (!el) return;
      const r = el.getBoundingClientRect();
      const span = Math.max(1, r.height - window.innerHeight);
      const v = Math.min(1, Math.max(0, -r.top / span));
      setP(v); setStep(v < .34 ? 0 : v < .67 ? 1 : 2);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(calc); };
    calc();
    window.addEventListener('scroll', on, { passive: true }); window.addEventListener('resize', on);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on); window.removeEventListener('resize', on); };
  }, []);
  const jump = (i: number) => {
    const el = box.current; if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + span * (i * .34 + .05), behavior: 'smooth' });
  };
  return (
    <section ref={box} className="hw-pin" data-step={step} style={{ ['--p' as string]: p.toFixed(3) }} aria-labelledby="hw-s1">
      <div className="hw-pin-in">
        <div className="hw-pin-head">
          <span className="problem-pill">Three simple steps</span>
          <h2 id="hw-s1">How Checko works, <span className="hl">in three steps.</span></h2>
        </div>
        <div className="hw-pin-body">
          <div className="hw-pin-txt">
            {STEPS.map((x, i) => (
              <div key={x.t} className={i === step ? 'on' : ''} aria-hidden={i !== step}>
                <em>0{i + 1}</em>
                <b>{x.t}</b>
                <p>{x.d}</p>
                <ul>{x.chips.map((c) => <li key={c} className={c === 'Copy detected' ? 'bad' : ''}>{c}</li>)}</ul>
              </div>
            ))}
          </div>
          <div className="hw-pin-rail" role="tablist" aria-label="Steps">
            {STEPS.map((x, i) => <button key={x.t} type="button" role="tab" aria-selected={i === step} className={i <= step ? 'on' : ''} onClick={() => jump(i)}><i /><span>{x.t}</span></button>)}
          </div>
        </div>

        <div className="hw-pin-stage" role="img" aria-label="The Checko label on a pack, a phone scanning it, and the Genuine result">
          <i className="ring2" />
          <div className="lab-big"><div className="lab-art" dangerouslySetInnerHTML={{ __html: LABEL }} /><i className="sheen" /></div>
          <div className="prod">
            <Image src="/assets/ind2/pharma.webp" alt="" fill sizes="(max-width: 860px) 90vw, 560px" priority={false} />
            <div className="tag" dangerouslySetInnerHTML={{ __html: LABEL }} />
            <i className="pulse" /><i className="pulse p2" />
          </div>
          <div className="ph ph1">
            <div className="scr">
              <div className="vf"><div className="zoom" dangerouslySetInnerHTML={{ __html: LABEL }} /><i /><i /><i /><i /><b className="hw-scanline" /><small>Hold steady</small></div>
              <div className="res">
                <span className="ok"><svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg></span>
                <b>Genuine</b>
                <ul>
                  <li>Pattern depth<em>Raised</em></li>
                  <li>Identity<em>Matches</em></li>
                </ul>
                <code>A0000001</code>
              </div>
            </div>
          </div>
          <span className="cap c1">Original label</span>
          <div className="ph ph2">
            <div className="scr">
              <div className="res bad">
                <span className="ok"><svg viewBox="0 0 24 24"><path d="m6.5 6.5 11 11M17.5 6.5l-11 11" /></svg></span>
                <b>Copy detected</b>
                <ul>
                  <li>Pattern depth<em>Flat</em></li>
                  <li>Identity<em>No match</em></li>
                </ul>
                <code>Photocopy</code>
              </div>
            </div>
          </div>
          <span className="cap c2">Photocopy</span>
        </div>
      </div>
    </section>
  );
}
