'use client';
import { motion } from 'framer-motion';
import { DashField } from '../about/about-hero';
import { useStill } from './use-still';

const EASE = [0.22, 1, 0.36, 1] as const;
export type HeroLine = { text: string; gold?: boolean };

/** The one hero every inner page shares: dark aurora, dashes that follow the cursor, a big headline with one gold line,
 *  and a slot at the bottom edge for a visual that rises out of it. Same look as the About page. */
export default function PageHero({ id, eyebrow, lines, lead, actions, children, split }: {
  split?: boolean; id: string; eyebrow: string; lines: HeroLine[]; lead: string;
  actions: { label: string; href: string; ghost?: boolean }[]; children?: React.ReactNode;
}) {
  const still = useStill();
  let n = 0;
  return (
    <section className={`abp-hero pk-hero${split ? ' split' : ''}`} aria-labelledby={id}>
      <DashField still={still} />
      <div className="abp-hero-copy">
        <motion.p className="abp-kicker" initial={still ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>{eyebrow}</motion.p>
        <h1 id={id}>
          {lines.map((line, li) => (
            <span key={line.text} className={`abp-line${line.gold ? ' abp-gold' : ''}`}>
              {line.text.split(' ').map(word => (
                <span key={word + n} className="abp-w">
                  <motion.span initial={still ? false : { y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.75, delay: 0.15 + 0.07 * n++, ease: EASE }}>{word}{' '}</motion.span>
                </span>
              ))}
              {li < lines.length - 1 && <br />}
            </span>
          ))}
        </h1>
        <motion.p className="abp-lead" initial={still ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.55, ease: EASE }}>{lead}</motion.p>
        <motion.div className="abp-actions" initial={still ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.65, ease: EASE }}>
          {actions.map(a => <a key={a.label} className={`button ${a.ghost ? 'abp-btn-ghost' : 'abp-btn-light'}`} href={a.href}>{a.label}</a>)}
        </motion.div>
      </div>
      {children && <div className="pk-rise">{children}</div>}
    </section>
  );
}
