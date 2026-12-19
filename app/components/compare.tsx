'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { scrollToTarget } from './smooth-scroll';

/**
 * "Compare" quiz (currently hidden on the home page, see app/page.tsx).
 * The visitor answers a set of yes/no questions about what a good protection method needs; each answer flies into a
 * scorecard slot. The result is the technology whose profile is closest to their answers.
 */

/** A protection technology and its expected answer to every question (`a[i]` matches QUESTIONS[i]). */
type Tech = { name: string; also?: string; a: boolean[]; why: string };
const TECHS: Tech[] = [
  { name: 'a QR-based code', also: 'plain QR, QR with web, SMS or WhatsApp, encrypted or dynamic QR', a: [false, true, true, true, false, true], why: 'A photocopy is a working clone, and it authenticates as genuine.' },
  { name: 'a printed visual mark', also: 'hologram, copy-detection pattern, multiple small images', a: [false, true, true, false, false, false], why: 'Any 2D graphic can be re-shot, cleaned up and reprinted.' },
  { name: 'a hidden mark in the artwork', also: 'microdots, embedded images', a: [false, false, false, false, false, false], why: 'Nobody can check what they cannot see.' },
  { name: 'a scratch code', a: [true, false, true, false, true, true], why: 'Unclonable while covered — but the retailer cannot check without destroying it.' },
  { name: 'passive RFID', a: [false, false, false, false, false, true], why: 'A passive tag can be programmed to answer like the genuine one.' },
  { name: 'active RFID', a: [true, false, false, false, true, true], why: 'Only a special reader can authenticate it — not your customer, not the shop.' },
];

/** The quiz questions. `good` is the answer a strong protection method should give. */
const QUESTIONS: { q: string; tab: string; good: boolean }[] = [
  { q: 'Is it impossible to clone?', tab: 'Clone-proof', good: true },
  { q: 'Can anyone check it anytime and anywhere?', tab: 'Check anywhere', good: true },
  { q: 'Is it visible to all?', tab: 'Visible to all', good: true },
  { q: 'Can the simplest of smartphones tell its authenticity?', tab: 'Any smartphone', good: true },
  { q: 'Is it secure? Spoof-proof?', tab: 'Spoof-proof', good: true },
  { q: 'Can the same label help you with warranty, loyalty etc?', tab: 'Warranty & loyalty', good: true },
];

const N = QUESTIONS.length; // number of questions


const TickSvg = ({ draw }: { draw?: boolean }) => (
  <svg viewBox="0 0 48 48" aria-hidden="true"><path className={`cp-tk${draw ? ' cp-draw' : ''}`} pathLength={100} d="M7 26 L19 37 L42 9" /></svg>
);
const CrossSvg = ({ draw }: { draw?: boolean }) => (
  <svg viewBox="0 0 48 48" aria-hidden="true"><path className={`cp-cx${draw ? ' cp-draw' : ''}`} pathLength={100} d="M11 11 L37 37 M37 11 L11 37" /></svg>
);

/**
 * Flies a tick/cross badge from the clicked button to its scorecard slot along a small arc, then calls `done`.
 * Skipped (calls `done` straight away) when the visitor prefers reduced motion.
 */
function flyIcon(
  fromEl: HTMLElement,
  toEl: HTMLElement,
  yes: boolean,
  done: () => void
) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { done(); return; }
  // start and end boxes; the badge is 50px, so subtract 25 to centre it
  const A = fromEl.getBoundingClientRect();
  const B = toEl.getBoundingClientRect();
  const f = document.createElement('div');
  f.className = 'cp-fly';
  f.innerHTML = yes
    ? '<svg viewBox="0 0 48 48"><path class="cp-tk" pathLength="100" d="M7 26 L19 37 L42 9"/></svg>'
    : '<svg viewBox="0 0 48 48"><path class="cp-cx" pathLength="100" d="M11 11 L37 37 M37 11 L11 37"/></svg>';
  document.body.appendChild(f);
  const ax = A.left + A.width / 2 - 25;
  const ay = A.top + A.height / 2 - 25;
  const bx = B.left + B.width / 2 - 25;
  const by = B.top + B.height / 2 - 25;
  // the arc's midpoint sits 70px above the higher of the two ends
  const mx = (ax + bx) / 2;
  const my = Math.min(ay, by) - 70;
  f.animate(
    [
      { transform: `translate(${ax}px,${ay}px) scale(1.2)` },
      { transform: `translate(${mx}px,${my}px) scale(1) rotate(-10deg)`, offset: 0.5 },
      { transform: `translate(${bx}px,${by}px) scale(.45)` },
    ],
    { duration: 620, easing: 'cubic-bezier(.45,0,.25,1)' }
  ).onfinish = () => { f.remove(); done(); };
}

/** The quiz: one question at a time, a live scorecard, and a result card at the end. */
export default function Compare() {
  const [ans, setAns] = useState<(boolean | null)[]>(Array(N).fill(null));
  const [step, setStep] = useState(0);
  const [busy, setBusy] = useState(false);
  const [popped, setPopped] = useState<number | null>(null);
  const [bumped, setBumped] = useState(false);
  const [exiting, setExiting] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<{ y: HTMLButtonElement | null; n: HTMLButtonElement | null }>({ y: null, n: null });
  const slotRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  // derived state
  const done = ans.every(a => a !== null);
  const passed = ans.map((a, i) => a !== null && a === QUESTIONS[i].good);
  const score = passed.filter(Boolean).length;
  const answered = ans.filter(a => a !== null).length;
  const showResult = step >= N && done;

  // closest technology = the one whose expected answers differ from the visitor's in the fewest questions
  let match: Tech | null = null;
  if (done && score < N) {
    const scored = TECHS.map(t => ({ t, d: t.a.reduce((n, v, i) => n + (v === ans[i] ? 0 : 1), 0) })).sort((x, y) => x.d - y.d);
    match = scored[0].t;
  }

  /** Records an answer, plays the fly-to-slot animation, then moves to the next question (or to the result). */
  const pick = useCallback((yes: boolean) => {
    if (busy || step >= N) return;
    setBusy(true);
    const k = step;

    const hitBtn = yes ? btnRefs.current.y : btnRefs.current.n;
    if (hitBtn) hitBtn.classList.add('cp-hit');

    setAns(a => a.map((x, j) => (j === k ? yes : x)));

    const fromEl = hitBtn?.querySelector('.cp-o') as HTMLElement | null;
    const toEl = slotRefs.current[k];

    const afterFly = () => {
      setPopped(k);
      setBumped(true);
      setTimeout(() => setBumped(false), 450);
      setTimeout(() => setPopped(null), 450);
    };

    if (fromEl && toEl && !reduced.current) {
      flyIcon(fromEl, toEl, yes, afterFly);
    } else {
      afterFly();
    }

    setExiting(true);
    const delay = reduced.current ? 0 : 240;
    setTimeout(() => {
      setExiting(false);
      const next = k + 1;
      if (next < N) {
        setStep(next);
        setTimeout(() => { setBusy(false); if (hitBtn) hitBtn.classList.remove('cp-hit'); }, reduced.current ? 0 : 260);
      } else {
        setStep(N);
        setBusy(false);
        if (hitBtn) hitBtn.classList.remove('cp-hit');
      }
    }, delay);
  }, [busy, step]);

  const goBack = useCallback(() => {
    if (busy || answered === 0) return;
    setBusy(true);
    setExiting(true);
    const target = Math.max(0, step - 1);
    setTimeout(() => {
      setExiting(false);
      setAns(a => a.map((x, j) => (j === target ? null : x)));
      setStep(target);
      setTimeout(() => setBusy(false), reduced.current ? 0 : 260);
    }, reduced.current ? 0 : 240);
  }, [busy, step, answered]);

  const reset = useCallback(() => {
    setAns(Array(N).fill(null));
    setStep(0);
    setBusy(false);
    setExiting(false);
  }, []);

  const full = () => {
    scrollToTarget(document.getElementById('knowledge'));
    setTimeout(() => window.dispatchEvent(new CustomEvent('checko:compare')), 700);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (step >= N || busy) return;
      if (e.key === 'y' || e.key === 'Y') pick(true);
      if (e.key === 'n' || e.key === 'N') pick(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [step, busy, pick]);

  const diagnose = () => {
    if (score === N) return 'Sounds like you already have something close to Checko. Let’s compare notes.';
    if (match) return `You might be using ${match.name}.${match.also ? ` (${match.also})` : ''} ${match.why}`;
    return 'Checko ticks all six, on one label.';
  };

  const words = (text: string) =>
    text.split(' ').map((w, i) => (
      <span key={i} className="cp-w"><span style={{ transitionDelay: `${i * 45}ms` }}>{w}</span></span>
    ));

  return (
    <section className="compare" id="compare" aria-labelledby="compare-title">
      <div className="cp-head" data-sx="rise">
        <h2 id="compare-title">Does your current solution <span className="hl">tick all the boxes?</span></h2>
        <p className="cp-sub">When was the last time you challenged your authentication technology?</p>
      </div>

      <div className="cp-shadow">
        <div className="cp-board">
          {/* rail: 6 slots + score */}
          <div className="cp-rail">
            {QUESTIONS.map((q, i) => (
              <div key={i} className={`cp-box${i === step && !showResult ? ' cur' : ''}${ans[i] !== null ? (passed[i] ? ' good' : ' bad') : ''}`}>
                <span
                  className={`cp-slot${popped === i ? ' pop' : ''}`}
                  ref={el => { slotRefs.current[i] = el; }}
                >
                  {ans[i] !== null
                    ? (passed[i] ? <TickSvg draw={popped === i} /> : <CrossSvg draw={popped === i} />)
                    : <>{String(i + 1).padStart(2, '0')}</>}
                </span>
                <span className="cp-bl">{q.tab}</span>
              </div>
            ))}
            <div className="cp-tot">
              <span className="cp-tot-lab">Your score</span>
              <b><span className={`cp-tot-n${bumped ? ' bump' : ''}`}>{score}</span><small>/{N}</small></b>
            </div>
          </div>

          {/* question stage */}
          <div className="cp-stage" ref={stageRef} aria-live="polite">
            {!showResult && step < N && (
              <div className={`cp-q${exiting ? ' out' : ' on'}`} key={step}>
                <div>
                  <span className="cp-qn">Question {step + 1} of {N}</span>
                  <p className="cp-qt">{words(QUESTIONS[step].q)}</p>
                </div>
                <div className="cp-ans">
                  <button
                    type="button"
                    className="cp-btn y"
                    ref={el => { btnRefs.current.y = el; }}
                    onClick={() => pick(true)}
                    disabled={busy}
                  >
                    <span className="cp-o"><TickSvg /></span>Yes<kbd>Y</kbd>
                  </button>
                  <button
                    type="button"
                    className="cp-btn n"
                    ref={el => { btnRefs.current.n = el; }}
                    onClick={() => pick(false)}
                    disabled={busy}
                  >
                    <span className="cp-o"><CrossSvg /></span>No<kbd>N</kbd>
                  </button>
                </div>
              </div>
            )}

            {showResult && (
              <div className="cp-res on">
                <div>
                  <span className="cp-qn" style={{ opacity: 1 }}>Result · {score}/{N}</span>
                  <h3>{score < N ? `Your solution misses ${N - score} of ${N}.` : 'Your solution ticks every box.'}</h3>
                  <p>{diagnose()}</p>
                </div>
                <button type="button" className="cp-again" onClick={reset}>Start again</button>
              </div>
            )}
          </div>

          {/* foot */}
          <div className="cp-foot">
            <button type="button" className="cp-back" onClick={showResult ? reset : goBack} disabled={answered === 0 && !showResult} aria-label="Previous question">&#8249;</button>
            <span className="cp-hint">{showResult ? 'Start again' : 'Previous question'}</span>
            <button type="button" className="button cp-cta" onClick={full}>Full comparison<span aria-hidden="true"> →</span></button>
          </div>
        </div>
      </div>
    </section>
  );
}
