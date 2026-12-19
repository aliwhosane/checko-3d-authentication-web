'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { motion, useInView, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useStill } from '../components/use-still';

/*
 * "Our belief", on a light stage, like the home page:
 *  - the statement lights up word by word as you scroll (21st.dev "Text Reveal"),
 *  - a market of products: a customer's scan sweeps across it, real ones turn green, fakes are caught
 *    and struck out while the counter climbs (the same "fakes turn green when checked" idea as the home page).
 */

const STATEMENT = 'Fakes sell when counterfeiters think they can get away easily.'.split(' ');

function Word({ word, i, n, progress, still }: { word: string; i: number; n: number; progress: MotionValue<number>; still: boolean }) {
  const from = (i / n) * 0.78;
  const o = useTransform(progress, [from, from + 0.22], [0.18, 1]);
  const y = useTransform(progress, [from, from + 0.22], [14, 0]);
  return <motion.span className={`abp-sw${word.startsWith('counterfeiters') ? ' hl' : ''}`} style={still ? undefined : { opacity: o, y }}>{word}</motion.span>;
}

function Highlight({ children, delay = 0, still }: { children: React.ReactNode; delay?: number; still: boolean }) {
  return (
    <motion.mark
      className="abp-hl"
      initial={still ? false : { backgroundSize: '0% 100%' }}
      whileInView={{ backgroundSize: '100% 100%' }}
      viewport={{ once: true, amount: 1, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >{children}</motion.mark>
  );
}

const rise = (d: number, still: boolean) => ({
  initial: still ? false as const : { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.8, delay: d, ease: [0.22, 1, 0.36, 1] as const },
});

/* real products from the industries belt, twelve of them; a few are "copies" in this sample */
const PRODUCTS = ['fmcg', 'pharma', 'lub', 'apparel', 'auto', 'agro', 'nutra', 'elec', 'home', 'sports', 'build', 'ecom'];
const BELT = new Set(['fmcg', 'pharma', 'lub', 'apparel']); // these four carry the Checko label in the belt set
const COLS = 4, N = PRODUCTS.length;
const FAKES = new Set([2, 6, 9]);

/* the scan walks the shelf product by product: genuine ones are cleared, copies are stamped and the count climbs */
function Market({ still }: { still: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const seen = useInView(box, { amount: 0.4 });
  const [at, setAt] = useState(still ? N : -1);

  useEffect(() => {
    if (still || !seen) return;
    const t = setInterval(() => setAt(v => (v >= N + 3 ? -1 : v + 1)), 700);
    return () => clearInterval(t);
  }, [still, seen]);

  const scanned = Math.max(0, Math.min(at, N));
  const caught = [...FAKES].filter(i => i < at).length;
  const col = Math.max(at, 0) % COLS, row = Math.floor(Math.max(at, 0) / COLS);

  return (
    <div className="abp-mk abp-tkt" ref={box} aria-hidden="true">
      <div className="abp-tkt-a">
        <div className="abp-mk-top"><span><i />Shelf scan</span><span>Sample data</span></div>
        <div className="abp-mk-grid">
          {PRODUCTS.map((k, i) => {
            const done = i < at, fake = FAKES.has(i);
            return (
              <span key={k} className={`abp-tile${done ? (fake ? ' bad' : ' ok') : ''}${i === at ? ' now' : ''}`}>
                <Image src={`/assets/${BELT.has(k) ? 'ind-belt' : 'ind2'}/${k}.webp`} alt="" fill sizes="120px" />
                <b className="abp-badge">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
                    {fake ? <path d="M7 7l10 10M17 7 7 17" /> : <path d="m6 12.5 4 4L18 8" />}
                  </svg>
                </b>
                {fake && <em className="abp-stamp">Fake</em>}
              </span>
            );
          })}
          <i className="abp-scanner" style={{ '--c': col, '--r': row, opacity: at >= 0 && at < N ? 1 : 0 } as React.CSSProperties}><u /></i>
        </div>
      </div>
      <div className="abp-tkt-b">
        <div className="abp-mk-stats">
          <div><b>{scanned}<small>/{N}</small></b><span>products checked</span></div>
          <div className="red"><b>{caught}</b><span>fakes caught</span></div>
          <div className="grn"><b>{Math.max(0, scanned - caught)}</b><span>confirmed genuine</span></div>
        </div>
        <div className="abp-mk-bar"><em style={{ width: `${(scanned / N) * 100}%` }} /></div>
      </div>
    </div>
  );
}

export default function Belief() {
  const head = useRef<HTMLHeadingElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: head, offset: ['start 0.85', 'end 0.5'] });

  return (
    <section className="abp-sec abp-belief2" aria-labelledby="abp-belief-title">
      <div className="abp-wrap">
        <span className="problem-pill">Our belief</span>
        <h2 id="abp-belief-title" className="abp-statement" ref={head}>
          {STATEMENT.map((w, i) => <Word key={i} word={w} i={i} n={STATEMENT.length} progress={scrollYProgress} still={still} />)}
        </h2>

        <div className="abp-belief-grid">
          <div>
            <motion.p className="abp-belief-body" {...rise(0, still)}>
              Most anti-counterfeiting tools focus on the product. We focus on <Highlight still={still}>the counterfeiter</Highlight>.
              By giving every customer the power to verify, Checko makes the people who sell fakes <Highlight delay={0.25} still={still}>think twice</Highlight>.
            </motion.p>
            <motion.ul className="abp-bel-pts" {...rise(0.1, still)}>
              <li><b>01</b> Every customer can verify</li>
              <li><b>02</b> Every fake risks exposure</li>
              <li><b>03</b> Counterfeiters think twice</li>
            </motion.ul>
          </div>
          <motion.div {...rise(0.15, still)}><Market still={still} /></motion.div>
        </div>
      </div>
    </section>
  );
}
