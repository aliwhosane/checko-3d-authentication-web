const rnd = (i: number, s: number) => { const x = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return x - Math.floor(x); };
const f1 = (n: number) => n.toFixed(1);
/** Positions and sizes of the raised dots, shared by every picture of the pattern. */
export const BUMPS = Array.from({ length: 64 }, (_, i) => ({ x: f1(5 + rnd(i, 4) * 90), y: f1(6 + rnd(i, 5) * 80), s: f1(7 + rnd(i, 6) * 17) }));
