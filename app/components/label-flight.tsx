'use client';

import { useEffect, useRef } from 'react';
import { setLabelDocked } from './label-dock';
import { onScrollFrame } from './smooth-scroll';

/*
 * The handoff between the hero and Scan to verify: the instant the hero's own story finishes (its
 * tag resting, tiltable), scrolling on carries that same tag down to wherever the product's own
 * label actually sits (`data-label-dock` gives its live screen position and size). Scan to verify
 * stays paused (`setLabelDocked(false)`) until the landing completes.
 *
 * The hero's sticky stage releases and scrolls away over exactly one viewport height of its own
 * accord, so the flight can't be pinned scroll bolted on after it (by the time a second pinned
 * section even started, the real tag would already have scrolled off screen). Instead this reads
 * the hero's own scroll progress; the moment that reaches 1, it freezes the tag's on-screen spot,
 * hides the real one, and takes over with a fixed clone that eases toward the dock's position.
 *
 * Three things keep the landing smooth rather than sliding a frame behind the page:
 *  - the update runs inside the smooth scroller's own frame (onScrollFrame), so the tag is placed
 *    against the scroll position the page is painting, not the one it painted last frame;
 *  - the size is carried by `scale`, never by width/height, so a frame costs one composite instead
 *    of a layout of the whole SVG;
 *  - the dock's box is measured once per landing and then held, so the tag settles onto a fixed
 *    spot instead of chasing a target that is itself still settling.
 *
 * Progress is driven by a further stretch of scroll, not by "has the dock reached some on-screen
 * spot yet": tying it to the dock's position seems more precise, but if someone stops scrolling
 * before the dock gets there — which is normal — the landing would never finish and Scan to verify
 * would wait forever. A fixed stretch always completes, and it is measured against the screen so a
 * phone and a desktop take the same share of a scroll to land, not the same number of pixels.
 */
const flightDistance = () => Math.max(420, Math.min(860, Math.round(window.innerHeight * 0.85)));

type Box = { x: number; y: number; w: number; h: number };

export default function LabelFlight() {
  const tagRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tag = tagRef.current;
    if (!tag) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setLabelDocked(true); return; }

    const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    let heroEl: HTMLElement | null = null, tagbox: HTMLElement | null = null, dock: HTMLElement | null = null;
    const find = () => {
      if (!heroEl?.isConnected) heroEl = document.querySelector('.ck-hero');
      if (!tagbox?.isConnected) tagbox = document.querySelector('.ck-hero [data-ck="tagbox"]');
      if (!dock?.isConnected) dock = document.querySelector('[data-label-dock]');
      return !!(heroEl && tagbox && dock);
    };

    let locked = false, start: Box | null = null, land: DOMRect | null = null, lockY = 0;
    let dist = flightDistance();
    let boxShown: string | null = null, lastP = -1, lastY = NaN, raf = 0;
    let fedByScroll = false, idle = 0;

    // the tag's own box is written once per landing; every frame after that is transform only
    const setBox = (b: Box) => {
      tag.style.width = `${b.w}px`;
      tag.style.height = `${b.h}px`;
    };
    const showTagbox = (on: boolean) => {
      const v = on ? '1' : '0';
      if (boxShown === v || !tagbox) return;
      tagbox.style.opacity = v;
      boxShown = v;
    };

    const update = () => {
      const y = window.scrollY;
      // nothing has moved: after a few settling frames, stop reading the page's layout altogether
      if (y === lastY) { if (idle > 6) return; idle++; } else idle = 0;
      if (!find() || !heroEl || !dock) return;

      const hr = heroEl.getBoundingClientRect();
      const heroTotal = hr.height - window.innerHeight;
      const heroP = heroTotal > 0 ? Math.min(1, Math.max(0, -hr.top / heroTotal)) : 0;

      if (heroP < 0.999) {
        // still inside the hero's own story: nothing to take over yet
        if (locked || lastP !== -1) { tag.style.opacity = '0'; showTagbox(true); setLabelDocked(false); lastP = -1; }
        locked = false; land = null;
        lastY = y;
        return;
      }

      if (!locked) {
        // the instant the hero finishes: freeze the tag's spot as the flight's start, the dock's
        // box as where it lands, and the scroll position at that instant as its clock
        const tr = tagbox!.getBoundingClientRect();
        if (!tr.width) { tag.style.opacity = '0'; return; }
        start = { x: tr.left, y: tr.top, w: tr.width, h: tr.height };
        lockY = y;
        dist = flightDistance();
        setBox(start);
        locked = true; lastP = -1;
      }
      if (!start) return;

      const p = Math.min(1, Math.max(0, (y - lockY) / dist));
      // nothing moved, or it has already landed and is only being scrolled past
      if (p === lastP && (y === lastY || p >= 1)) return;
      lastP = p; lastY = y;

      // Both ends of the flight move with the page, so both are read against the screen as it is
      // now: the start is where the hero's tag would be had it simply kept scrolling away, and the
      // end is wherever the product's label actually is on screen this frame. Freezing either one
      // leaves the tag hanging in the viewport while the page slides underneath it.
      land = dock.getBoundingClientRect();
      if (!land.width) { tag.style.opacity = '0'; return; }
      const sy0 = start.y - (y - lockY);

      showTagbox(false);   // the clone takes over from exactly here
      const e = ease(p);
      // One scale for both axes. Scaling width and height to the dock separately would land the
      // label exactly on it, but the two are not the same shape, so the label would be stretched to
      // fit on the way down — which is what made it look bent just before the section below.
      // It keeps its own proportions and settles centred in the dock instead.
      const k = Math.min(land.width / start.w, land.height / start.h);
      const sc = lerp(1, k, e);
      const x = lerp(start.x, land.x + (land.width - start.w * k) / 2, e);
      const ty = lerp(sy0, land.y + (land.height - start.h * k) / 2, e);
      tag.style.transform = `translate3d(${x.toFixed(2)}px, ${ty.toFixed(2)}px, 0) scale(${sc.toFixed(4)})`;
      // fully gone before the product's own label is allowed to fade in — a crossfade here (both
      // visible at once, even briefly) reads as one tag doubled on top of itself, not a handoff
      tag.style.opacity = p > 0.94 ? String(Math.max(0, (1 - p) / 0.06)) : '1';
      setLabelDocked(p >= 1);
    };

    // the smooth scroller calls this inside the frame it is painting; the loop below only covers
    // what moves without a scroll — the first measurement, and a resize
    const off = onScrollFrame(() => { fedByScroll = true; update(); });
    // the scroller already placed the tag this frame; this loop only covers frames it didn't drive
    const loop = () => { raf = requestAnimationFrame(loop); if (fedByScroll) { fedByScroll = false; return; } update(); };
    raf = requestAnimationFrame(loop);
    const onResize = () => { dist = flightDistance(); locked = false; land = null; lastP = -1; lastY = NaN; idle = 0; };
    window.addEventListener('resize', onResize);

    return () => {
      off(); cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      setLabelDocked(true);
      if (tagbox) tagbox.style.opacity = '1';
    };
  }, []);

  return (
    <div ref={tagRef} className="lf-tag" aria-hidden="true">
      {/* the same picture the hero ends on, so the handoff changes nothing the eye can see */}
      <img src="/checko-hero/checko-label.webp" alt="" width={650} height={582} />
    </div>
  );
}
