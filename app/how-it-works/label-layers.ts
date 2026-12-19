import { INK_WINDOW, LABEL_H, LABEL_W, camo, inkDropsSvg, qr } from '../components/checko-label';

/* The Checko label split into the layers it is made of. Stacked flat, they draw exactly the label. */
const W = LABEL_W, H = LABEL_H, w = INK_WINDOW;
const wx = w.x * W, wy = w.y * H, ww = w.w * W, wh = w.h * H;
const head = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">`;
const font = 'font-family="Arial, Helvetica, sans-serif" font-weight="700"';
const SEED = 3;

/** The carrier: card, security print, side text and an empty ink window. */
export const BASE = `${head}<rect x="3" y="3" width="${W - 6}" height="${H - 6}" rx="30" fill="#fff" stroke="#1a1d1f" stroke-width="5"/><clipPath id="hw-card"><rect x="8" y="8" width="${W - 16}" height="${H - 16}" rx="25"/></clipPath><g fill="#111" clip-path="url(#hw-card)">${camo(SEED)}</g><rect x="50" y="70" width="160" height="360" fill="#fff"/><text ${font} font-size="25" fill="#111" transform="translate(70 250) rotate(-90)" text-anchor="middle" dominant-baseline="middle">checko</text><text ${font} font-size="27" fill="#111" letter-spacing="3" transform="translate(196 250) rotate(-90)" text-anchor="middle" dominant-baseline="middle">VERIFY</text><rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="#f4f4f2"/></svg>`;

/** Layer 1: the random raised ink, in its window. */
export const INK = `${head}<svg x="${wx}" y="${wy}" width="${ww}" height="${wh}" viewBox="0 0 98 344" preserveAspectRatio="none">${inkDropsSvg(SEED).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</svg><rect x="${wx - 3}" y="${wy - 3}" width="${ww + 6}" height="${wh + 6}" fill="none" stroke="#4eab47" stroke-width="4"/></svg>`;

/** Layer 2: the logo, the 2D code and the serial number. */
export const ID = `${head}<image href="/assets/checko.svg" x="261" y="44" width="278" height="92" preserveAspectRatio="xMidYMid meet"/><g fill="#111">${qr(SEED + 101, 318, 162, 164)}</g><text font-family="Arial, Helvetica, sans-serif" font-size="38" fill="#111" x="400" y="378" text-anchor="middle" dominant-baseline="middle">A0000001</text><text ${font} font-size="18" fill="#111" x="400" y="432" text-anchor="middle">VERIFY USING</text><text ${font} font-size="18" fill="#111" x="380" y="458" text-anchor="middle">“CHECKO” APP</text><path d="M454 442 L482 452 L454 462 Z" fill="#111"/></svg>`;
