'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform, type MotionStyle, type MotionValue } from 'framer-motion';
import { useStill } from '../components/use-still';

/*
 * About hero. Ported from two 21st.dev components and restyled with Checko's own colours and plain CSS:
 *  - "Interactive Dot Grid Hero" (nexus-ui): a canvas of dashes that spring away from the cursor
 *  - "Hero Section with Cards" (scrollxui): a fan of rotated cards that rise in beneath the headline
 * Layout and mood follow terminal-industries.com (dotted field, big tight headline) and valoraa.webflow.io
 * (dark stage, tilted cards rising from the bottom edge, scroll parallax).
 */

const EASE = [0.22, 1, 0.36, 1] as const;
const COLORS = ['#c9962b', '#8fb3a6', '#4eab47', '#f7f5f0'];

type Dash = { ox: number; oy: number; x: number; y: number; vx: number; vy: number; w: number; h: number; rot: number; color: string; alpha: number };

export function DashField({ still }: { still: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cvs = ref.current;
    const ctx = cvs?.getContext('2d');
    if (!cvs || !ctx) return;

    const GAP = 60, RADIUS = 130, PUSH = 7, SPRING = 0.065, DAMP = 0.8;
    let W = 0, H = 0, raf = 0, visible = true;
    let dashes: Dash[] = [];
    const mouse = { x: -9999, y: -9999, on: false };

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = cvs.offsetWidth; H = cvs.offsetHeight;
      cvs.width = W * dpr; cvs.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dashes = [];
      for (let r = 0; r <= Math.ceil(H / GAP); r++) {
        for (let c = 0; c <= Math.ceil(W / GAP); c++) {
          const ox = c * GAP + (Math.random() - 0.5) * GAP * 1.1;
          const oy = r * GAP + (Math.random() - 0.5) * GAP * 1.1;
          dashes.push({
            ox, oy, x: ox, y: oy, vx: 0, vy: 0,
            w: 1.6 + Math.random() * 1.4, h: 6 + Math.random() * 8, rot: Math.random() * Math.PI * 2,
            color: COLORS[Math.floor(Math.random() * COLORS.length)], alpha: 0.18 + Math.random() * 0.3,
          });
        }
      }
    };

    const draw = () => {
      if (!visible || document.hidden) { raf = 0; return; }
      ctx.clearRect(0, 0, W, H);
      for (const p of dashes) {
        if (mouse.on && !still) {
          const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
          if (d2 < RADIUS * RADIUS && d2 > 0.01) {
            const d = Math.sqrt(d2), f = ((RADIUS - d) / RADIUS) ** 2 * PUSH;
            p.vx += (dx / d) * f; p.vy += (dy / d) * f;
          }
        }
        p.vx = (p.vx + (p.ox - p.x) * SPRING) * DAMP; p.vy = (p.vy + (p.oy - p.y) * SPRING) * DAMP;
        p.x += p.vx; p.y += p.vy;
        const speed = Math.hypot(p.vx, p.vy);
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(speed > 0.5 ? Math.atan2(p.vy, p.vx) + Math.PI / 2 : p.rot);
        ctx.globalAlpha = Math.min(1, p.alpha + speed * 0.08);
        ctx.fillStyle = p.color;
        const h = p.h + Math.min(speed * 0.6, 6);
        ctx.beginPath(); ctx.roundRect(-p.w / 2, -h / 2, p.w, h, p.w / 2); ctx.fill();
        ctx.restore();
      }
      raf = requestAnimationFrame(draw);
    };
    const start = () => { if (!raf && visible && !document.hidden) raf = requestAnimationFrame(draw); };

    const onMove = (e: MouseEvent) => { const r = cvs.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.on = true; };
    const onLeave = () => { mouse.on = false; };
    const io = new IntersectionObserver(([e]) => { visible = e?.isIntersecting ?? true; start(); }, { threshold: 0.01 });
    const ro = new ResizeObserver(build);

    io.observe(cvs); ro.observe(cvs); build(); start();
    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('visibilitychange', start);
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('visibilitychange', start);
    };
  }, [still]);

  return <canvas ref={ref} className="abp-canvas" aria-hidden="true" />;
}

// product images already on the site, each wearing a Checko label (the Checko label is visible on every one)
const CARDS = [
  { src: '/assets/ind2/agro.webp', label: 'Agriculture' },
  { src: '/assets/ind2/build.webp', label: 'Building' },
  { src: '/assets/ind2/auto.webp', label: 'Automotive' },
  { src: '/assets/ind2/nutra.webp', label: 'Nutrition' },
  { src: '/assets/ind2/sports.webp', label: 'Sports' },
];

function FanCard({ card, i, progress, still }: { card: (typeof CARDS)[number]; i: number; progress: MotionValue<number>; still: boolean }) {
  const slot = i - 2;                                   // -2 … 2, the middle card is 0
  const lift = useTransform(progress, [0, 1], [0, -30 - (2 - Math.abs(slot)) * 30]);   // parallax: the middle rises most
  return (
    <motion.div
      className="abp-card"
      style={{ '--i': slot, rotate: slot * 11, zIndex: 10 - Math.abs(slot) } as unknown as MotionStyle}
      initial={still ? false : { opacity: 0, y: 90 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.7 + Math.abs(slot) * 0.12, ease: EASE }}
    >
      <motion.div className="abp-card-in" style={{ y: still ? 0 : lift }}>
        <Image src={card.src} alt={`${card.label} product wearing a Checko label`} fill sizes="(max-width: 720px) 140px, 240px" priority={slot === 0} />
        <span className="abp-card-tag">{card.label}</span>
      </motion.div>
    </motion.div>
  );
}

const LINES: { text: string; gold?: boolean }[] = [{ text: 'Born in the lab.' }, { text: 'Proven on 400M+ products.', gold: true }];

export default function AboutHero() {
  const root = useRef<HTMLElement>(null);
  const still = useStill();
  const { scrollYProgress } = useScroll({ target: root, offset: ['start start', 'end start'] });
  let n = 0;

  return (
    <section ref={root} className="abp-hero" aria-labelledby="abp-title">
      <DashField still={still} />
      <div className="abp-hero-copy">
        <motion.p className="abp-kicker" initial={still ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
          About Checko
        </motion.p>
        <h1 id="abp-title">
          {LINES.map((line, li) => (
            <span key={line.text} className={`abp-line${line.gold ? ' abp-gold' : ''}`}>
              {line.text.split(' ').map(word => (
                <span key={word + n} className="abp-w">
                  <motion.span
                    initial={still ? false : { y: '110%' }} animate={{ y: 0 }}
                    transition={{ duration: 0.75, delay: 0.15 + 0.07 * n++, ease: EASE }}
                  >{word}{' '}</motion.span>
                </span>
              ))}
              {li < LINES.length - 1 && <br />}
            </span>
          ))}
        </h1>
        <motion.p className="abp-lead" initial={still ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.55, ease: EASE }}>
          Checko was born at IIT Kanpur’s National Centre for Flexible Electronics. Today it protects products across 10+ industries.
        </motion.p>
        <motion.div className="abp-actions" initial={still ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.65, ease: EASE }}>
          <a className="button abp-btn-light" href="/#contact">Book a demo</a>
          <a className="button abp-btn-ghost" href="#team">Meet the team</a>
        </motion.div>
      </div>

      <div className="abp-fan" aria-label="Products protected by Checko across industries">
        {CARDS.map((c, i) => <FanCard key={c.label} card={c} i={i} progress={scrollYProgress} still={still} />)}
      </div>
    </section>
  );
}
