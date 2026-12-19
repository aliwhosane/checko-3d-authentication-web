/**
 * Features page, animated scenes (SVG, viewBox 480x380).
 * Exports one <Scene k step /> where `k` is the chapter (0 label, 1 app, 2 platform, 3 security) and `step` the highlighted
 * point. Scenes reuse the real label artwork and pattern layers from /public. Animation classes (a-*) live in features.css.
 */
import type { CSSProperties, ReactNode } from 'react';

/* One scene per chapter. Each point on the right has its own state here, so the picture does what the sentence says. */
/* palette */
const G = '#0d4d35', L = '#4caf50', INK = '#0b1f1a', M = '#7a1f35', GOLD = '#c9962b', LINE = '#cfe0d6', SOFT = '#eef5f0', MUTE = '#9db8ac';
/** Inline style carrying an animation delay (CSS variable --dl) plus any extra custom properties. */
const d = (dl = 0, o: Record<string, string | number> = {}) => ({ '--dl': `${dl}s`, ...o }) as CSSProperties;
const HAND = 'M9 11V5a1.5 1.5 0 0 1 3 0v5 M12 10V4.5a1.5 1.5 0 0 1 3 0V10 M15 10V6.5a1.5 1.5 0 0 1 3 0V14c0 4-2 7-6 7-3 0-4.5-1.5-6-4l-2-3.5a1.5 1.5 0 0 1 2.5-1.5L9 14';

function Tick({ x, y, r = 16, c = L, dl = 0 }: { x: number; y: number; r?: number; c?: string; dl?: number }) {
  return <g transform={`translate(${x} ${y})`}><g className="a-pop" style={d(dl)}><circle r={r} fill={c} /><path d={`M${-r * .42} ${r * .02}l${r * .3} ${r * .32} ${r * .58}-${r * .66}`} fill="none" stroke="#fff" strokeWidth={r * .26} strokeLinecap="round" strokeLinejoin="round" /></g></g>;
}
function Cross({ x, y, r = 16, dl = 0 }: { x: number; y: number; r?: number; dl?: number }) {
  return <g transform={`translate(${x} ${y})`}><g className="a-pop" style={d(dl)}><circle r={r} fill={M} /><path d={`M${-r * .4} ${-r * .4}l${r * .8} ${r * .8}M${r * .4} ${-r * .4}l${-r * .8} ${r * .8}`} stroke="#fff" strokeWidth={r * .26} strokeLinecap="round" /></g></g>;
}
/* real artwork: full label, and the 3D pattern layer */
const LBL = '/checko-hero/checko-label.webp', PAT = '/checko/img/l5.png';
/** Draws a cropped window (`vb`) of a raster image inside its own nested SVG. */
function Crop({ href, w0, h0, vb, x, y, w, h, cls }: { href: string; w0: number; h0: number; vb: string; x: number; y: number; w: number; h: number; cls?: string }) {
  return <svg x={x} y={y} width={w} height={h} viewBox={vb} preserveAspectRatio="xMidYMid meet" className={cls} overflow="hidden"><image href={href} width={w0} height={h0} /></svg>;
}
/* the real 3D pattern, cropped from the real label art */
function Pattern({ x, y, w, h, flat = false }: { x: number; y: number; w: number; h: number; seed?: number; n?: number; flat?: boolean }) {
  return (<g><rect x={x} y={y} width={w} height={h} rx={10} fill="#fff" /><Crop href={PAT} w0={650} h0={582} vb="98 88 180 410" x={x + 4} y={y + 4} w={w - 8} h={h - 8} cls={flat ? 'flat-img' : ''} /></g>);
}
/* the real QR + serial block of the label */
function Qr({ x, y, c = 10 }: { x: number; y: number; c?: number; seed?: number }) {
  const s = 5 * c + 8; return <Crop href={LBL} w0={1300} h0={1164} vb="760 330 450 560" x={x} y={y} w={s} h={s * 1.24} />;
}
/* the whole real label */
function LabelCard({ x, y, w = 220, h = 140, flat = false }: { x: number; y: number; w?: number; h?: number; seed?: number; flat?: boolean }) {
  return <Crop href={LBL} w0={1300} h0={1164} vb="0 0 1300 1164" x={x} y={y} w={w} h={h} cls={flat ? 'flat-img' : 'lbl-sh'} />;
}
/** Phone frame that hosts a scene's screen content. */
function Phone({ children, x = 165, dl = 0 }: { children?: ReactNode; x?: number; dl?: number }) {
  return (
    <g className="a-up" style={d(dl)}>
      <rect x={x} y={20} width={150} height={340} rx={32} fill="#fff" stroke={INK} strokeWidth={5} />
      <rect x={x + 57} y={32} width={36} height={10} rx={5} fill={INK} />
      <clipPath id={`pc${x}`}><rect x={x + 12} y={56} width={126} height={290} rx={20} /></clipPath>
      <g clipPath={`url(#pc${x})`}>{children}</g>
    </g>
  );
}
function Ground({ y = 360, w = 300 }: { y?: number; w?: number }) { return <ellipse className="a-float-s" cx={240} cy={y} rx={w / 2} ry={11} fill="rgba(0,0,0,.3)" />; }

/* ───────── 01 THE LABEL ───────── */
function L0() { // the real 3D pattern, lifting off the label
  return (<g>
    <ellipse className="a-float-s" cx={240} cy={338} rx={120} ry={14} fill="rgba(0,0,0,.35)" />
    <g className="a-up"><rect x={96} y={70} width={288} height={262} rx={26} fill="#fff" /></g>
    {Array.from({ length: 16 }, (_, i) => <g key={i} className="a-lift" style={d(0, { '--i': i })}><Crop href={PAT} w0={650} h0={582} vb="98 88 180 410" x={150} y={84} w={180} h={236} cls={i === 15 ? 'pat-top' : 'pat-layer'} /></g>)}
    <rect className="a-sweep3" x={96} y={70} width={288} height={14} rx={7} fill={L} opacity={.55} />
    <g className="a-pop" style={d(.8)}><rect x={338} y={46} width={118} height={32} rx={16} fill={L} /><text x={397} y={67} textAnchor="middle" fontSize={13} fontWeight={700} fill="#fff" style={{ fontFamily: 'inherit' }}>Raised relief</text></g>
  </g>);
}
function L1() { // serial linked to the exact pattern
  return (<g>
    <Ground />
    <g className="a-up"><Pattern x={50} y={120} w={130} h={170} seed={4} /></g>
    <rect x={50} y={120} width={130} height={170} rx={10} fill="none" stroke={L} strokeWidth={3} className="a-pop" style={d(.3)} />
    <g className="a-up" style={d(.2)}><rect x={300} y={120} width={130} height={170} rx={16} fill="#fff" stroke={LINE} strokeWidth={2} /><Qr x={331} y={140} c={11} seed={9} /><rect x={322} y={238} width={86} height={26} rx={8} fill={SOFT} /><text x={365} y={256} textAnchor="middle" fontSize={11} fontWeight={700} fill={INK} style={{ fontFamily: 'inherit' }}>A0000001</text></g>
    <path d="M182 205 C230 205 250 205 298 205" fill="none" stroke={L} strokeWidth={4} strokeLinecap="round" strokeDasharray="1" pathLength={1} className="a-draw" style={d(.7)} />
    <circle r={7} fill={G}><animateMotion dur="1.6s" begin="1.4s" repeatCount="indefinite" path="M182 205 C230 205 250 205 298 205" /></circle>
    <Tick x={240} y={205} r={18} dl={1.4} />
  </g>);
}
function L2() { // labels, tags, tapes and seals: the real formats
  const items = [{ n: 'Checko Taffeta', t: 'For apparel', src: '/assets/industries/apparel.webp' }, { n: 'Checko WAT', t: 'Water Activated Tape', src: '/assets/industries/fmcg.webp' }, { n: 'Checko IML', t: 'In-Mould Labels', src: '/assets/industries/lub.webp' }];
  return (<g>
    {items.map((it, i) => { const x = 22 + i * 150; return (<g key={it.n} className="a-up" style={d(.1 + i * .25)}>
      <clipPath id={`l2c${i}`}><rect x={x} y={50} width={136} height={226} rx={20} /></clipPath>
      <rect x={x} y={50} width={136} height={226} rx={20} fill="#fff" />
      <g clipPath={`url(#l2c${i})`}><image href={it.src} x={x} y={50} width={136} height={170} preserveAspectRatio="xMidYMid slice" className="a-kb" style={d(i * .3)} /></g>
      <rect x={x} y={216} width={136} height={60} rx={0} fill="#fff" /><rect x={x} y={256} width={136} height={20} rx={0} fill="#fff" />
      <text x={x + 14} y={240} fontSize={14} fontWeight={700} fill={INK} style={{ fontFamily: 'inherit' }}>{it.n}</text><text x={x + 14} y={260} fontSize={11} fill="#5a6b64" style={{ fontFamily: 'inherit' }}>{it.t}</text>
      <g className="a-pop" style={d(.7 + i * .25)}><LabelCard x={x + 62} y={60} w={66} h={60} /></g>
    </g>); })}
  </g>);
}
function L3() { // substrates + heat + tear
  const sheets = [{ c: '#f3ead7', dl: 0 }, { c: '#dcedf4', dl: 1.2 }, { c: '#ffffff', dl: 2.4 }];
  return (<g>
    <Ground />
    {sheets.map((s, i) => <g key={i} className="a-cyc" style={d(s.dl)}><rect x={120} y={150} width={240} height={150} rx={18} fill={s.c} stroke={LINE} strokeWidth={2} /><Pattern x={136} y={166} w={80} h={118} seed={3 + i} n={30} /><Qr x={238} y={176} c={11} seed={7} /></g>)}
    {[0, 1, 2].map(i => <path key={i} className="a-heat" d={`M${190 + i * 50} 130 q 8 -12 0 -24 t 0 -24`} fill="none" stroke={GOLD} strokeWidth={3.5} strokeLinecap="round" style={d(i * .5)} />)}
    <g className="a-pop" style={d(.8)}><rect x={300} y={88} width={150} height={30} rx={15} fill="#fff" stroke={LINE} strokeWidth={2} /><path d="M316 103l7 7 13-14" fill="none" stroke={G} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" /><text x={344} y={108} fontSize={11} fontWeight={700} fill={INK} style={{ fontFamily: 'inherit' }}>Tear resistant</text></g>
  </g>);
}
function L4() { // high-speed line
  return (<g>
    <rect x={20} y={246} width={440} height={22} rx={11} fill="#1f4a3b" />
    <line x1={24} x2={456} y1={257} y2={257} stroke="#fff" strokeOpacity={.35} strokeWidth={3} strokeDasharray="10 14" className="a-tread" />
    {[0, 1, 2, 3].map(i => <g key={i} className="a-belt" style={d(i * .55, { '--t': '2.2s' })}><rect x={0} y={198} width={64} height={48} rx={8} fill="#fff" stroke={LINE} strokeWidth={2} /><rect x={22} y={206} width={20} height={10} rx={3} fill={L} className="a-lbl" style={d(i * .55)} /></g>)}
    <g transform="translate(240 70)"><rect x={-18} y={-36} width={36} height={70} rx={10} fill={G} /><g className="a-stamp"><rect x={-5} y={34} width={10} height={62} rx={4} fill={MUTE} /><rect x={-26} y={92} width={52} height={14} rx={5} fill={L} /></g></g>
    {[0, 1, 2].map(i => <line key={i} className="a-spd" x1={30} x2={80 + i * 14} y1={150 + i * 22} y2={150 + i * 22} stroke={MUTE} strokeWidth={4} strokeLinecap="round" style={d(i * .2)} />)}
  </g>);
}
function L5() { // by hand or semi-automatically
  return (<g>
    <Ground />
    <path d="M140 170h200v128H140z" fill="#fff" stroke={LINE} strokeWidth={2} className="a-up" />
    <path d="M140 170l30-34h200l-30 34z" fill="#eef5f0" stroke={LINE} strokeWidth={2} className="a-up" />
    <g className="a-run" style={d(.5, { '--dx': '70px', '--dy': '92px', '--t': '1.3s' })}><g transform="translate(150 70)"><LabelCard x={0} y={0} w={110} h={72} seed={4} /></g></g>
    <g className="a-run" style={d(1.1, { '--dx': '40px', '--dy': '110px', '--t': '1.1s' })}><g transform="translate(260 40) scale(3.4)"><path d={HAND} fill="#fff" stroke={INK} strokeWidth={1.1} strokeLinecap="round" strokeLinejoin="round" /></g></g>
    <circle className="a-ripple" cx={256} cy={250} r={20} fill="none" stroke={L} strokeWidth={4} style={d(1.9)} />
    <Tick x={344} y={170} r={18} dl={2.1} />
  </g>);
}

/* ───────── 02 THE APP ───────── */
function A0() { // free download
  return (<g>
    <Ground y={372} w={220} />
    <Phone>
      <rect x={177} y={56} width={126} height={290} fill="#f7faf8" />
      <g className="a-up" style={d(.3)}><rect x={208} y={104} width={64} height={64} rx={16} fill={G} /><path d="M224 138l10 10 20-22" fill="none" stroke="#fff" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" /></g>
      <circle cx={240} cy={136} r={46} fill="none" stroke={LINE} strokeWidth={5} />
      <circle cx={240} cy={136} r={46} fill="none" stroke={L} strokeWidth={5} strokeLinecap="round" strokeDasharray="1" pathLength={1} transform="rotate(-90 240 136)" className="a-draw" style={d(.6, { '--t': '2s' })} />
      <rect x={196} y={214} width={88} height={30} rx={15} fill={LINE} /><rect x={196} y={214} width={88} height={30} rx={15} fill={L} className="a-prog" style={d(.6, { '--t': '2s' })} />
      <rect x={206} y={262} width={68} height={8} rx={4} fill={LINE} /><rect x={216} y={280} width={48} height={8} rx={4} fill={LINE} />
    </Phone>
    <g className="a-pop" style={d(2.6)}><rect x={328} y={168} width={100} height={34} rx={17} fill="#fff" stroke={LINE} strokeWidth={2} /><text x={378} y={190} textAnchor="middle" fontSize={13} fontWeight={700} fill={G} style={{ fontFamily: 'inherit' }}>Free</text></g>
  </g>);
}
function A1() { // standard 5MP camera
  return (<g>
    <Ground y={372} w={220} />
    <Phone>
      <rect x={177} y={56} width={126} height={290} fill="#e9f0ec" />
      <g transform="translate(190 120)"><LabelCard x={0} y={0} w={100} h={64} seed={3} /></g>
      <g className="a-focus" fill="none" stroke={L} strokeWidth={4} strokeLinecap="round"><path d="M186 112v-12a8 8 0 0 1 8-8h12" /><path d="M294 112v-12a8 8 0 0 0-8-8h-12" /><path d="M186 196v12a8 8 0 0 0 8 8h12" /><path d="M294 196v12a8 8 0 0 1-8 8h-12" /></g>
      <circle cx={240} cy={300} r={22} fill="#fff" stroke={INK} strokeWidth={4} /><circle cx={240} cy={300} r={14} fill={INK} className="a-shut" />
      <rect className="a-flash" x={177} y={56} width={126} height={290} fill="#fff" />
    </Phone>
    <g className="a-pop" style={d(.5)}><rect x={328} y={90} width={96} height={38} rx={19} fill={G} /><text x={376} y={115} textAnchor="middle" fontSize={15} fontWeight={700} fill="#fff" style={{ fontFamily: 'inherit' }}>5MP</text></g>
    <g transform="translate(58 100)"><g className="a-pop" style={d(.8)}><circle r={28} fill="#fff" stroke={LINE} strokeWidth={2} /><g transform="translate(-14 -14) scale(1.16)" fill="none" stroke={G} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z" /><circle cx={12} cy={13} r={3.5} /></g></g></g>
  </g>);
}
function A2() { // results in seconds
  return (<g>
    <Ground y={372} w={220} />
    <g className="a-up"><circle cx={92} cy={190} r={56} fill="#fff" stroke={LINE} strokeWidth={3} /><circle cx={92} cy={190} r={56} fill="none" stroke={L} strokeWidth={6} strokeLinecap="round" strokeDasharray="1" pathLength={1} transform="rotate(-90 92 190)" className="a-draw" style={d(.2, { '--t': '2.4s' })} />
      <rect x={82} y={118} width={20} height={9} rx={3} fill={MUTE} /><g className="a-spin" style={{ transformOrigin: '92px 190px', transformBox: 'view-box' } as CSSProperties}><line x1={92} y1={190} x2={92} y2={146} stroke={G} strokeWidth={4} strokeLinecap="round" /></g><circle cx={92} cy={190} r={6} fill={G} /></g>
    <Phone>
      <rect x={177} y={56} width={126} height={290} fill="#f7faf8" />
      <g transform="translate(190 100)" className="a-up" style={d(.2)}><LabelCard x={0} y={0} w={100} h={64} seed={3} /></g>
      <g className="a-up" style={d(2.4)}><rect x={190} y={200} width={100} height={110} rx={16} fill="#f2faf4" stroke={LINE} strokeWidth={2} /><Tick x={240} y={238} r={22} dl={2.5} /><text x={240} y={286} textAnchor="middle" fontSize={15} fontWeight={700} fill={G} style={{ fontFamily: 'inherit' }}>Genuine</text></g>
    </Phone>
  </g>);
}
function A3() { // real 3D vs flat fake
  return (<g>
    <g className="a-up"><rect x={20} y={80} width={210} height={216} rx={20} fill="#fff" /><LabelCard x={30} y={110} w={190} h={170} />
      {Array.from({ length: 6 }, (_, i) => <g key={i} className="a-lift2" style={d(.5, { '--i': i })}><Crop href={PAT} w0={650} h0={582} vb="98 88 180 410" x={58} y={141} w={60} h={104} cls="pat-layer" /></g>)}</g>
    <g className="a-up" style={d(.15)}><rect x={262} y={92} width={210} height={216} rx={20} fill="#d9dedb" /><rect x={250} y={80} width={210} height={216} rx={20} fill="#fff" /><LabelCard x={260} y={110} w={190} h={170} flat /></g>
    <rect className="a-sweep" x={14} y={72} width={26} height={232} rx={13} fill={L} opacity={.5} />
    <Tick x={125} y={330} r={20} dl={1.9} /><Cross x={355} y={330} r={20} dl={2.1} />
    <text x={125} y={62} textAnchor="middle" fontSize={14} fontWeight={700} fill="#fff" style={{ fontFamily: 'inherit' }}>Real 3D pattern</text>
    <text x={355} y={62} textAnchor="middle" fontSize={14} fontWeight={700} fill="#f4b9c6" style={{ fontFamily: 'inherit' }}>2D fake</text>
  </g>);
}
function A4() { // multiple languages
  const chips = [{ g: 'Aa', x: 240, y: 62 }, { g: 'अ', x: 386, y: 190 }, { g: 'ع', x: 240, y: 318 }, { g: '文', x: 94, y: 190 }];
  return (<g>
    <circle cx={240} cy={190} r={74} fill="#fff" stroke={LINE} strokeWidth={3} className="a-pop" />
    <g fill="none" stroke={G} strokeWidth={3} strokeLinecap="round"><path d="M166 190h148" className="a-draw" pathLength={1} /><ellipse className="a-mer" cx={240} cy={190} rx={30} ry={74} /><ellipse className="a-mer" style={d(1.2)} cx={240} cy={190} rx={58} ry={74} /><path d="M184 142h112M184 238h112" opacity={.5} /></g>
    {chips.map((c, i) => <g key={c.g} className="a-pop" style={d(.3 + i * .15)}><g className="a-hl" style={d(i * 1.1)}><rect x={c.x - 34} y={c.y - 25} width={68} height={50} rx={16} fill="#fff" stroke={LINE} strokeWidth={2} /><text x={c.x} y={c.y + 9} textAnchor="middle" fontSize={26} fontWeight={600} fill={INK} style={{ fontFamily: 'inherit' }}>{c.g}</text></g></g>)}
  </g>);
}
function A5() { // no login
  return (<g>
    <Ground y={372} w={220} />
    <g className="a-slideoff"><rect x={30} y={96} width={190} height={210} rx={20} fill="#fff" stroke={LINE} strokeWidth={2} />
      <rect x={52} y={134} width={146} height={32} rx={10} fill={SOFT} /><rect x={52} y={180} width={146} height={32} rx={10} fill={SOFT} /><rect x={52} y={232} width={146} height={38} rx={19} fill={MUTE} />
      <path d="M44 110L206 292" stroke={M} strokeWidth={7} strokeLinecap="round" strokeDasharray="1" pathLength={1} className="a-draw" style={d(.6, { '--t': '.6s' })} /></g>
    <g className="a-pop" style={d(1.6)}><rect x={270} y={66} width={150} height={260} rx={26} fill="#fff" stroke={INK} strokeWidth={5} /><rect x={284} y={96} width={122} height={190} rx={14} fill="#e9f0ec" />
      <g transform="translate(296 142)"><LabelCard x={0} y={0} w={98} h={62} seed={3} /></g><rect className="a-beam2" x={284} y={96} width={122} height={4} fill={L} /><circle cx={345} cy={308} r={9} fill={L} /></g>
    <Tick x={420} y={80} r={18} dl={2.4} />
  </g>);
}
function A6() { // report a suspected fake
  return (<g>
    <Ground y={372} w={220} />
    <Phone x={80}>
      <rect x={92} y={56} width={126} height={290} fill="#fff7f8" />
      <g className="a-up" style={d(.2)}><circle cx={155} cy={130} r={30} fill={M} /><path d="M142 118v28M142 118h20l-3 7 3 7h-20" fill="none" stroke="#fff" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" /></g>
      <rect x={112} y={190} width={86} height={34} rx={17} fill={M} /><rect x={125} y={202} width={60} height={9} rx={4.5} fill="#fff" opacity={.8} /><circle className="a-ripple" cx={155} cy={207} r={20} fill="none" stroke={M} strokeWidth={3} style={d(1.1)} />
    </Phone>
    <g className="a-run" style={d(1.3, { '--dx': '170px', '--dy': '-60px', '--t': '1.1s' })}><path d="M240 210l36-14-12 36-8-14z" fill={G} /></g>
    <g className="a-up" style={d(.6)}><rect x={330} y={110} width={130} height={110} rx={16} fill="#fff" stroke={LINE} strokeWidth={2} />{[0, 1, 2, 3].map(i => <rect key={i} className="a-bar" style={d(.9 + i * .1)} x={346 + i * 26} y={196 - (20 + i * 12)} width={16} height={20 + i * 12} rx={4} fill={i === 3 ? L : '#9fd0ab'} />)}</g>
    <g className="a-pop" style={d(2.4)}><circle cx={452} cy={108} r={20} fill={M} /><path d="M446 114h12l-2-3v-5a4 4 0 0 0-8 0v5z" fill="#fff" /></g>
  </g>);
}
function A7() { // integration with your own app
  return (<g>
    <Ground y={372} w={220} />
    <Phone>
      <rect x={177} y={56} width={126} height={290} fill="#f7faf8" />
      <rect x={193} y={74} width={94} height={20} rx={8} fill={LINE} /><rect x={193} y={106} width={94} height={44} rx={10} fill={LINE} /><rect x={193} y={160} width={44} height={44} rx={10} fill={LINE} /><rect x={243} y={160} width={44} height={44} rx={10} fill={LINE} />
      <rect x={193} y={216} width={94} height={56} rx={12} fill="none" stroke={G} strokeWidth={2.5} strokeDasharray="6 6" />
      <g className="a-drop"><rect x={193} y={216} width={94} height={56} rx={12} fill={G} /><path d="M225 244l9 9 17-19" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></g>
      <circle className="a-ripple" cx={240} cy={244} r={30} fill="none" stroke={L} strokeWidth={3} style={d(1.5)} />
    </Phone>
    <g className="a-pop" style={d(1.2)}><rect x={328} y={176} width={110} height={36} rx={18} fill="#fff" stroke={LINE} strokeWidth={2} /><text x={383} y={199} textAnchor="middle" fontSize={13} fontWeight={700} fill={INK} style={{ fontFamily: 'inherit' }}>Your app</text></g>
  </g>);
}

/* ───────── 03 THE PLATFORM ───────── */
function P0() { // codes per purchase order
  return (<g>
    <g className="a-up"><rect x={34} y={80} width={130} height={200} rx={16} fill="#fff" stroke={LINE} strokeWidth={2} /><rect x={50} y={98} width={60} height={12} rx={6} fill={G} />{[0, 1, 2, 3, 4].map(i => <rect key={i} x={50} y={128 + i * 24} width={i % 2 ? 80 : 98} height={8} rx={4} fill={LINE} />)}</g>
    <path d="M170 180h56" stroke={L} strokeWidth={4} strokeLinecap="round" strokeDasharray="1" pathLength={1} className="a-draw" style={d(.5)} /><path d="M218 170l12 10-12 10" fill="none" stroke={L} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" className="a-pop" style={d(.9)} />
    {Array.from({ length: 16 }, (_, i) => { const cx = 246 + (i % 4) * 52, cy = 92 + Math.floor(i / 4) * 52; return <g key={i} className="a-pop" style={d(1 + i * .13)}><rect x={cx} y={cy} width={44} height={44} rx={9} fill="#fff" stroke={LINE} strokeWidth={2} /><Qr x={cx + 9} y={cy + 9} c={4} seed={i + 2} /><circle cx={cx + 40} cy={cy + 4} r={7} fill={L} /></g>; })}
  </g>);
}
function P1() { // bulk upload
  return (<g>
    <g className="a-up"><rect x={90} y={50} width={300} height={170} rx={16} fill="#fff" stroke={LINE} strokeWidth={2} /><rect x={90} y={50} width={300} height={34} rx={16} fill={G} />
      <text x={110} y={72} fontSize={13} fontWeight={700} fill="#fff" style={{ fontFamily: 'inherit' }}>Excel / CSV</text>
      {[0, 1, 2, 3].map(i => <g key={i} className="a-rowout" style={d(.8 + i * .45)}>{[0, 1, 2].map(c => <rect key={c} x={108 + c * 92} y={98 + i * 28} width={74} height={10} rx={5} fill={LINE} />)}</g>)}</g>
    <path d="M170 262h140l-14 70H184z" fill={SOFT} stroke={G} strokeWidth={3} strokeLinejoin="round" className="a-up" style={d(.3)} />
    <path d="M240 318V282M226 296l14-14 14 14" fill="none" stroke={G} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" className="a-bobu" />
    <rect x={330} y={282} width={110} height={12} rx={6} fill={LINE} /><rect x={330} y={282} width={110} height={12} rx={6} fill={L} className="a-prog" style={d(.8, { '--t': '2.2s' })} /><Tick x={400} y={322} r={16} dl={3} />
  </g>);
}
function P2() { // warranty and loyalty
  return (<g>
    <g className="a-up"><rect x={30} y={84} width={196} height={210} rx={20} fill="#fff" stroke={LINE} strokeWidth={2} /><path d="M128 114l40 14v34c0 28-18 44-40 52-22-8-40-24-40-52v-34z" fill="#e7f3ec" stroke={G} strokeWidth={4} strokeLinejoin="round" /><path d="M110 164l14 14 26-30" fill="none" stroke={L} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" pathLength={1} className="a-draw" style={d(.5)} />
      <rect x={50} y={254} width={156} height={12} rx={6} fill={LINE} /><rect x={50} y={254} width={156} height={12} rx={6} fill={L} className="a-prog" style={d(.6, { '--t': '2s' })} /></g>
    <g className="a-up" style={d(.3)}><rect x={254} y={84} width={196} height={210} rx={20} fill="#fff" stroke={LINE} strokeWidth={2} />
      {[0, 1, 2, 3, 4].map(i => <g key={i} transform={`translate(${272 + i * 34} 128) scale(1.4)`}><path className="a-pop" style={d(.9 + i * .3)} d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3z" fill={i < 4 ? GOLD : 'none'} stroke={GOLD} strokeWidth={1.4} strokeLinejoin="round" /></g>)}
      <rect x={274} y={254} width={156} height={12} rx={6} fill={LINE} /><rect x={274} y={254} width={156} height={12} rx={6} fill={GOLD} className="a-prog" style={d(.9, { '--t': '2s' })} /></g>
  </g>);
}
function P3() { // track and trace
  const nodes = [{ x: 60, n: 'Factory' }, { x: 180, n: 'Warehouse' }, { x: 300, n: 'Distributor' }, { x: 420, n: 'Store' }];
  return (<g>
    <path d="M60 150H420" stroke={MUTE} strokeWidth={4} strokeLinecap="round" strokeDasharray="2 12" className="a-tread" />
    {nodes.map((n, i) => <g key={n.n}><g className="a-pop" style={d(.1 + i * .15)}><circle cx={n.x} cy={150} r={30} fill="#fff" stroke={MUTE} strokeWidth={3} /></g><circle className="a-node" cx={n.x} cy={150} r={30} fill={L} style={d(.8 + i * .75)} /><path className="a-node" d={`M${n.x - 10} 151l7 7 13-14`} fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" style={d(.8 + i * .75)} /><text x={n.x} y={206} textAnchor="middle" fontSize={13} fontWeight={600} fill="#fff" style={{ fontFamily: 'inherit' }}>{n.n}</text></g>)}
    <g className="a-run" style={d(.6, { '--dx': '360px', '--dy': '0px', '--t': '2.6s', '--e': 'linear' })}><rect x={46} y={136} width={28} height={28} rx={8} fill={G} /></g>
    <g className="a-up" style={d(.5)}><rect x={60} y={250} width={360} height={80} rx={16} fill="#fff" stroke={LINE} strokeWidth={2} />{[0, 1, 2, 3].map(i => <g key={i} className="a-pop" style={d(1 + i * .75)}><circle cx={96 + i * 100} cy={290} r={7} fill={L} /><rect x={110 + i * 100} y={284} width={64} height={12} rx={6} fill={LINE} /></g>)}</g>
  </g>);
}
function P4() { // analytics and alerts
  const pts = [[60, 280], [120, 250], [180, 262], [240, 200], [300, 214], [360, 130], [420, 150]];
  const path = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ');
  return (<g>
    <g className="a-up"><rect x={30} y={70} width={420} height={250} rx={20} fill="#fff" stroke={LINE} strokeWidth={2} /></g>
    {pts.map((p, i) => <rect key={i} className="a-bar" style={d(.3 + i * .12)} x={p[0] - 14} y={p[1] + 10} width={28} height={310 - p[1] - 10} rx={7} fill={i === 5 ? L : '#cfe6d6'} />)}
    <path d={path} fill="none" stroke={G} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" pathLength={1} className="a-draw" style={d(.9, { '--t': '1.6s' })} />
    <circle className="a-ripple" cx={360} cy={130} r={16} fill="none" stroke={M} strokeWidth={3} style={d(2.4)} />
    <g className="a-pop" style={d(2.4)}><circle cx={360} cy={130} r={10} fill={M} /></g>
    <g className="a-slidein" style={d(2.6)}><rect x={236} y={86} width={150} height={34} rx={17} fill={M} /><circle cx={258} cy={103} r={9} fill="#fff" /><rect x={276} y={98} width={84} height={9} rx={4.5} fill="#fff" opacity={.85} /></g>
  </g>);
}
function P5() { // scheduled reports and exports
  return (<g>
    <g className="a-up"><rect x={34} y={74} width={230} height={240} rx={20} fill="#fff" stroke={LINE} strokeWidth={2} /><rect x={34} y={74} width={230} height={44} rx={20} fill={G} /><rect x={34} y={100} width={230} height={18} fill={G} />
      {Array.from({ length: 28 }, (_, i) => <rect key={i} className={i % 7 === 2 ? 'a-cell' : ''} style={d(.8 + Math.floor(i / 7) * .55)} x={50 + (i % 7) * 30} y={134 + Math.floor(i / 7) * 42} width={22} height={30} rx={6} fill={i % 7 === 2 ? L : SOFT} />)}</g>
    <g className="a-fly" style={d(1.6)}><rect x={290} y={170} width={64} height={78} rx={10} fill="#fff" stroke={LINE} strokeWidth={2} /><rect x={302} y={186} width={40} height={8} rx={4} fill={G} />{[0, 1, 2].map(i => <rect key={i} x={302} y={204 + i * 12} width={i === 2 ? 26 : 40} height={6} rx={3} fill={LINE} />)}</g>
    <g className="a-up" style={d(.5)}><rect x={380} y={196} width={80} height={56} rx={10} fill="#fff" stroke={G} strokeWidth={3} /><path d="M380 204l40 28 40-28" fill="none" stroke={G} strokeWidth={3} strokeLinejoin="round" /></g>
    <Tick x={460} y={190} r={14} dl={2.8} />
  </g>);
}

/* ───────── 04 SECURITY ───────── */
function S0() { // printing can't reproduce the 3D pattern
  
  return (<g>
    <g className="a-up"><rect x={30} y={190} width={170} height={96} rx={14} fill="#2a4a3f" /><rect x={48} y={214} width={134} height={10} rx={5} fill="#fff" opacity={.25} /><rect x={44} y={190} width={142} height={10} fill="#27403a" /></g>
    <g className="a-paper"><rect x={52} y={92} width={126} height={110} rx={6} fill="#fff" stroke={LINE} strokeWidth={2} /><Pattern x={64} y={104} w={100} h={86} seed={4} n={32} flat /></g>
    <g className="a-up" style={d(.3)}><rect x={290} y={100} width={170} height={190} rx={18} fill="#fff" /><LabelCard x={298} y={118} w={154} h={154} />{Array.from({ length: 6 }, (_, i) => <g key={i} className="a-lift2" style={d(.8, { '--i': i })}><Crop href={PAT} w0={650} h0={582} vb="98 88 180 410" x={318} y={148} w={50} h={88} cls="pat-layer" /></g>)}</g>
    <rect className="a-sweep2" x={20} y={80} width={20} height={230} rx={10} fill={L} opacity={.4} />
    <Cross x={115} y={326} r={20} dl={2.1} /><Tick x={371} y={316} r={20} dl={2.3} />
  </g>);
}
function S1() { // one serial, one pattern
  return (<g>
    <g className="a-up"><Pattern x={34} y={90} w={110} h={100} seed={4} /><rect x={34} y={90} width={110} height={100} rx={10} fill="none" stroke={L} strokeWidth={3} /></g>
    <g className="a-up" style={d(.2)}><Pattern x={34} y={236} w={110} h={100} seed={12} /><rect x={34} y={236} width={110} height={100} rx={10} fill="none" stroke={M} strokeWidth={3} strokeDasharray="6 6" /></g>
    <g className="a-pop" style={d(.4)}><rect x={310} y={168} width={140} height={74} rx={18} fill="#fff" stroke={G} strokeWidth={3} /><text x={380} y={198} textAnchor="middle" fontSize={11} fill={MUTE} style={{ fontFamily: 'inherit' }}>Serial</text><text x={380} y={222} textAnchor="middle" fontSize={16} fontWeight={700} fill={INK} style={{ fontFamily: 'inherit' }}>A0000001</text></g>
    <path d="M146 140 C220 140 250 200 308 200" fill="none" stroke={L} strokeWidth={4.5} strokeLinecap="round" strokeDasharray="1" pathLength={1} className="a-draw" style={d(.8)} />
    <Tick x={228} y={168} r={17} dl={1.6} />
    <path d="M146 286 C200 286 230 250 262 222" fill="none" stroke={M} strokeWidth={4} strokeLinecap="round" strokeDasharray="8 9" className="a-draw-d" style={d(1.8)} />
    <Cross x={270} y={214} r={17} dl={2.4} />
  </g>);
}
function S2() { // consent
  return (<g>
    <g className="a-up"><rect x={40} y={86} width={230} height={206} rx={22} fill="#fff" stroke={LINE} strokeWidth={2} />
      <rect x={62} y={108} width={120} height={12} rx={6} fill={INK} opacity={.8} />{[0, 1].map(i => <rect key={i} x={62} y={134 + i * 18} width={i ? 140 : 180} height={8} rx={4} fill={LINE} />)}
      <rect x={62} y={196} width={64} height={36} rx={18} fill={LINE} /><rect className="a-on" x={62} y={196} width={64} height={36} rx={18} fill={L} style={d(.9)} /><circle className="a-knob" cx={80} cy={214} r={13} fill="#fff" style={d(.9)} />
      <rect x={142} y={206} width={96} height={16} rx={8} fill={LINE} /></g>
    {[0, 1, 2].map(i => <g key={i} className="a-flow" style={d(1.8 + i * .45)}><rect x={0} y={0} width={34} height={14} rx={7} fill={G} transform="translate(250 176)" /></g>)}
    <g className="a-up" style={d(.3)}><path d="M390 98l56 20v50c0 40-26 64-56 76-30-12-56-36-56-76v-50z" fill="#e7f3ec" stroke={G} strokeWidth={5} strokeLinejoin="round" /><g className="a-pop" style={d(2.4)}><rect x={368} y={168} width={44} height={34} rx={8} fill={G} /><path d="M376 168v-10a14 14 0 0 1 28 0v10" fill="none" stroke={G} strokeWidth={5} /></g></g>
  </g>);
}
function S3() { // reports on a schedule you set
  return (<g>
    <path d="M40 200H440" stroke={MUTE} strokeWidth={4} strokeLinecap="round" className="a-draw" pathLength={1} />
    {[0, 1, 2, 3].map(i => { const x = 70 + i * 114; return (<g key={i}>
      <g className="a-pop" style={d(.3 + i * .2)}><circle cx={x} cy={200} r={13} fill="#fff" stroke={G} strokeWidth={4} /></g>
      <g className="a-sheet" style={d(1 + i * .9)}><rect x={x - 32} y={92} width={64} height={78} rx={10} fill="#fff" stroke={LINE} strokeWidth={2} /><rect x={x - 20} y={108} width={40} height={8} rx={4} fill={G} />{[0, 1, 2].map(k => <rect key={k} x={x - 20} y={124 + k * 12} width={k === 2 ? 26 : 40} height={6} rx={3} fill={LINE} />)}</g></g>); })}
    <g transform="translate(240 300)"><g className="a-up" style={d(.2)}><circle r={36} fill="#fff" stroke={LINE} strokeWidth={2} /><circle r={36} fill="none" stroke={L} strokeWidth={5} strokeLinecap="round" strokeDasharray="1" pathLength={1} transform="rotate(-90)" className="a-draw" style={d(.5, { '--t': '3s' })} /><g className="a-spin" style={{ '--t': '5s', transformOrigin: '0 0' } as CSSProperties}><line x1={0} y1={0} x2={0} y2={-22} stroke={G} strokeWidth={4} strokeLinecap="round" /></g><circle r={5} fill={G} /></g></g>
  </g>);
}

const SCENES: (() => ReactNode)[][] = [
  [L0, L1, L2, L3, L4, L5],
  [A0, A1, A2, A3, A4, A5, A6, A7],
  [P0, P1, P2, P3, P4, P5],
  [S0, S1, S2, S3],
];

export default function Scene({ k, step }: { k: number; step: number }) {
  const S = SCENES[k][step % SCENES[k].length];
  return (
    <svg className="sc" viewBox="0 0 480 380" role="img" aria-label="Animated explanation of the highlighted point">
      <g key={`${k}-${step}`}><S /></g>
    </svg>
  );
}
