'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrollToTarget } from './smooth-scroll';
import { INSIGHTS_DATA } from './insights-data';

gsap.registerPlugin(ScrollTrigger);

/*
 * Section · Solutions — "Everything your brand needs. All in one place."
 * The four Checko products, laid out like stric.com.br's product block (see the Solutions component below).
 */

/** The four products, in the order they appear. */
type Kind = 'auth' | 'engage' | 'trace' | 'insights';
/** Copy for each product tab/panel. `n` is the position number, `q` the question, `strong` an optional emphasised line. */
const CARDS: { kind: Kind; n: string; name: string; q: string; body: string; strong?: string; cta: string; label: string; href: string }[] = [
  {
    kind: 'auth', n: '01', name: 'Checko Authenticate', label: 'Authenticate', href: '/solutions#authenticate',
    q: 'Can your product prove it’s genuine?',
    body: 'Checko’s tactile 3D label uses AI to distinguish genuine depth from a flat copy, instantly proving authenticity.',
    strong: 'Any smartphone. Anytime. Anywhere.', cta: 'Explore Checko Authenticate',
  },
  {
    kind: 'engage', n: '02', name: 'Checko Engage', label: 'Engage', href: '/solutions#engage',
    q: 'Can your product talk to your customers?',
    body: 'Connect with customers through every genuine purchase — with warranty registration, loyalty programmes, product demos, offers and personalised experiences.',
    cta: 'Explore Checko Engage',
  },
  {
    kind: 'trace', n: '03', name: 'Checko Trace', label: 'Trace', href: '/solutions#trace',
    q: 'Can you trust every step of your supply chain?',
    body: 'Authenticate products as they move through the supply chain — from factory to shelf. Verify movement at every stage and identify diversion, tampering or anomalies before they become bigger problems.',
    cta: 'Explore Checko Trace',
  },
  {
    kind: 'insights', n: '04', name: 'Checko Insights', label: 'Insights', href: '/solutions#insights',
    q: 'Are you listening to every signal?',
    body: 'Turn product interactions into actionable market intelligence. Understand genuine demand, discover consumer behaviour, identify suspicious activity and see what is happening across regions in real time.',
    cta: 'Explore Checko Insights',
  },
];

const Flag = () => <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3.2 18 16.5H2z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /><path d="M10 8.4v3.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /><circle cx="10" cy="14.2" r="1" fill="currentColor" /></svg>;

/* Authenticate: a tactile 3D label rises out of its window as a rotating depth mesh, AI measures
 * the raised relief (noise-field canvases double as the label texture and the window's relief
 * map), the mesh folds back and the label is sealed genuine. */
function VisAuth({ on }: { on: boolean }) {
  const hostRef = useRef<HTMLDivElement>(null);
  // handle to the scene's controls, filled in by the setup effect below: play() runs the animation, still() shows the
  // finished frame (reduced motion), cancel() stops everything.
  const apiRef = useRef<{ play: () => void; still: () => void; cancel: () => void } | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const $ = <T extends Element = HTMLElement>(id: string) => host.querySelector<T>('#' + id);

    let seed = 11;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    function field(W: number, Hh: number, n: number, r0: number, r1: number) {
      const H = new Float32Array(W * Hh);
      for (let k = 0; k < n; k++) {
        const cx = rnd() * W, cy = rnd() * Hh, r = r0 + rnd() * (r1 - r0), a = .5 + rnd() * .7, R = Math.ceil(r * 2.6);
        for (let y = Math.max(0, (cy - R) | 0); y < Math.min(Hh, cy + R); y++)
          for (let x = Math.max(0, (cx - R) | 0); x < Math.min(W, cx + R); x++) {
            const d = ((x - cx) ** 2 + (y - cy) ** 2) / (r * r);
            if (d < 7) H[y * W + x] += a * Math.exp(-d);
          }
      }
      let m = 0; for (const v of H) m = Math.max(m, v);
      for (let i = 0; i < H.length; i++) H[i] /= m || 1;
      return H;
    }

    const lb = $('vau-lb');
    if (lb) {
      const W = 300, Hh = 168, B = field(W, Hh, 1400, 2, 5);
      const c = document.createElement('canvas'); c.width = W; c.height = Hh;
      const x = c.getContext('2d')!; const im = x.createImageData(W, Hh);
      for (let i = 0; i < W * Hh; i++) { const v = B[i] > .17 ? 20 : 245; im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v; im.data[i * 4 + 3] = 255; }
      x.putImageData(im, 0, 0);
      (lb as HTMLElement).style.backgroundImage = `url(${c.toDataURL()})`;
    }
    host.querySelectorAll<HTMLCanvasElement>('.vau-qr').forEach(c => {
      const x = c.getContext('2d'); if (!x) return;
      x.fillStyle = '#fff'; x.fillRect(0, 0, 25, 25); x.fillStyle = '#111';
      let s2 = 5; const r2 = () => (s2 = (s2 * 16807) % 2147483647) / 2147483647;
      for (let y = 0; y < 25; y++) for (let X = 0; X < 25; X++) if (r2() < .5) x.fillRect(X, y, 1, 1);
      [[0, 0], [18, 0], [0, 18]].forEach(([a, b]) => { x.fillStyle = '#111'; x.fillRect(a, b, 7, 7); x.fillStyle = '#fff'; x.fillRect(a + 1, b + 1, 5, 5); x.fillStyle = '#111'; x.fillRect(a + 2, b + 2, 3, 3); });
    });

    const W = 120, Hh = 200, H = field(W, Hh, 700, 2.5, 7);
    const cwEl = $<HTMLCanvasElement>('vau-cw');
    if (cwEl) {
      const x = cwEl.getContext('2d')!; const im = x.createImageData(W, Hh);
      for (let y = 0; y < Hh; y++) for (let X = 0; X < W; X++) {
        const i = y * W + X, h = H[i];
        const nx = (H[y * W + Math.min(W - 1, X + 1)] - H[y * W + Math.max(0, X - 1)]) * 7;
        const ny = (H[Math.min(Hh - 1, y + 1) * W + X] - H[Math.max(0, y - 1) * W + X]) * 7;
        const pr = h > .3 ? .25 : h > .22 ? .55 : .92;
        const s = Math.max(0, Math.min(1.4, .8 + nx * .5 + ny * .6 + h * .2));
        const v = pr * s * 255;
        im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = Math.min(255, v); im.data[i * 4 + 3] = 255;
      }
      x.putImageData(im, 0, 0);
    }

    const GX = 24, GY = 40;
    const P: { u: number; v: number; h: number }[] = [];
    for (let j = 0; j < GY; j++) for (let i = 0; i < GX; i++) {
      const x = Math.min(W - 1, Math.round(i / (GX - 1) * (W - 1)));
      const y = Math.min(Hh - 1, Math.round(j / (GY - 1) * (Hh - 1)));
      P.push({ u: i / (GX - 1), v: j / (GY - 1), h: H[y * W + x] });
    }

    const cv = $<HTMLCanvasElement>('vau-cl');
    const panel = $('vau-panel');
    const winEl = $<HTMLCanvasElement>('vau-cw');
    const ctx = cv?.getContext('2d');
    if (!cv || !panel || !winEl || !ctx) return;
    let dpr = 1, PW = 0, PH = 0;
    const fit = () => {
      const r = panel.getBoundingClientRect();
      dpr = Math.min(2, window.devicePixelRatio || 1);
      PW = r.width; PH = r.height;
      cv.width = PW * dpr; cv.height = PH * dpr;
    };
    const ro = new ResizeObserver(fit);
    ro.observe(panel);
    fit();

    const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
    const ease = (t: number) => (t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

    function draw(lift: number, rot: number, hgt: number, glow: boolean) {
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx!.clearRect(0, 0, PW, PH);
      if (lift <= 0) return;
      const pr = panel!.getBoundingClientRect(), wr = winEl!.getBoundingClientRect();
      const wx = wr.left - pr.left, wy = wr.top - pr.top, ww = wr.width, wh = wr.height;
      const cx = PW / 2, cy = Math.min(PH * .4, 205), S = Math.min(PW * .36, 190);
      const pos = P.map(p => {
        const fx = wx + p.u * ww, fy = wy + p.v * wh;
        const a = (p.u - .5) * 1.0, b = (p.v - .5) * 1.66;
        const c = Math.cos(rot), sn = Math.sin(rot), X = a * c - b * sn, Z = a * sn + b * c;
        const tx = cx + X * S, ty = cy + Z * S * .5 - p.h * hgt * S * .6;
        return [fx + (tx - fx) * lift, fy + (ty - fy) * lift, Z, p.h] as const;
      });
      ctx!.lineWidth = .7;
      for (let j = 0; j < GY; j += 2) {
        ctx!.beginPath();
        for (let i = 0; i < GX; i++) { const q = pos[j * GX + i]; i ? ctx!.lineTo(q[0], q[1]) : ctx!.moveTo(q[0], q[1]); }
        ctx!.strokeStyle = `rgba(191,245,212,${.22 * lift})`; ctx!.stroke();
      }
      for (let i = 0; i < GX; i += 2) {
        ctx!.beginPath();
        for (let j = 0; j < GY; j++) { const q = pos[j * GX + i]; j ? ctx!.lineTo(q[0], q[1]) : ctx!.moveTo(q[0], q[1]); }
        ctx!.strokeStyle = `rgba(191,245,212,${.12 * lift})`; ctx!.stroke();
      }
      const ord = pos.map((_, k) => k).sort((a, b) => pos[a][2] - pos[b][2]);
      for (const k of ord) {
        const [x, y, , h] = pos[k], r = 1 + h * 2.2 * hgt, g = Math.round(150 + h * 105);
        ctx!.fillStyle = h > .55 && glow ? `rgba(255,240,170,${lift})` : `rgba(${Math.round(90 + h * 150)},${g + 20 > 255 ? 255 : g + 20},${Math.round(150 + h * 70)},${.5 + .5 * lift})`;
        ctx!.beginPath(); ctx!.arc(x, y, r, 0, 2 * Math.PI); ctx!.fill();
      }
      if (lift > 0 && lift < 1) {
        const gr = ctx!.createLinearGradient(0, wy, 0, cy);
        gr.addColorStop(0, `rgba(191,245,212,${.25 * (1 - lift)})`); gr.addColorStop(1, 'rgba(191,245,212,0)');
        ctx!.fillStyle = gr;
        ctx!.beginPath(); ctx!.moveTo(wx, wy); ctx!.lineTo(wx + ww, wy); ctx!.lineTo(cx + S * .6, cy); ctx!.lineTo(cx - S * .6, cy); ctx!.fill();
      }
    }

    const peaks = P.filter(p => p.h > .55).length;
    let raf = 0, run = 0, startTime = 0;
    const timers: number[] = [];
    const at = (ms: number, f: () => void) => { timers.push(window.setTimeout(f, ms)); };
    function loop(now: number) {
      const t = (now - startTime) / 1000;
      const up = ease(clamp01((t - 1.6) / 1.1)), down = ease(clamp01((t - 5.6) / .9)), lift = up * (1 - down);
      const hg = ease(clamp01((t - 2.3) / 1)), rot = -.9 + t * .45;
      draw(lift, rot, hg * (1 - down), t > 3.9 && t < 5.6);
      if (t > 2.4 && t < 5.6) {
        const mmEl = $('vau-mm'), pkEl = $('vau-pk');
        if (mmEl) mmEl.textContent = (0.21 * ease(clamp01((t - 2.4) / 1.4))).toFixed(2) + ' mm';
        if (pkEl) pkEl.textContent = Math.round(peaks * ease(clamp01((t - 2.4) / 1.4))) + ' peaks mapped';
      }
      if (t < 9.6) raf = requestAnimationFrame(loop); else play();
    }
    function reset() {
      timers.forEach(id => window.clearTimeout(id)); timers.length = 0;
      cancelAnimationFrame(raf);
      ['vau-seal', 'vau-badge', 'vau-vd', 'vau-read'].forEach(k => $(k)?.classList.remove('on'));
      ['vau-k0', 'vau-k1'].forEach(k => $(k)?.classList.remove('hi'));
      const mmEl = $('vau-mm'), pkEl = $('vau-pk');
      if (mmEl) mmEl.textContent = '0.00 mm';
      if (pkEl) pkEl.textContent = '0 peaks mapped';
      draw(0, 0, 0, false);
    }
    function play() {
      run++; reset();
      startTime = performance.now();
      raf = requestAnimationFrame(loop);
      at(200, () => {
        $('vau-k0')?.classList.add('hi');
        const s = $('vau-sh'); if (s) { s.classList.remove('go'); void (s as HTMLElement).offsetWidth; s.classList.add('go'); }
      });
      at(1600, () => { $('vau-k0')?.classList.remove('hi'); $('vau-k1')?.classList.add('hi'); $('vau-read')?.classList.add('on'); });
      at(5700, () => { $('vau-k1')?.classList.remove('hi'); $('vau-read')?.classList.remove('on'); });
      at(6400, () => { ['vau-seal', 'vau-badge', 'vau-vd'].forEach(k => $(k)?.classList.add('on')); });
    }
    function still() { run++; reset(); ['vau-seal', 'vau-badge', 'vau-vd'].forEach(k => $(k)?.classList.add('on')); }
    apiRef.current = { play, still, cancel: () => { run++; timers.forEach(id => window.clearTimeout(id)); cancelAnimationFrame(raf); } };

    const replay = $('vau-replay');
    const onReplay = () => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? still() : play());
    replay?.addEventListener('click', onReplay);
    reset();

    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
      timers.forEach(id => window.clearTimeout(id));
      replay?.removeEventListener('click', onReplay);
    };
  }, []);

  // `on` is true while this product's panel is the one on show: play the animation, or just the end state for reduced motion
  useEffect(() => {
    if (!on) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    reduced ? apiRef.current?.still() : apiRef.current?.play();
  }, [on]);

  return (
    <div className="v-auth" aria-hidden="true" ref={hostRef}>
      <div className="vau-panel" id="vau-panel">
        <div className="vau-hud">
          <span className="vau-chip" id="vau-k0">Any light</span>
          <span className="vau-chip" id="vau-k1">AI depth scan</span>
        </div>
        <div className="vau-read" id="vau-read">
          <small>Raised relief</small>
          <b id="vau-mm">0.00 mm</b>
          <small id="vau-pk">0 peaks mapped</small>
        </div>
        <canvas className="vau-cl" id="vau-cl" />
        <div className="vau-hold">
          <span className="vau-seal" id="vau-seal" />
          <span className="vau-badge" id="vau-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
          </span>
          <div className="vau-lbl" id="vau-lb">
            <span className="vau-sheen" id="vau-sh" />
            <div className="vau-in">
              <div className="vau-win"><canvas className="vau-cw" id="vau-cw" width={120} height={200} /></div>
              <div className="vau-vt">VERIFY</div>
              <div className="vau-rt">
                <span className="vau-wm"><img src="/assets/checko.svg" alt="" /></span>
                <canvas className="vau-qr" width={25} height={25} />
                <span className="vau-sn">A0000001</span>
                <span className="vau-vu">VERIFY USING<br />CHECKO APP ▶</span>
              </div>
            </div>
          </div>
        </div>
        <span className="vau-verdict" id="vau-vd">✓ Genuine · verified in 1.2s</span>
        <button type="button" className="vau-replay" id="vau-replay" aria-label="Replay animation" title="Replay">↻</button>
      </div>
    </div>
  );
}

const ENG_ITEMS: { id: string; icon: ReactNode; bg: string; color: string; title: string; sub: string }[] = [
  { id: 'm1', bg: '#e2f2dd', color: '#2d6b3c', title: 'Warranty registered', sub: '2-year cover active', icon: <svg viewBox="0 0 24 24"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M9 14l2 2 4-4" /></svg> },
  { id: 'm2', bg: '#f8efd6', color: '#8a6a12', title: 'Loyalty points', sub: 'Gold tier unlocked', icon: <svg viewBox="0 0 24 24"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" /></svg> },
  { id: 'm3', bg: '#e1eef0', color: '#2f7d86', title: 'Product demo', sub: '90-sec set-up', icon: <svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m10 9 5 3-5 3z" /></svg> },
  { id: 'm4', bg: '#ece8f3', color: '#5b4b86', title: 'Your offer', sub: 'Picked for you', icon: <svg viewBox="0 0 24 24"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z" /><circle cx="7.5" cy="7.5" r="1.5" /></svg> },
];

/* Engage: a scan opens a chat where the product confirms it's genuine, then registers the
 * warranty, adds loyalty points, plays a demo and saves a personalised offer. */
function VisEngage({ on }: { on: boolean }) {
  const hostRef = useRef<HTMLDivElement>(null);
  // handle to the scene's controls, filled in by the setup effect below: play() runs the animation, still() shows the
  // finished frame (reduced motion), cancel() stops everything.
  const apiRef = useRef<{ play: () => void; still: () => void; cancel: () => void } | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    const $ = <T extends Element = HTMLElement>(id: string) => host.querySelector<T>('#' + id);
    const timers: number[] = [];
    let interval = 0, run = 0;
    const at = (ms: number, f: () => void) => { timers.push(window.setTimeout(f, ms)); };
    function reset() {
      timers.forEach(id => window.clearTimeout(id)); timers.length = 0;
      window.clearInterval(interval);
      ['veg-ty', 'veg-m0', 'veg-m1', 'veg-m2', 'veg-m3', 'veg-m4'].forEach(k => $(k)?.classList.remove('show'));
      const ty = $('veg-ty'); if (ty) (ty as HTMLElement).style.display = '';
      $('veg-vf')?.classList.remove('on');
      const pts = $('veg-pts'); if (pts) pts.textContent = '+0';
      const sv = $('veg-sv'); if (sv) { sv.classList.remove('done'); sv.textContent = 'Save'; }
    }
    function play() {
      run++; reset();
      at(400, () => $('veg-ty')?.classList.add('show'));
      at(1400, () => { const ty = $('veg-ty'); if (ty) (ty as HTMLElement).style.display = 'none'; $('veg-m0')?.classList.add('show'); $('veg-vf')?.classList.add('on'); });
      at(2400, () => $('veg-m1')?.classList.add('show'));
      at(3800, () => {
        $('veg-m2')?.classList.add('show');
        let v = 0;
        interval = window.setInterval(() => {
          v = Math.min(150, v + 5);
          const pts = $('veg-pts'); if (pts) pts.textContent = '+' + v;
          if (v >= 150) window.clearInterval(interval);
        }, 28);
      });
      at(5200, () => $('veg-m3')?.classList.add('show'));
      at(6800, () => $('veg-m4')?.classList.add('show'));
      at(7900, () => { const sv = $('veg-sv'); if (sv) { sv.classList.add('done'); sv.textContent = 'Saved'; } });
      at(10500, () => { ['veg-m0', 'veg-m1', 'veg-m2', 'veg-m3', 'veg-m4'].forEach(k => $(k)?.classList.remove('show')); $('veg-vf')?.classList.remove('on'); });
      at(11300, play);
    }
    function still() {
      run++; reset();
      const ty = $('veg-ty'); if (ty) (ty as HTMLElement).style.display = 'none';
      ['veg-m0', 'veg-m1', 'veg-m2', 'veg-m3', 'veg-m4'].forEach(k => $(k)?.classList.add('show'));
      $('veg-vf')?.classList.add('on');
      const pts = $('veg-pts'); if (pts) pts.textContent = '+150';
      const sv = $('veg-sv'); if (sv) { sv.classList.add('done'); sv.textContent = 'Saved'; }
    }
    apiRef.current = { play, still, cancel: () => { run++; timers.forEach(id => window.clearTimeout(id)); window.clearInterval(interval); } };

    const replay = $('veg-replay');
    const onReplay = () => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? still() : play());
    replay?.addEventListener('click', onReplay);
    reset();

    return () => {
      timers.forEach(id => window.clearTimeout(id));
      window.clearInterval(interval);
      replay?.removeEventListener('click', onReplay);
    };
  }, []);

  // `on` is true while this product's panel is the one on show: play the animation, or just the end state for reduced motion
  useEffect(() => {
    if (!on) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    reduced ? apiRef.current?.still() : apiRef.current?.play();
  }, [on]);

  return (
    <div className="v-engage" aria-hidden="true" ref={hostRef}>
      <div className="veg-panel">
        <div className="veg-phone">
          <span className="veg-isl" />
          <div className="veg-scr">
            <div className="veg-top">
              <span className="veg-av"><i /></span>
              <div><b>AeroBlend Pro</b><small>via Checko</small></div>
              <span className="veg-vf" id="veg-vf">✓ Genuine</span>
            </div>
            <div className="veg-list">
              <div className="veg-typing veg-x" id="veg-ty"><i /><i /><i /></div>
              <div className="veg-msg veg-x" id="veg-m0">Hi! I&rsquo;m genuine. Here&rsquo;s what&rsquo;s yours.</div>
              {ENG_ITEMS.map(item => (
                <div key={item.id} className="veg-it veg-x" id={`veg-${item.id}`}>
                  <span className="veg-ic" style={{ background: item.bg, color: item.color }}>{item.icon}</span>
                  <div><b>{item.title}</b><small>{item.sub}</small></div>
                  {item.id === 'm1' && <span className="veg-chk">✓</span>}
                  {item.id === 'm2' && <span className="veg-pts" id="veg-pts">+0</span>}
                  {item.id === 'm3' && <span className="veg-bar"><i /></span>}
                  {item.id === 'm4' && <span className="veg-sv" id="veg-sv">Save</span>}
                </div>
              ))}
            </div>
          </div>
        </div>
        <button type="button" className="veg-replay" id="veg-replay" aria-label="Replay animation" title="Replay">↻</button>
      </div>
    </div>
  );
}

/* Isometric scene: a tagged product passes scan gates at factory, warehouse, distributor and
 * store while a diverted unit is flagged. Geometry is built procedurally (same technique as a
 * tiny isometric-SVG renderer): a 2:1 projection (P) turns (x, y, z) grid coordinates into screen
 * points, and box()/winX()/winY() stack flat polygons into buildings. */
/* ---- Isometric helpers (Trace scene) ----
 * A point is [x, y, z] in grid units; isoP projects it to screen x/y with a 30-degree isometric projection. */
type IsoPt = [number, number, number?];
const ISO_U = 36, ISO_C = 0.866, ISO_OX = 135, ISO_OY = 200;
const isoP = (x: number, y: number, z = 0): [number, number] => [ISO_OX + (x - y) * ISO_C * ISO_U, ISO_OY + (x + y) * ISO_U / 2 - z * ISO_U];
const isoPts = (a: IsoPt[]) => a.map(p => isoP(p[0], p[1], p[2] ?? 0).map(n => n.toFixed(1)).join(',')).join(' ');
const isoPoly = (a: IsoPt[], f: string, c = '') => `<polygon${c ? ` class="${c}"` : ''} points="${isoPts(a)}" fill="${f}"/>`;
const isoBox = (x: number, y: number, w: number, d: number, h: number, c: string[], z = 0) =>
  isoPoly([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]], c[1]) +
  isoPoly([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]], c[2]) +
  isoPoly([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], c[0]);
const isoWinY = (x: number, yd: number, n: number, z1: number, z2: number, gap = 0.75) =>
  Array.from({ length: n }, (_, i) => isoPoly([[x + i * gap, yd, z1], [x + i * gap + 0.42, yd, z1], [x + i * gap + 0.42, yd, z2], [x + i * gap, yd, z2]], '', 'vtx-win')).join('');
const isoWinX = (xw: number, y: number, n: number, z1: number, z2: number) =>
  Array.from({ length: n }, (_, i) => isoPoly([[xw, y + 0.3 + i * 0.7, z1], [xw, y + 0.7 + i * 0.7, z1], [xw, y + 0.7 + i * 0.7, z2], [xw, y + 0.3 + i * 0.7, z2]], '', 'vtx-win')).join('');
const ISO_G = ['#2f7a62', '#1d5546', '#153f34'], ISO_W = ['#e9efe9', '#c3d1c9', '#a2b5ab'], ISO_S = ['#3a3f3c', '#262b28', '#1c201e'];
/** x-positions of the four scan gates (factory, warehouse, distributor, retail) and their timestamps. */
const ISO_GATES = [1.5, 6.5, 11.5, 16.3];
const ISO_TIMES = ['09:02', '13:40', '18:15', 'Day 3'];

type IsoBuilding = { x: number; y: number; w: number; d: number; h: number; name: string; st: string; gold?: boolean; extra: () => string };
function isoBuildings(): IsoBuilding[] {
  return [
    {
      x: 0, y: -4.2, w: 3.2, d: 2.5, h: 1.4, name: 'Factory', st: 'Packed & labelled',
      extra: () => isoBox(2.3, -3.8, .5, .5, 1.6, ISO_S, 1.4) + isoWinY(.3, -1.7, 4, .4, 1.0) + isoWinX(3.2, -4.2, 3, .4, 1.0) +
        isoBox(.3, -4, .8, 1.8, .35, ISO_W, 1.4) + isoBox(1.3, -4, .8, 1.8, .35, ISO_W, 1.4),
    },
    {
      x: 5, y: -4.4, w: 3.3, d: 2.7, h: 1.9, name: 'Warehouse', st: 'Received · verified',
      extra: () => isoPoly([[5.9, -1.7, 0], [7.4, -1.7, 0], [7.4, -1.7, 1.2], [5.9, -1.7, 1.2]], '#0d241e') + isoWinX(8.3, -4.4, 3, 1.2, 1.6) +
        [.3, .6, .9].map(z => isoPoly([[5.9, -1.7, z], [7.4, -1.7, z], [7.4, -1.7, z + .06], [5.9, -1.7, z + .06]], '#3d6e5f')).join(''),
    },
    {
      x: 10, y: -4, w: 2.7, d: 2.3, h: 1.3, name: 'Distributor', st: 'Received · verified',
      extra: () => isoWinY(10.3, -1.7, 3, .4, .9) + isoBox(12.9, -3.4, 1.5, .9, .8, ISO_W) + isoBox(14.4, -3.4, .55, .9, .55, ISO_G) + isoWinX(12.7, -4, 2, .4, .9),
    },
    {
      x: 15, y: -4.2, w: 2.9, d: 2.5, h: 1.5, name: 'Store shelf', st: 'Verified on shelf', gold: true,
      extra: () => isoWinY(15.3, -1.7, 3, .3, 1.0, .85) +
        [0, 1, 2, 3, 4, 5, 6].map(i => isoPoly([[15 + i * .414, -1.7, 1.25], [15 + (i + 1) * .414, -1.7, 1.25], [15 + (i + 1) * .414, -1.15, .95], [15 + i * .414, -1.15, .95]], i % 2 ? '#f2ead6' : '#d9a62e')).join(''),
    },
  ];
}

function isoSceneSVG(bl: IsoBuilding[]): string {
  let s = `<defs><pattern id="vtx-hz" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><rect width="8" height="8" fill="#3a1220"/><rect width="3" height="8" fill="#5a1a30"/></pattern>
<filter id="vtx-gw" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>`;
  s += isoBox(-2, -5.4, 21, 7.9, .45, ['#164537', '#0f3329', '#0b2820'], -.45);
  s += isoBox(9.6, 2.5, 3.8, 6, .45, ['#164537', '#0f3329', '#0b2820'], -.45);
  for (let x = -1; x < 19; x++) {
    const a = isoP(x, -5.4), b = isoP(x, 2.5);
    s += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#ffffff08"/>`;
  }
  s += isoPoly([[-2, -.75], [19, -.75], [19, .75], [-2, .75]], '#0a1f19');
  { const a = isoP(-2, 0), b = isoP(19, 0); s += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#ffffff30" stroke-width="1.5" stroke-dasharray="8 10"/>`; }
  { const a = isoP(-1, 0); s += `<line id="vtx-trail" x1="${a[0]}" y1="${a[1]}" x2="${a[0]}" y2="${a[1]}" stroke="#5fe0a0" stroke-width="3" stroke-linecap="round" filter="url(#vtx-gw)"/>`; }
  s += isoPoly([[10.95, .75], [12.05, .75], [12.05, 6], [10.95, 6]], '#2a0f18');
  { const a = isoP(11.5, .75), b = isoP(11.5, 6); s += `<line x1="${a[0]}" y1="${a[1]}" x2="${b[0]}" y2="${b[1]}" stroke="#ff7c9c80" stroke-width="1.5" stroke-dasharray="5 7"/>`; }
  {
    const zc = isoP(11.5, 7.15), zTag = isoP(11.5, 7.15, 1.6), zTxt = isoP(11.5, 8.3), zTxt2 = isoP(13, 8.3);
    s += `<g id="vtx-zone" class="vtx-fade">` +
      isoPoly([[10, 6], [13, 6], [13, 8.3], [10, 8.3]], 'url(#vtx-hz)') +
      `<ellipse class="vtx-zring" cx="${zc[0]}" cy="${zc[1]}" rx="70" ry="40"/>` +
      `<g transform="translate(${zTag[0].toFixed(1)} ${zTag[1].toFixed(1)})"><path d="M0 22 C -14 4 -14 -18 0 -20 C 14 -18 14 4 0 22 Z" fill="#ff7c9c"/><text y="-1" text-anchor="middle" style="font:700 15px Inter,sans-serif" fill="#3a0d18">?</text></g>` +
      `<text x="${(zTxt[0] + 12).toFixed(1)}" y="${(zTxt2[1] + 8).toFixed(1)}" style="font:600 12px Inter,sans-serif" fill="#ffb3c4">Unknown location</text></g>`;
  }
  bl.forEach((b, i) => {
    s += `<g class="vtx-bld" id="vtx-b${i}">` + isoBox(b.x, b.y, b.w, b.d, b.h, i === 3 ? ['#2f7a62', '#1d5546', '#153f34'] : ISO_G) + b.extra() +
      (i === 0 ? `<g class="vtx-smoke" transform="translate(${isoP(2.55, -3.55, 3.1).map(n => n.toFixed(1)).join(' ')})"><circle r="5"/><circle r="5"/><circle r="5"/></g>` : '') + `</g>`;
  });
  ISO_GATES.forEach((g, i) => {
    s += `<g class="vtx-gate" id="vtx-g${i}">` + isoBox(g - .08, -.9, .16, .16, 1.4, ISO_W) + isoBox(g - .08, -.9, .16, 1.8, .16, ISO_W, 1.4) +
      isoPoly([[g, -.74, 0], [g, .74, 0], [g, .74, 1.4], [g, -.74, 1.4]], '', 'vtx-beam') + `</g>`;
  });
  const cube = isoBox(-.32, -.32, .64, .64, .64, ['#effff6', '#b9eccf', '#86d3ac']);
  const o = isoP(0, 0);
  s += `<g id="vtx-pkg" class="vtx-fade"><ellipse cx="${o[0]}" cy="${o[1]}" rx="22" ry="11" fill="#5fe0a0" opacity=".25" filter="url(#vtx-gw)"/>${cube}</g>`;
  s += `<g id="vtx-clone" class="vtx-fade">${isoBox(-.3, -.3, .6, .6, .6, ['#ffc2d0', '#ff8aa6', '#e2607f'])}</g>`;
  ISO_GATES.forEach(g => { s += isoBox(g - .08, .74, .16, .16, 1.4, ISO_W); });
  bl.forEach((b, i) => {
    const [x, y] = isoP(b.x + b.w / 2, b.y + b.d / 2, b.h + (i === 0 ? 0.8 : 1.1));
    s += `<g class="vtx-tag" id="vtx-t${i}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><rect x="-66" y="-22" width="132" height="40" rx="10"/><text class="vtx-tn" x="-54" y="-5">${b.name}</text><text class="vtx-ts" x="-54" y="10">Awaiting scan</text></g>`;
  });
  return s;
}
const isoSlotsHTML = (bl: IsoBuilding[]) => bl.map((b, i) =>
  `<div class="vtx-slot${b.gold ? ' vtx-gold' : ''}" id="vtx-p${i}">${b.name}<span class="vtx-stamp"><span><b>VERIFIED</b><span class="vtx-tm"></span></span></span></div>`).join('');

function VisTrace({ on }: { on: boolean }) {
  const hostRef = useRef<HTMLDivElement>(null);
  // handle to the scene's controls, filled in by the setup effect below: play() runs the animation, still() shows the
  // finished frame (reduced motion), cancel() stops everything.
  const apiRef = useRef<{ play: () => void; still: () => void; cancel: () => void } | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    const svgQ = host?.querySelector<SVGSVGElement>('.vtx-svg');
    const slotsQ = host?.querySelector<HTMLDivElement>('.vtx-slots');
    const warnQ = host?.querySelector<HTMLDivElement>('.vtx-warn');
    const pillQ = host?.querySelector<HTMLSpanElement>('.vtx-pill');
    if (!host || !svgQ || !slotsQ || !warnQ || !pillQ) return;
    const svgEl = svgQ, slotsEl = slotsQ, warnEl = warnQ, pillEl = pillQ;

    const bl = isoBuildings();
    svgEl.innerHTML = isoSceneSVG(bl);
    slotsEl.innerHTML = isoSlotsHTML(bl);

    const byId = <T extends Element>(id: string) => host.querySelector<T>(`#${id}`);
    const o = isoP(0, 0);
    const mv = (id: string, x: number, y: number) => {
      const p = isoP(x, y);
      byId(id)?.setAttribute('transform', `translate(${(p[0] - o[0]).toFixed(1)} ${(p[1] - o[1]).toFixed(1)})`);
    };
    const trail = (x: number) => {
      const p = isoP(x, 0), el = byId<SVGLineElement>('vtx-trail');
      el?.setAttribute('x2', String(p[0])); el?.setAttribute('y2', String(p[1]));
    };
    const ease = (t: number) => (t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
    let run = 0;
    const sleep = (ms: number, id: number) => new Promise<void>((ok, no) => setTimeout(() => (id === run ? ok() : no()), ms));
    const tween = (ms: number, fn: (t: number) => void, id: number) => new Promise<void>((ok, no) => {
      const st = performance.now();
      const f = (n: number) => {
        if (id !== run) { no(); return; }
        const t = Math.min(1, (n - st) / ms);
        fn(ease(t));
        t < 1 ? requestAnimationFrame(f) : ok();
      };
      requestAnimationFrame(f);
    });
    const setPill = (c: string, t: string) => { pillEl.className = 'vtx-pill' + (c ? ` ${c}` : ''); pillEl.textContent = t; };
    function hit(i: number) {
      const gold = i === 3;
      byId(`vtx-g${i}`)?.classList.add('on');
      byId(`vtx-b${i}`)?.classList.add('on', ...(gold ? ['vtx-gold'] : []));
      const tag = byId<HTMLElement>(`vtx-t${i}`);
      tag?.classList.add('on', ...(gold ? ['vtx-gold'] : []));
      const ts = tag?.querySelector('.vtx-ts'); if (ts) ts.textContent = bl[i].st;
      const slot = byId<HTMLElement>(`vtx-p${i}`);
      const tm = slot?.querySelector('.vtx-tm'); if (tm) tm.textContent = ISO_TIMES[i];
      slot?.classList.add('on');
    }
    function reset() {
      setPill('', 'In transit'); warnEl.classList.remove('show');
      for (let i = 0; i < 4; i++) {
        byId(`vtx-g${i}`)?.classList.remove('on');
        byId(`vtx-b${i}`)?.classList.remove('on', 'vtx-gold');
        const tag = byId<HTMLElement>(`vtx-t${i}`);
        tag?.classList.remove('on', 'vtx-gold');
        const ts = tag?.querySelector('.vtx-ts'); if (ts) ts.textContent = 'Awaiting scan';
        byId(`vtx-p${i}`)?.classList.remove('on');
      }
      ['vtx-pkg', 'vtx-clone', 'vtx-zone'].forEach(k => byId(k)?.classList.remove('show'));
      mv('vtx-pkg', -1, 0); mv('vtx-clone', 11.5, 0); trail(-1);
    }
    async function play() {
      const id = ++run; reset();
      try {
        await sleep(400, id);
        byId('vtx-pkg')?.classList.add('show');
        let x = -1;
        for (let i = 0; i < 4; i++) {
          const a = x, end = ISO_GATES[i];
          await tween((end - a) * 260, t => { x = a + (end - a) * t; mv('vtx-pkg', x, 0); trail(x); }, id);
          hit(i);
          await sleep(900, id);
          if (i === 2) {
            setPill('alert', 'Anomaly detected');
            byId('vtx-clone')?.classList.add('show');
            await tween(1500, t => mv('vtx-clone', 11.5, t * 7.1), id);
            byId('vtx-zone')?.classList.add('show');
            byId('vtx-clone')?.classList.remove('show');
            warnEl.classList.add('show');
            await sleep(1100, id);
          }
        }
        setPill('done', 'Delivered · 1 diversion flagged');
        await sleep(4500, id);
        play();
      } catch { /* a newer run superseded this one */ }
    }
    function still() {
      run++; reset();
      for (let i = 0; i < 4; i++) hit(i);
      mv('vtx-pkg', 16.3, 0); trail(16.3);
      ['vtx-pkg', 'vtx-zone'].forEach(k => byId(k)?.classList.add('show'));
      warnEl.classList.add('show');
      setPill('done', 'Delivered · 1 diversion flagged');
    }
    reset();
    apiRef.current = { play, still, cancel: () => { run++; } };

    const replay = host.querySelector<HTMLButtonElement>('.vtx-replay');
    const onReplay = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? still() : play());
    replay?.addEventListener('click', onReplay);
    return () => { apiRef.current?.cancel(); replay?.removeEventListener('click', onReplay); };
  }, []);

  // `on` is true while this product's panel is the one on show: play the animation, or just the end state for reduced motion
  useEffect(() => {
    if (!on) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    reduced ? apiRef.current?.still() : apiRef.current?.play();
  }, [on]);

  return (
    <div className="v-trace" aria-hidden="true" ref={hostRef}>
      <div className="vtx-stage">
        <svg className="vtx-svg" viewBox="0 0 1000 620" />
        <div className="vtx-hud"><span className="vtx-live"><i />Live trace</span><span className="vtx-pill">In transit</span></div>
        <div className="vtx-pass">
          <h4>Digital product passport</h4>
          <div className="vtx-id">Unit CHK-24A7-0091 · Batch of 1,200</div>
          <div className="vtx-slots" />
          <div className="vtx-warn"><span>⚠</span><span>12 units scanned outside territory</span></div>
        </div>
        <button type="button" className="vtx-replay" aria-label="Replay animation" title="Replay">↻</button>
      </div>
    </div>
  );
}

/* Insights map: a tilted dot-matrix India built from real scan points (DataMeet, CC BY 4.0).
 * Dot size/colour read density; hubs beam light upward; West warms, East turns red and pings
 * ripple out as "suspect" scans. A 2D affine projection (insPr) tilts the flat x/y plane. */
const INS_W = 650, INS_H = 560;
const INS_M = [1.0, 0.14, -0.18, 0.68, 75, 15] as const;
const insPr = (x: number, y: number): [number, number] => [INS_M[0] * x + INS_M[2] * y + INS_M[4], INS_M[1] * x + INS_M[3] * y + INS_M[5]];
const INS_WEST = new Set(['mh', 'gj', 'ga', 'dn']);
const INS_EAST = new Set(['wb', 'or', 'jh']);
const INS_STOPS: [number, [number, number, number, number]][] = [
  [0, [255, 255, 255, .24]], [.18, [255, 255, 255, .4]], [.32, [196, 223, 192, .9]],
  [.5, [127, 180, 106, 1]], [.7, [212, 160, 114, 1]], [.92, [224, 178, 58, 1]],
];
function insCol(v: number, bad: boolean, a: number) {
  if (bad) return `rgba(240,98,128,${a})`;
  let i = 0;
  while (i < INS_STOPS.length - 2 && v > INS_STOPS[i + 1][0]) i++;
  const [v0, c0] = INS_STOPS[i], [v1, c1] = INS_STOPS[i + 1];
  const t = Math.max(0, Math.min(1, (v - v0) / (v1 - v0)));
  const c = c0.map((q, j) => q + (c1[j] - q) * t);
  return `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${(c[3] * a).toFixed(3)})`;
}
const INS_HUBS = Object.entries(INSIGHTS_DATA.hubs).map(([n, [x, y, w]]) => {
  const [px, py] = insPr(x, y);
  return { n, x: px, y: py, w, mx: x, my: y };
});
const INS_ORIGIN = insPr(330, 330);
const INS_DOTS = INSIGHTS_DATA.dots.map(([x, y, s, v]) => {
  const [px, py] = insPr(x, y);
  const code = INSIGHTS_DATA.codes[s];
  let nd = 1e9;
  for (const h of INS_HUBS) nd = Math.min(nd, Math.hypot(x - h.mx, y - h.my));
  return { x: px, y: py, v, w: INS_WEST.has(code), e: INS_EAST.has(code), r0: Math.hypot(px - INS_ORIGIN[0], (py - INS_ORIGIN[1]) * 1.6), nd };
});
const INS_PE = insPr(INSIGHTS_DATA.hubs.Kolkata[0] - 40, INSIGHTS_DATA.hubs.Kolkata[1] + 30);

function VisInsights({ on }: { on: boolean }) {
  const hostRef = useRef<HTMLDivElement>(null);
  // handle to the scene's controls, filled in by the setup effect below: play() runs the animation, still() shows the
  // finished frame (reduced motion), cancel() stops everything.
  const apiRef = useRef<{ play: () => void; still: () => void; cancel: () => void } | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    const canvasQ = host?.querySelector<HTMLCanvasElement>('.vix-canvas');
    const mapQ = host?.querySelector<HTMLDivElement>('.vix-map');
    const pillQ = host?.querySelector<HTMLSpanElement>('.vix-pill');
    const tagWQ = host?.querySelector<HTMLDivElement>('.vix-tag-w');
    const tagEQ = host?.querySelector<HTMLDivElement>('.vix-tag-e');
    const numQ = host?.querySelector<HTMLElement>('.vix-num');
    const sparkQ = host?.querySelector<SVGSVGElement>('.vix-spark');
    const c2Q = host?.querySelector<HTMLDivElement>('.vix-card-demand');
    const c3Q = host?.querySelector<HTMLDivElement>('.vix-card-suspect');
    const b1Q = host?.querySelector<HTMLElement>('.vix-bar-1');
    const b2Q = host?.querySelector<HTMLElement>('.vix-bar-2');
    const ctxQ = canvasQ?.getContext('2d');
    const ahmedabad = INS_HUBS.find(h => h.n === 'Ahmedabad');
    if (!host || !canvasQ || !mapQ || !pillQ || !tagWQ || !tagEQ || !numQ || !sparkQ || !c2Q || !c3Q || !b1Q || !b2Q || !ctxQ || !ahmedabad) return;
    const canvas = canvasQ, mapEl = mapQ, pillEl = pillQ, tagW = tagWQ, tagE = tagEQ, numEl = numQ, sparkEl = sparkQ, c2 = c2Q, c3 = c3Q, b1 = b1Q, b2 = b2Q, ctx = ctxQ;

    let scale = 1;
    const fit = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = r.width * dpr;
      canvas.height = (r.width * INS_H / INS_W) * dpr;
      scale = canvas.width / INS_W;
    };
    const ro = new ResizeObserver(fit);
    ro.observe(canvas);
    fit();

    const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
    const ease = (t: number) => (t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
    const back = (t: number) => (t >= 1 ? 1 : 1 + 2.4 * (t - 1) ** 3 + 1.4 * (t - 1) ** 2);
    let pings: { x: number; y: number; t: number; bad: boolean }[] = [];

    function draw(t: number, now: number) {
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.clearRect(0, 0, INS_W, INS_H);
      const R = ease(clamp01((t - .2) / 2.4)) * 620, wb = ease(clamp01((t - 3.6) / 1)), ep = ease(clamp01((t - 5.6) / .8)), tm = now / 1000;
      for (const d of INS_DOTS) {
        const a = clamp01((R - d.r0) / 50);
        if (a <= 0) continue;
        const breathe = .08 * Math.sin(d.nd / 14 - tm * 2.4) * Math.max(0, 1 - d.nd / 90);
        const v = d.v + breathe + (d.w ? .32 * wb * (.4 + d.v) : 0) + (d.e ? .25 * ep : 0);
        const bad = d.e && ep > .02;
        const rad = (1.35 + Math.min(v, 1) * 3.1) * back(a);
        ctx.fillStyle = insCol(v, bad, a * (bad ? .35 + .65 * ep : 1));
        ctx.beginPath(); ctx.ellipse(d.x, d.y, rad, rad * .62, 0, 0, 2 * Math.PI); ctx.fill();
      }
      for (const h of INS_HUBS) {
        const b = ease(clamp01((R - Math.hypot(h.x - INS_ORIGIN[0], (h.y - INS_ORIGIN[1]) * 1.6)) / 120));
        if (b <= 0) continue;
        const isE = h.n === 'Kolkata' || h.n === 'Bhubaneswar' || h.n === 'Ranchi';
        const isW = h.n === 'Mumbai' || h.n === 'Ahmedabad' || h.n === 'Pune';
        const hh = h.w * b * (70 + (isW ? 45 * wb : 0) + (isE ? 30 * ep : 0));
        const bad = isE && ep > .02;
        const lg = ctx.createLinearGradient(h.x, h.y, h.x, h.y - hh);
        lg.addColorStop(0, bad ? 'rgba(240,98,128,.0)' : 'rgba(255,255,255,0)');
        lg.addColorStop(1, bad ? 'rgba(255,150,175,.95)' : 'rgba(255,250,235,.95)');
        ctx.strokeStyle = lg; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(h.x, h.y); ctx.lineTo(h.x, h.y - hh); ctx.stroke();
        ctx.fillStyle = bad ? '#ffb3c4' : '#fffbe8';
        ctx.shadowColor = bad ? '#ff6f8f' : '#ffe9a8'; ctx.shadowBlur = 10;
        ctx.beginPath(); ctx.arc(h.x, h.y - hh, 2.4, 0, 2 * Math.PI); ctx.fill(); ctx.shadowBlur = 0;
        ctx.strokeStyle = bad ? 'rgba(255,143,168,.5)' : 'rgba(255,255,255,.35)'; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.ellipse(h.x, h.y, 7, 4.3, 0, 0, 2 * Math.PI); ctx.stroke();
      }
      if (ep > 0) {
        const k = (tm * .6) % 1;
        ctx.strokeStyle = `rgba(255,143,168,${(1 - k) * .7 * ep})`; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.ellipse(INS_PE[0], INS_PE[1], 40 + 70 * k, (40 + 70 * k) * .55, 0, 0, 2 * Math.PI); ctx.stroke();
        ctx.setLineDash([3, 5]);
        ctx.strokeStyle = `rgba(255,143,168,${.6 * ep})`;
        ctx.beginPath(); ctx.ellipse(INS_PE[0], INS_PE[1], 62, 34, 0, 0, 2 * Math.PI); ctx.stroke();
        ctx.setLineDash([]);
      }
      pings = pings.filter(p => now - p.t < 1000);
      for (const p of pings) {
        const k = (now - p.t) / 1000;
        ctx.strokeStyle = p.bad ? `rgba(255,143,168,${1 - k})` : `rgba(255,255,255,${.9 * (1 - k)})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.ellipse(p.x, p.y, 3 + 14 * k, (3 + 14 * k) * .6, 0, 0, 2 * Math.PI); ctx.stroke();
      }
    }
    function ping(bad: boolean) {
      const pool = bad ? INS_DOTS.filter(d => d.e && d.v > .25) : INS_DOTS;
      for (let i = 0; i < 8; i++) {
        const d = pool[Math.floor(Math.random() * pool.length)];
        if (!d) continue;
        if (bad || Math.random() < d.v + .1) { pings.push({ x: d.x, y: d.y, t: performance.now(), bad }); return; }
      }
    }
    const placeTag = (el: HTMLElement, x: number, y: number) => {
      el.style.left = (x / INS_W * 100) + '%';
      el.style.top = `calc(${(y / INS_H * 100)}% + ${canvas.offsetTop}px)`;
    };
    const place = () => { placeTag(tagW, ahmedabad.x - 40, ahmedabad.y - 80); placeTag(tagE, INS_PE[0] + 20, INS_PE[1] - 70); };
    const roMap = new ResizeObserver(place);
    roMap.observe(mapEl);

    const ev: [number, () => void][] = [
      [.4, () => sparkEl.classList.add('on')],
      [3.6, () => {
        c2.classList.remove('wait'); tagW.classList.add('show');
        setTimeout(() => { b1.style.width = '62%'; b2.style.width = '80%'; }, 250);
      }],
      [5.6, () => {
        c3.classList.remove('wait'); tagE.classList.add('show');
        pillEl.className = 'vix-pill alert'; pillEl.textContent = '1 hotspot flagged';
      }],
    ];
    function reset() {
      pings = [];
      sparkEl.classList.remove('on');
      c2.classList.add('wait'); c3.classList.add('wait');
      tagW.classList.remove('show'); tagE.classList.remove('show');
      b1.style.width = '0'; b2.style.width = '0';
      pillEl.className = 'vix-pill'; pillEl.textContent = 'Listening · last 7 days';
    }
    let run = 0, fired = 0, startTime = 0, lastPing = 0, raf = 0;
    function loop(now: number) {
      const t = (now - startTime) / 1000;
      while (fired < ev.length && t >= ev[fired][0]) ev[fired++][1]();
      numEl.textContent = Math.round(48210 * ease(clamp01((t - .3) / 2.8))).toLocaleString('en-IN');
      if (t > 1.5 && now - lastPing > 110) { lastPing = now; ping(t > 5.8 && Math.random() < .4); }
      draw(t, now);
      if (t > 13) { play(); return; }
      raf = requestAnimationFrame(loop);
    }
    function play() {
      run++; cancelAnimationFrame(raf); reset();
      startTime = performance.now(); fired = 0; lastPing = 0;
      raf = requestAnimationFrame(loop);
    }
    function still() {
      run++; cancelAnimationFrame(raf); reset();
      ev.forEach(e => e[1]());
      numEl.textContent = '48,210';
      draw(9, 0);
    }
    place();
    reset();
    apiRef.current = { play, still, cancel: () => { run++; cancelAnimationFrame(raf); } };

    const replay = host.querySelector<HTMLButtonElement>('.vix-replay');
    const onReplay = () => (matchMedia('(prefers-reduced-motion: reduce)').matches ? still() : play());
    replay?.addEventListener('click', onReplay);
    return () => {
      ro.disconnect(); roMap.disconnect();
      cancelAnimationFrame(raf);
      replay?.removeEventListener('click', onReplay);
    };
  }, []);

  // `on` is true while this product's panel is the one on show: play the animation, or just the end state for reduced motion
  useEffect(() => {
    if (!on) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    reduced ? apiRef.current?.still() : apiRef.current?.play();
  }, [on]);

  return (
    <div className="v-ins" aria-hidden="true" ref={hostRef}>
      <div className="vix-map">
        <div className="vix-hud">
          <span className="vix-pill">Listening · last 7 days</span>
          <span className="vix-legend">Low<span className="vix-legend-bar" />High</span>
        </div>
        <canvas className="vix-canvas" />
        <div className="vix-tag vix-tag-w"><b>West zone</b><span>↑ 18% genuine demand</span></div>
        <div className="vix-tag vix-tag-e vix-tag-bad"><b>East region</b><span>Suspect scan cluster</span></div>
      </div>
      <div className="vix-side">
        <div className="vix-card vix-card-scans">
          <div className="vix-card-top"><b>Genuine scans</b><span className="vix-live"><i />Live</span></div>
          <strong className="vix-num">0</strong>
          <span className="vix-sub">scans this week</span>
          <svg className="vix-spark" viewBox="0 0 200 46" preserveAspectRatio="none">
            <defs><linearGradient id="vix-sg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7fb46a" stopOpacity=".35" /><stop offset="1" stopColor="#7fb46a" stopOpacity="0" /></linearGradient></defs>
            <path className="vix-spark-a" d="M0 34 C 20 30 30 36 50 30 S 80 22 100 26 S 130 18 150 16 S 180 6 200 4V46H0Z" fill="url(#vix-sg)" />
            <path className="vix-spark-l" d="M0 34 C 20 30 30 36 50 30 S 80 22 100 26 S 130 18 150 16 S 180 6 200 4" fill="none" stroke="#5fae5a" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </div>
        <div className="vix-card vix-card-demand wait">
          <div className="vix-card-top"><b>Genuine demand · West zone</b></div>
          <div className="vix-mid">+18%</div>
          <div className="vix-cmp">
            <div><span>Last week</span><i className="vix-bar vix-bar-1" /></div>
            <div><span>This week</span><i className="vix-bar vix-bar-b vix-bar-2" /></div>
          </div>
        </div>
        <div className="vix-card vix-card-suspect wait">
          <span className="vix-sus"><Flag />Suspect</span>
          <p><b>East region flagged.</b> Repeat scans of one code across distant cities.</p>
        </div>
      </div>
      <button type="button" className="vix-replay" aria-label="Replay animation" title="Replay">↻</button>
      <span className="vix-credit">Map data: <a href="https://github.com/datameet/maps" target="_blank" rel="noopener noreferrer">DataMeet</a>, CC BY 4.0</span>
    </div>
  );
}

/** Four features per product, each with a small icon (stroke paths on a 24 grid). */
const FEAT: Record<Kind, [string, string][]> = {
  auth: [
    ['<path d="M12 3l8 4v5c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V7z"/><path d="M9 12l2 2 4-4"/>', 'A raised 3D pattern that no printer can copy'],
    ['<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>', 'Verified in seconds'],
    ['<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>', 'Anywhere, Anytime and by Anyone'],
    ['<path d="M4 12h4l2-5 4 10 2-5h4"/>', 'AI reads depth, not a photo'],
  ],
  engage: [
    ['<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 14l2 2 3-4"/>', 'Warranty registration'],
    ['<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>', 'Loyalty programmes'],
    ['<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9l5 3-5 3z"/>', 'Product demos'],
    ['<path d="M3 12V4h8l10 10-7 7z"/><circle cx="7.5" cy="7.5" r="1.5"/>', 'Personalised offers'],
  ],
  trace: [
    ['<path d="M3 21V9l6-4v4l6-4v4l6-4v16z"/>', 'From factory to shelf'],
    ['<path d="M4 7h11l5 5-5 5H4z"/>', 'Every supply chain node'],
    ['<path d="M12 3L2 20h20z"/><path d="M12 9v5M12 17h.01"/>', 'Diversion alerts'],
    ['<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>', 'Tampering flagged'],
  ],
  insights: [
    ['<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', 'Genuine demand by region'],
    ['<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6M17 11a3 3 0 1 0 0-6M21.5 20c0-2.6-1.6-4.5-4-5.2"/>', 'Consumer behaviour'],
    ['<circle cx="11" cy="11" r="7"/><path d="M16 16l5 5"/>', 'Suspicious activity spotted'],
    ['<path d="M3 12h4l3 7 4-14 3 7h4"/>', 'Live, across every market'],
  ],
};
const Ico = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: d }} />
);

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

/*
 * Laid out after stric.com.br's product block: a header (headline left, lead right) in a rounded frame,
 * then a ruled row of the four products as tabs, then one product at a time: its visual on its own colour
 * pane on the left, its tag, question, description and four features on the right.
 * Wider screens: the block pins and scrolling moves through the four products; the active tab rises and
 * a line fills under it as you go. Small screens: the four products simply stack.
 */
/** The ticket's punch sits where the picture meets the words; that point moves, so it is measured. */
function useTicketCut(host: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    const set = () => {
      for (const panel of el.querySelectorAll<HTMLElement>('.sx2-panel')) {
        const pane = panel.querySelector<HTMLElement>('.sx2-pane');
        if (pane) panel.style.setProperty('--cut', `${pane.offsetHeight}px`);
      }
    };
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    el.querySelectorAll('.sx2-pane').forEach(p => ro.observe(p));
    return () => ro.disconnect();
  }, [host]);
}

/** The Solutions section: tabs, one product panel at a time, pinned on wide screens. */
export default function Solutions() {
  const frame = useRef<HTMLDivElement>(null);
  const stageHost = useRef<HTMLDivElement>(null);
  const bars = useRef<(HTMLElement | null)[]>([]);
  const [cur, setCur] = useState(0);            // active product index
  const [pinned, setPinned] = useState(false);  // true while the scroll-pinned layout is active (wide screens)
  const [seen, setSeen] = useState(false);      // the section has reached the viewport
  const [shown, setShown] = useState<number[]>([]);   // stacked: each product starts its animation when it scrolls into view
  const trigR = useRef<ScrollTrigger | null>(null); // the pin's ScrollTrigger (null when stacked)
  const curR = useRef(0);                           // mirror of `cur` readable inside the scroll callback
  const N = CARDS.length;
  useTicketCut(stageHost);

  // the tab row's height decides how much is left for the panel; it moves with width, so it is measured
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const tabs = el.querySelector<HTMLElement>('.sx2-tabs');
    if (!tabs) return;
    const set = () => el.style.setProperty('--tabs-h', `${Math.round(tabs.getBoundingClientRect().height)}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(tabs);
    return () => ro.disconnect();
  }, []);

  // visibility + pinning: mark the section as seen, start each stacked panel when it scrolls in, and (wide screens only)
  // pin the block so scrolling steps through the products and fills each tab's progress bar
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setSeen(true); }, { threshold: 0.2 });
    io.observe(el.querySelector('.sx2-tabs') ?? el);
    const panels = [...el.querySelectorAll<HTMLElement>('.sx2-panel')];
    const pio = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { const k = panels.indexOf(e.target as HTMLElement); setShown(v => (v.includes(k) ? v : [...v, k])); } });
    }, { threshold: 0.3 });
    panels.forEach(p => pio.observe(p));
    const mm = gsap.matchMedia();
    mm.add('(min-width: 980px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)', () => {
      setPinned(true);
      const trig = ScrollTrigger.create({
        trigger: el, start: 'top 76px', end: `+=${N * 38}%`, pin: true, invalidateOnRefresh: true,
        refreshPriority: 1,   // after the hero's and Problem's pins (page order)
        onUpdate: self => {
          const t = clamp(self.progress, 0, 0.9999) * N, k = Math.floor(t);
          if (k !== curR.current) { curR.current = k; setCur(k); }
          bars.current.forEach((b, i) => { if (b) b.style.transform = `scaleX(${clamp(t - i, 0, 1).toFixed(3)})`; });
        },
      });
      trigR.current = trig;
      return () => { trigR.current = null; setPinned(false); bars.current.forEach(b => { if (b) b.style.transform = ''; }); };
    });
    return () => { io.disconnect(); pio.disconnect(); mm.revert(); };
  }, [N]);

  /** Tab click: in the pinned layout scroll to that product's slice of the pin; otherwise switch directly. */
  const go = (i: number) => {
    const t = trigR.current;
    if (!t) { setCur(i); return; }
    scrollToTarget(t.start + (t.end - t.start) * ((i + 0.02) / N));
  };

  return (
    <section className="solutions sx2" id="solutions" aria-labelledby="solutions-title">
      <div className="sx2-head">
        <div className="sx2-head-l">
          <h2 id="solutions-title">Everything your brand needs. <span className="hl">All in one place.</span></h2>
        </div>
        <p className="sx2-lead">From proving product authenticity to protecting supply chain integrity, connecting with customers and uncovering market intelligence, Checko turns every product interaction into intelligence and action.</p>
      </div>

      {/* GSAP wraps the pinned frame in a spacer; this div is React's, so React never loses track of the frame */}
      <div className="pin-host">
      <div ref={frame} className={`sx2-frame${pinned ? ' pinned' : ''}`}>
        <div className="sx2-tabs" role="tablist" aria-label="Checko solutions">
          {CARDS.map((c, i) => (
            <button key={c.kind} type="button" role="tab" aria-selected={i === cur} className={`sx2-tab t-${c.kind}${i === cur ? ' on' : ''}`} onClick={() => go(i)}>
              <span className="sx2-num">{c.n}</span>
              <b>{c.name}</b>
              <span className="sx2-q">{c.q}</span>
              <i className="sx2-bar"><em ref={el => { bars.current[i] = el; }} /></i>
            </button>
          ))}
        </div>

        <div className="sx2-stage" ref={stageHost}>
          {CARDS.map((c, i) => {
            const on = pinned ? i === cur : true;
            const live = pinned ? seen && i === cur : shown.includes(i);
            return (
              <article key={c.kind} className={`sx2-panel p-${c.kind}${on ? ' on' : ''}`} role="tabpanel" aria-label={c.name} aria-hidden={pinned && !on}>
                <div className={`sx2-pane k-${c.kind}${live ? ' on' : ''}`}>
                  {c.kind === 'auth' && <VisAuth on={live} />}
                  {c.kind === 'engage' && <VisEngage on={live} />}
                  {c.kind === 'trace' && <VisTrace on={live} />}
                  {c.kind === 'insights' && <VisInsights on={live} />}
                </div>
                <div className="sx2-copy">
                  <h3>{c.q}</h3>
                  <p className="sx2-body">{c.body}</p>
                  <ul className="sx2-feat">
                    {FEAT[c.kind].map(([d, t]) => <li key={t}><Ico d={d} />{t}</li>)}
                  </ul>
                  <a className="sx2-cta" href={c.href}>{c.cta}<span aria-hidden="true">→</span></a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      </div>
    </section>
  );
}
