'use client';

import type { PointerEvent } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import type { Leader } from './about-data';
import { useStill } from '../components/use-still';

/*
 * Leadership cards. Portrait card in a brand colour with a name plate over the bottom (frosted glass).
 * The bio opens on hover, a light follows the cursor, and the card lifts. Photos go in /public/assets/team/
 * and are filled in about-data.ts; until then each card shows a clearly marked placeholder.
 */

const EASE = [0.22, 1, 0.36, 1] as const;

const Person = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
    <circle cx="24" cy="17" r="7.5" /><path d="M8.5 42c1.5-8.5 7.5-13 15.5-13s14 4.5 15.5 13" />
  </svg>
);

export default function TeamCards({ leaders }: { leaders: Leader[] }) {
  const still = useStill();

  const move = (e: PointerEvent<HTMLLIElement>) => {
    const el = e.currentTarget, r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - r.left}px`);
    el.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <ul className="abp-people">
      {leaders.map((p, i) => {
        const empty = !p.name;
        return (
          <motion.li
            key={i}
            className={`abp-tc t${(i % 4) + 1}${empty ? ' is-empty' : ''}`}
            onPointerMove={move}
            initial={still ? false : { opacity: 0, y: 48 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 0.8, delay: i * 0.09, ease: EASE }}
          >
            <span className="abp-tc-no">{String(i + 1).padStart(2, '0')}</span>
            {p.linkedin && (
              <a className="abp-tc-in" href={p.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${p.name} on LinkedIn`}>
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M8 7h9v9" /></svg>
              </a>
            )}
            <div className="abp-tc-ph">
              {p.photo ? <Image src={p.photo} alt={p.name} fill sizes="(max-width: 480px) 90vw, (max-width: 980px) 45vw, 280px" /> : <Person />}
            </div>
            <div className="abp-tc-plate">
              <h3>{p.name || 'Name to be added'}</h3>
              <p className="abp-tc-role">{p.role || 'Role'}</p>
              <div className="abp-tc-bio"><p>{p.bio || 'One-line bio.'}</p></div>
            </div>
          </motion.li>
        );
      })}
    </ul>
  );
}
