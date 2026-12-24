'use client';

import Image from 'next/image';
import { AnimatePresence, LazyMotion, domAnimation, m, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { products, type Product } from '../content';
import { useLabelDocked } from './label-dock';

/*
 * Hero demo: the phone really scans the label.
 * The product sits in the middle; the phone glides over it until its camera is on the Checko label, holds,
 * scans and confirms, then lifts away while the next product slides in. On desktop the phone can also be
 * moved with the mouse (hover over it and it follows the cursor): bring its camera onto the label and the scan starts. The camera always shows
 * what is underneath it, magnified, so the screen and the product agree.
 */

// phases: 0 moving into position → 1 hold steady → 2 scanning → 3 verified → 4 phone lifts away (ms each)
const PHASES = [1500, 300, 850, 700, 450];
const SCALE = 0.55;          // the phone is drawn at 55% of its design size
const REST = { x: 0.74, y: 0.1 }; // where the phone waits, as fractions of the stage width (always on screen)

// the product slot in the middle of the stage (fractions of the stage width; the stage is 600 × 590)
const SLOT = { x: 0.04, y: 0.06, w: 0.56, h: 0.5 };
/** The laid-over label is this much larger than the printed label's box, to cover it fully. */
const COVER = 1.06;
const SLOT_TALL = { x: 0.11, y: 0.05, w: 0.44, h: 0.6 };

function Check({ animated = false }: { animated?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <m.path d="m5 12 4.5 4.5L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
        initial={animated ? { pathLength: 0 } : false} animate={{ pathLength: 1 }} transition={{ duration: 0.45, delay: 0.15 }} />
    </svg>
  );
}

// where the product's label sits on the stage, in px. Measured from the product's own slot when it is on the page
// (the CSS decides the slot, and it changes with the screen size), else from the SLOT fractions of the stage width.
function labelBox(p: Product, W: number, slot?: HTMLElement | null) {
  const s = p.aspect < 0.8 ? SLOT_TALL : SLOT;
  const sx = slot ? slot.offsetLeft : s.x * W, sy = slot ? slot.offsetTop : s.y * W;
  const bw = slot ? slot.offsetWidth : s.w * W, bh = slot ? slot.offsetHeight : s.h * W;
  // the photo is fitted inside the slot (object-fit: contain)
  let dw = bw, dh = bw / p.aspect;
  if (dh > bh) { dh = bh; dw = bh * p.aspect; }
  const ix = sx + (bw - dw) / 2, iy = sy + (bh - dh) / 2;
  const [tx, ty, tw, th] = p.tag;
  return { img: { x: ix, y: iy, w: dw, h: dh }, cx: ix + (tx + tw / 2) * dw, cy: iy + (ty + th / 2) * dh, w: tw * dw, h: th * dh };
}

const LABEL_IMG = '<img src="/checko-hero/checko-label.webp" alt="" draggable="false">';

export default function ScanDemo() {
  // the server cannot know the visitor's motion preference, so the first render always assumes motion and the real value is applied after mount
  const reducedPref = !!useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const reduced = mounted && reducedPref;
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const pos = useRef<HTMLDivElement>(null);
  const phoneEl = useRef<HTMLDivElement>(null);
  const cam = useRef<HTMLDivElement>(null);
  const live = useRef<HTMLImageElement>(null);
  const dock = useRef<HTMLSpanElement>(null);   // marks the label on the product, where the hero's label lands
  const docked = useLabelDocked();
  const tagLabel = useRef<HTMLDivElement>(null);   // the Checko label laid over the pack's printed one
  const liveLabel = useRef<HTMLDivElement>(null);  // the same label in the camera view
  const [inView, setInView] = useState(false);
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [fine, setFine] = useState(false);
  const [hint, setHint] = useState(true);
  const holdUntil = useRef(0);   // after a drag, auto play waits until this time
  const st = useRef({ x: -1, y: -1, ry: 0, lastPhase: -1, lastIndex: -1, phaseT: 0, drag: false, gx: 0, gy: 0, onLabel: false, index: 0, phase: 0, vis: false, lastL: null as ReturnType<typeof labelBox> | null });
  st.current.index = index; st.current.phase = phase; st.current.vis = inView && docked;
  const running = inView && docked && !reduced && !dragging;

  // every time the demo scrolls into view it starts again: the phone waits at its rest spot, then travels to the label
  // (and the moment the hero's label lands on the product, the phone sets off to scan it)
  useEffect(() => { if (inView && docked) { setPhase(0); holdUntil.current = 0; } }, [inView, docked]);
  useEffect(() => { setFine(matchMedia('(hover: hover) and (pointer: fine)').matches); setMounted(true); }, []);

  // the automatic sequence (paused while someone drags the phone)
  useEffect(() => {
    if (!running) return;
    const wait = Math.max(0, holdUntil.current - performance.now());
    const t = window.setTimeout(() => {
      if (phase >= PHASES.length - 1) { setIndex(i => (i + 1) % products.length); setPhase(0); }
      else setPhase(phase + 1);
    }, PHASES[phase] + wait);
    return () => clearTimeout(t);
  }, [running, phase, index]);

  // the frame loop: moves the phone (towards its target, or under the cursor) and keeps the camera view in step
  useEffect(() => {
    const sg = stage.current, ps = pos.current, ph = phoneEl.current, cm = cam.current;
    if (!sg || !ps || !ph || !cm) return;
    let raf = 0, last = performance.now(), lastInView = false;
    // the camera's centre inside the (unscaled) phone, from layout offsets (not affected by transforms)
    const camOffset = () => {
      let x = cm.offsetWidth / 2, y = cm.offsetHeight / 2, el: HTMLElement | null = cm;
      while (el && el !== ph) { x += el.offsetLeft; y += el.offsetTop; el = el.offsetParent as HTMLElement | null; }
      return { x: x * SCALE, y: y * SCALE };
    };
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      // measured here instead of through an IntersectionObserver: that observer sometimes never
      // fired again after the very first (not-in-view) callback, leaving the demo stuck believing
      // it was off screen forever. This reads the real position every frame, so it can't go stale.
      const sr = sg.getBoundingClientRect();
      const visible = Math.max(0, Math.min(sr.bottom, window.innerHeight) - Math.max(sr.top, 0));
      const nowInView = sr.height > 0 && visible / sr.height >= 0.4;
      if (nowInView !== lastInView) { lastInView = nowInView; setInView(nowInView); }
      const W = sg.clientWidth, s = st.current, co = camOffset();
      const p = products[s.index], slotEl = sg.querySelector<HTMLElement>('.ps-centre:not(.ps-ghost)');
      // between products, there's a frame where no element carries '.ps-centre' yet; recomputing
      // without it would fall back to a rough stage-wide estimate and the label would jump off the
      // pack for that instant, so it keeps the last real measurement instead until the next one lands
      const L = slotEl ? labelBox(p, W, slotEl) : s.lastL ?? labelBox(p, W, null);
      s.lastL = L;
      // where the label will be once the incoming pack has landed (an invisible copy of the centre slot, without the
      // slide): the phone heads there directly, instead of chasing the label down while the pack slides in
      const ghostEl = sg.querySelector<HTMLElement>('.ps-ghost');
      const T = ghostEl ? labelBox(p, W, ghostEl) : L;
      const dk = dock.current;
      const tl = tagLabel.current;
      // a little larger than the printed label's box, so none of the printed one shows round the edges
      const cw = L.w * COVER, ch = L.h * COVER;
      if (tl) { tl.style.transform = `translate3d(${(L.cx - cw / 2).toFixed(1)}px, ${(L.cy - ch / 2).toFixed(1)}px, 0)`; tl.style.width = `${cw.toFixed(1)}px`; tl.style.height = `${ch.toFixed(1)}px`; }
      if (dk) { dk.style.transform = `translate3d(${(L.cx - cw / 2).toFixed(1)}px, ${(L.cy - ch / 2).toFixed(1)}px, 0)`; dk.style.width = `${cw.toFixed(1)}px`; dk.style.height = `${ch.toFixed(1)}px`; }
      let tx: number, ty: number;
      if (s.x < 0) { s.x = REST.x * W; s.y = REST.y * W; }
      if (!s.vis) { s.x = REST.x * W; s.y = REST.y * W; s.lastPhase = -1; tx = s.x; ty = s.y; }   // off screen: wait at the rest spot
      else if (s.drag) { tx = Math.max(0, Math.min(W - ps.offsetWidth, s.gx)); ty = Math.max(-0.06 * W, Math.min(sg.clientHeight - ps.offsetHeight, s.gy)); }   // stays inside the stage
      else if (now < holdUntil.current && !s.onLabel) { tx = s.x; ty = s.y; }        // just let go: stay put for a moment
      else if (s.phase >= 4) { tx = REST.x * W; ty = REST.y * W; }                    // lift away
      else {
        // camera onto the label; while it is still "finding the label" the phone sweeps over the pack, narrowing in on the QR
        if (s.phase !== s.lastPhase || s.index !== s.lastIndex) { s.lastPhase = s.phase; s.lastIndex = s.index; s.phaseT = now; }
        const el0 = (now - s.phaseT) / 1000;
        const amp = s.phase === 0 && !reduced ? Math.max(0, 1 - el0 / 1.2) : 0;
        const sw = amp * amp;
        tx = T.cx - co.x + Math.cos(el0 * 4.1 + 1) * W * 0.11 * sw; ty = T.cy - co.y + Math.sin(el0 * 3.1) * W * 0.07 * sw;
      }
      const k = s.drag ? 1 - Math.exp(-dt * 13) : 1 - Math.exp(-dt * (reduced ? 60 : 9));
      const px = s.x;
      s.x += (tx - s.x) * k; s.y += (ty - s.y) * k;
      // the phone leans into its movement, like a hand moving it
      const v = dt > 0 ? (s.x - px) / dt / W : 0;
      s.ry += (Math.max(-1, Math.min(1, v * 1.6)) * 14 - s.ry) * (1 - Math.exp(-dt * 8));
      const el = root.current;
      if (el && !reduced) {
        el.style.setProperty('--ry', `${(s.ry + Math.sin(now / 1700) * 3).toFixed(2)}deg`);
        el.style.setProperty('--rx', `${(Math.cos(now / 2300) * 2).toFixed(2)}deg`);
        el.style.setProperty('--gp', `${(50 - s.ry * 2.5).toFixed(1)}%`);
        el.style.setProperty('--sx', (s.ry / 14).toFixed(3));
      }
      ps.style.transform = `translate3d(${s.x.toFixed(1)}px, ${s.y.toFixed(1)}px, 0)`;
      // the camera shows what is underneath it, magnified
      const cx = s.x + co.x, cy = s.y + co.y;
      const camW = cm.offsetWidth, camH = cm.offsetHeight; // unscaled px inside the phone
      // magnify until the product's own label fills the camera, so the phone is reading the QR that is really on the pack
      const z = Math.min(9, Math.min(camW * 0.74 / L.w, camH * 0.74 / L.h));
      if (live.current) {
        live.current.style.width = `${L.img.w * z}px`; live.current.style.height = `${L.img.h * z}px`;
        live.current.style.transform = `translate3d(${(camW / 2 - (cx - L.img.x) * z).toFixed(1)}px, ${(camH / 2 - (cy - L.img.y) * z).toFixed(1)}px, 0)`;
      }
      const ll = liveLabel.current;
      if (ll) {
        ll.style.width = `${cw * z}px`; ll.style.height = `${ch * z}px`;
        ll.style.transform = `translate3d(${(camW / 2 - (cx - (L.cx - cw / 2)) * z).toFixed(1)}px, ${(camH / 2 - (cy - (L.cy - ch / 2)) * z).toFixed(1)}px, 0)`;
      }
      s.onLabel = Math.abs(cx - L.cx) < L.w * 0.55 && Math.abs(cy - L.cy) < L.h * 0.6;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [reduced]);

  // hovering (desktop): the phone follows the mouse while the cursor is over it; when its camera reaches the label, the scan starts
  const drag = useRef({ ox: 0, oy: 0 });
  const onMove = (e: React.PointerEvent) => {
    const s = st.current, sg = stage.current, ps = pos.current;
    if (!fine || e.pointerType !== 'mouse' || !sg || !ps) return;
    const r = sg.getBoundingClientRect(), b = ps.getBoundingClientRect();
    const near = (m: number) => e.clientX >= b.left - m && e.clientX <= b.right + m && e.clientY >= b.top - m && e.clientY <= b.bottom + m;
    // grab as soon as the cursor is on the phone; let go only once it has clearly moved away (so the phone's own lag never drops it)
    const over = s.drag ? near(70) : near(0);
    if (over && !s.drag) {                       // the cursor reached the phone: it now follows the cursor
      drag.current = { ox: e.clientX - r.left - s.x, oy: e.clientY - r.top - s.y };
      s.gx = s.x; s.gy = s.y; s.drag = true;
      setDragging(true); setHint(false); setPhase(0);
    } else if (!over && s.drag) { onUp(); return; }  // the cursor left the phone: it stops where it is
    if (s.drag) { s.gx = e.clientX - r.left - drag.current.ox; s.gy = e.clientY - r.top - drag.current.oy; }
  };
  const onUp = () => {
    const s = st.current;
    if (!s.drag) return;
    s.drag = false; setDragging(false);
    // let the user's scan finish, or give them a moment, before the demo carries on by itself
    holdUntil.current = performance.now() + 3500;
  };
  // while dragging: on the label → hold, scan, verify; off it → back to "positioning"
  useEffect(() => {
    if (!dragging) return;
    let t = 0;
    const tick = () => {
      const s = st.current;
      if (s.onLabel) {
        if (s.phase === 0) setPhase(1);
      } else if (s.phase > 0 && s.phase < 3) setPhase(0);
      t = window.setTimeout(tick, 120);
    };
    tick();
    return () => clearTimeout(t);
  }, [dragging]);
  useEffect(() => {
    // a scan started by dragging runs through its steps even while the mouse is still down
    if (!dragging || phase === 0 || phase >= 3) return;
    const t = window.setTimeout(() => { if (st.current.onLabel) setPhase(phase + 1); }, PHASES[phase]);
    return () => clearTimeout(t);
  }, [dragging, phase]);

  // the product that just left slides out to the left before it rejoins the queue
  const [exiting, setExiting] = useState<number | null>(null);
  const lastIndex = useRef(index);
  useEffect(() => {
    if (lastIndex.current === index) return;
    const n = products.length, forward = index === (lastIndex.current + 1) % n, gone = lastIndex.current;
    lastIndex.current = index;
    if (!forward) { setExiting(null); return; }
    setExiting(gone);
    const t = window.setTimeout(() => setExiting(null), 1000);
    return () => clearTimeout(t);
  }, [index]);
  const stepped = lastIndex.current !== index && index === (lastIndex.current + 1) % products.length;
  const exitNow = stepped ? lastIndex.current : lastIndex.current !== index ? null : exiting;

  const product = products[index];
  // every pack wears the same Checko label; the first carries the ink the hero just developed, the rest their own
  // one label on every product, and the same picture the hero ends on: same QR, same pattern, same serial
  const labelArt = LABEL_IMG;
  const verified = reduced || (phase >= 3 && phase < 4) || (phase === 4 && !dragging);
  const scanning = phase === 2 && !reduced;

  return (
    <LazyMotion features={domAnimation} strict>
      <div className="scan-wrap">
      <div ref={root} className={`visual scan-real${!fine && !reduced ? ' auto-turn' : ''}`} role="img"
        aria-label={`Demonstration: a phone moves over the Checko label on ${product.name}, scans it and shows that the product is genuine.`}>
        <div ref={stage} className="visual-stage" aria-hidden="true" onPointerMove={onMove} onPointerLeave={onUp}>
          {products.map((p, i) => {
            const n = products.length, o = ((i - index) % n + n) % n; // 0 centre, 1 next, others waiting
            const slot = i === exitNow ? 'exit' : o === 0 ? 'centre' : o === 1 ? 'next' : 'wait';
            return (
              <div key={p.id} className={`ps ps-${slot}`} data-tall={p.aspect < 0.8 ? '' : undefined}>
                <Image src={`/assets/${p.id}.webp`} alt="" fill sizes="(max-width: 860px) 70vw, 32vw" quality={90} priority={i === 0} />
              </div>
            );
          })}
          {/* invisible: the centre slot's final place, for the phone to aim at while a pack is still sliding in */}
          <div className="ps ps-centre ps-ghost" data-tall={product.aspect < 0.8 ? '' : undefined} aria-hidden="true" />
          <div ref={tagLabel} className={`sd-label${docked ? ' on' : ''}`} dangerouslySetInnerHTML={{ __html: labelArt }} />
          <span ref={dock} className="label-dock" data-label-dock />

          <div ref={pos} className={`phone-pos${dragging ? ' dragging' : ''}${fine ? ' can-drag' : ''}`}
           >
            <div ref={phoneEl} className="phone">
              <div className="phone-side" />
              <i className="phone-glare" />
              <div className="screen">
                <div className="status"><span>9:41</span><span className="island" /><span className="bars"><i /><i /><i /></span></div>
                <div className="app-brand">
                  <img className="app-logo" src="/assets/checko.svg" alt="" width={479} height={139} />
                  <span>PRODUCT AUTHENTICATION</span>
                </div>
                <div ref={cam} className="camera">
                  {/* live view: whatever is under the camera, magnified */}
                  <img ref={live} className="cam-live" src={`/assets/${product.id}.webp`} alt="" decoding="async" />
                  <div ref={liveLabel} className={`cam-label${docked ? ' on' : ''}`} dangerouslySetInnerHTML={{ __html: labelArt }} />
                  <div className={`focus-frame${verified ? ' success' : ''}`}><i /><i /><i /><i />{scanning && <div className="scan-line" />}</div>
                  {verified && <span className="camera-badge">3D PATTERN MATCHED</span>}
                </div>
                <AnimatePresence mode="wait">
                  {verified ? (
                    <m.div className="result" key="verified" initial={reduced ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                      <div className="success-icon"><Check animated={!reduced} /></div>
                      <strong>Verified</strong>
                      <p>This is a<br /><b>genuine product</b></p>
                      <span className="secure-note">Checked against the registered label</span>
                    </m.div>
                  ) : (
                    <m.div className="scan-copy" key="scanning" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                      {scanning && <span className="scan-spinner" />}
                      <strong>{phase === 0 ? (dragging ? 'Move onto the label…' : 'Finding the label…') : phase === 1 ? 'Hold steady' : 'Scanning label…'}</strong>
                      <p>Any phone. Any light.</p>
                      {scanning && <div className="progress"><i className="scan-progress" /></div>}
                    </m.div>
                  )}
                </AnimatePresence>
                <span className="home-indicator" />
              </div>
            </div>
          </div>
        </div>
      </div>
      {fine && <p className={`hc-hint${hint ? '' : ' gone'}`}>Tip: hover over the phone and move it onto the label to scan it yourself.</p>}
      </div>
    </LazyMotion>
  );
}
