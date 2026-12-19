'use client';

import { motion, type Variants } from 'framer-motion';
import type { ReactNode } from 'react';
import { useStill } from './use-still';

/*
 * Shared entrance motion, in Framer Motion.
 * The page's long scroll effects stay scrubbed (ScrollFx); these are the short, springy
 * entrances for groups of cards and rows — they fire once, when the group comes into view,
 * and they are the same on a phone as on a desktop. Reduced motion turns them off entirely.
 */

const EASE = [0.16, 1, 0.3, 1] as const;

const group = (stagger: number): Variants => ({
  hidden: {},
  shown: { transition: { staggerChildren: stagger, delayChildren: 0.04 } },
});

const item = (y: number): Variants => ({
  hidden: { opacity: 0, y, scale: 0.985 },
  shown: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 260, damping: 28, mass: 0.9 } },
});

/** A group whose children come in one after another. */
export function RiseGroup({ children, className, stagger = 0.08, as = 'div' }: {
  children: ReactNode; className?: string; stagger?: number; as?: 'div' | 'ul' | 'ol';
}) {
  const still = useStill();
  const M = motion[as];
  return (
    <M
      className={className}
      variants={still ? undefined : group(stagger)}
      initial={still ? undefined : 'hidden'}
      whileInView={still ? undefined : 'shown'}
      viewport={{ once: true, amount: 0.2, margin: '0px 0px -8% 0px' }}
    >
      {children}
    </M>
  );
}

/** One child of a RiseGroup, or a standalone element that rises on its own. */
export function Rise({ children, className, y = 22, solo = false, delay = 0, as = 'div' }: {
  children: ReactNode; className?: string; y?: number; solo?: boolean; delay?: number; as?: 'div' | 'li' | 'article';
}) {
  const still = useStill();
  const M = motion[as];
  if (still) return <M className={className}>{children}</M>;
  return (
    <M
      className={className}
      variants={item(y)}
      {...(solo
        ? {
            initial: 'hidden' as const,
            whileInView: 'shown' as const,
            viewport: { once: true, amount: 0.25 },
            transition: { delay, type: 'spring' as const, stiffness: 260, damping: 28 },
          }
        : {})}
    >
      {children}
    </M>
  );
}

/** A button or card that gives way a little when pressed — the app feel on touch. */
export const press = { whileTap: { scale: 0.975 }, transition: { duration: 0.12, ease: EASE } };
