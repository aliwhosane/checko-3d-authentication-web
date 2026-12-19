'use client';
import { useState } from 'react';
import { labelSvg } from '../components/checko-label';

/* The four bare-pack photos in public/assets/ind2 carry no label: their size and where the label goes come from content.ts.
   The label itself is drawn here, so its QR code is always crisp and white. Other photos already show a label. */
const LABEL = labelSvg({ logo: '/assets/checko.svg', seed: 3, ink: 'drops' });
const BARE: Record<string, { ar: number; tag: [number, number, number, number] }> = {
  fmcg: { ar: 0.7933, tag: [0.78, 0.80, 0.14, 0.0845] },
  pharma: { ar: 1.31, tag: [0.698, 0.129, 0.162, 0.217] },
  lub: { ar: 0.6667, tag: [0.437, 0.261, 0.312, 0.193] },
  apparel: { ar: 1.495, tag: [0.442, 0.576, 0.176, 0.227] },
};

export default function Pack({ img, className, children }: { img: string; className?: string; children?: React.ReactNode }) {
  const bare = BARE[img];
  const [ar, setAr] = useState(bare?.ar ?? 1.15);
  const t = bare?.tag;
  return (
    <div className={`px ${className ?? ''}`} style={{ ['--ar' as string]: ar, aspectRatio: ar }}>
      <img src={`/assets/ind2/${img}.webp`} alt="" onLoad={(e) => { if (!bare && e.currentTarget.naturalHeight) setAr(e.currentTarget.naturalWidth / e.currentTarget.naturalHeight); }} />
      {t && <div className="tg" style={{ left: `${t[0] * 100}%`, top: `${t[1] * 100}%`, width: `${t[2] * 100}%`, height: `${t[3] * 100}%` }} dangerouslySetInnerHTML={{ __html: LABEL }} />}
      {children}
    </div>
  );
}
