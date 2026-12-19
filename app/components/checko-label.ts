/**
 * The Checko label, drawn as SVG so the same artwork is used everywhere: the ink develops into it in the
 * hero (WebGL card texture), its layers come apart in the hero, and it sits on every product in Scan to verify
 * (and in the phone's camera view). Laid out after the printed label: a security-print border round a window
 * of 3D ink, "checko" and "VERIFY" running up the sides, the logo, a QR code, the serial and "Verify using
 * Checko app".
 */

/** The label's proportions (width / height) and where its ink window sits, as fractions of the label. */
export const LABEL_W = 560;
export const LABEL_H = 500;   // the printed label is close to square (about 1.12 : 1)
export const INK_WINDOW = { x: 80 / LABEL_W, y: 78 / LABEL_H, w: 98 / LABEL_W, h: 344 / LABEL_H };

const rng = (seed: number) => {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
};

/** Security print: irregular black marks filling the border round the ink panel. */
export function camo(seed: number) {
  const r = rng(seed), out: string[] = [];
  for (let i = 0; i < 660; i++) {
    const x = 22 + r() * 216, y = 22 + r() * 456;
    if (x > 50 && x < 210 && y > 70 && y < 430) continue;      // keep the inner panel clear
    const w = 8 + r() * 20, h = 4 + r() * 8, a = Math.round(r() * 180);
    out.push(`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(w / 2).toFixed(1)}" ry="${(h / 2).toFixed(1)}" transform="rotate(${a} ${x.toFixed(1)} ${y.toFixed(1)})"/>`);
  }
  return out.join('');
}

/** A QR-style mark (finder squares + seeded modules). Decorative, not scannable. */
export function qr(seed: number, x: number, y: number, size: number) {
  const n = 25, m = size / n, r = rng(seed), out: string[] = [];
  const finder = (i: number, j: number) => (i < 7 && j < 7) || (i >= n - 7 && j < 7) || (i < 7 && j >= n - 7);
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    if (finder(i, j) || r() < 0.5) continue;
    out.push(`<rect x="${(x + i * m).toFixed(2)}" y="${(y + j * m).toFixed(2)}" width="${(m + .2).toFixed(2)}" height="${(m + .2).toFixed(2)}"/>`);
  }
  const eye = (i: number, j: number) => {
    const ex = x + i * m, ey = y + j * m;
    return `<rect x="${ex}" y="${ey}" width="${7 * m}" height="${7 * m}"/><rect x="${ex + m}" y="${ey + m}" width="${5 * m}" height="${5 * m}" fill="#fff"/><rect x="${ex + 2 * m}" y="${ey + 2 * m}" width="${3 * m}" height="${3 * m}"/>`;
  };
  return out.join('') + eye(0, 0) + eye(n - 7, 0) + eye(0, n - 7);
}

/** Black drops of ink, seeded: every label's pattern is its own. Used where no developed ink is available. */
export function inkDropsSvg(seed: number) {
  const r = rng(seed * 7919 + 13), out: string[] = [];
  for (let i = 0; i < 58; i++) {
    const x = r() * 98, y = r() * 344, rad = 4 + Math.pow(r(), 1.6) * 15;
    out.push(`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rad.toFixed(1)}"/>`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 98 344" preserveAspectRatio="none"><g fill="#0b1f1a">${out.join('')}</g></svg>`;
}

type LabelOpts = {
  /** the checko logo, as an image href (a data URI when the SVG is drawn into a canvas) */
  logo: string;
  /** what fills the ink window: an image href, 'drops' for seeded drops, or omitted for an empty window */
  ink?: string | 'drops';
  seed?: number;
  serial?: string;
};

/** The whole label as an SVG string. */
export function labelSvg({ logo, ink, seed = 1, serial = 'A0000001' }: LabelOpts) {
  const w = INK_WINDOW, wx = w.x * LABEL_W, wy = w.y * LABEL_H, ww = w.w * LABEL_W, wh = w.h * LABEL_H;
  const inkHref = ink === 'drops' ? `data:image/svg+xml;utf8,${encodeURIComponent(inkDropsSvg(seed))}` : ink;
  const font = `font-family="Arial, Helvetica, sans-serif" font-weight="700"`;
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${LABEL_W} ${LABEL_H}" preserveAspectRatio="none" width="${LABEL_W}" height="${LABEL_H}">
<rect x="3" y="3" width="${LABEL_W - 6}" height="${LABEL_H - 6}" rx="30" fill="#fff" stroke="#1a1d1f" stroke-width="5"/>
<clipPath id="ck-card"><rect x="8" y="8" width="${LABEL_W - 16}" height="${LABEL_H - 16}" rx="25"/></clipPath>
<g fill="#111" clip-path="url(#ck-card)">${camo(seed)}</g>
<rect x="50" y="70" width="160" height="360" fill="#fff"/>
<text ${font} font-size="25" fill="#111" transform="translate(70 250) rotate(-90)" text-anchor="middle" dominant-baseline="middle">checko</text>
<text ${font} font-size="27" fill="#111" letter-spacing="3" transform="translate(196 250) rotate(-90)" text-anchor="middle" dominant-baseline="middle">VERIFY</text>
<rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="#f4f4f2"/>
${inkHref ? `<image href="${inkHref}" xlink:href="${inkHref}" x="${wx}" y="${wy}" width="${ww}" height="${wh}" preserveAspectRatio="none"/>` : ''}
<rect x="${wx - 3}" y="${wy - 3}" width="${ww + 6}" height="${wh + 6}" fill="none" stroke="#4eab47" stroke-width="4"/>
<image href="${logo}" xlink:href="${logo}" x="261" y="44" width="278" height="92" preserveAspectRatio="xMidYMid meet"/>
<g fill="#111">${qr(seed + 101, 318, 162, 164)}</g>
<text font-family="Arial, Helvetica, sans-serif" font-weight="400" font-size="38" fill="#111" x="400" y="378" text-anchor="middle" dominant-baseline="middle">${serial}</text>
<text ${font} font-size="18" fill="#111" x="400" y="432" text-anchor="middle">VERIFY USING</text>
<text ${font} font-size="18" fill="#111" x="380" y="458" text-anchor="middle">“CHECKO” APP</text>
<path d="M454 442 L482 452 L454 462 Z" fill="#111"/>
</svg>`;
}
