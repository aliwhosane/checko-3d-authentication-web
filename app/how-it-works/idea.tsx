'use client';
import { useState } from 'react';

const SETS = {
  Aadhaar: [['Aadhaar number', 'Checko serial number'], ['Fingerprint', '3D pattern'], ['Biometric scanner', 'any everyday smartphone']],
  Passport: [['Passport number', 'Checko serial number'], ['Biometric identity', 'unique 3D pattern'], ['Border check', 'a scan on any everyday smartphone'], ['Accepted worldwide', 'verified anywhere, anytime']],
} as const;

/** A familiar idea, shown two ways: Aadhaar for India, a passport for the world. */
export default function Idea() {
  const [k, setK] = useState<'Aadhaar' | 'Passport'>('Aadhaar');
  return (
    <div className="hw-idea">
      <div className="hw-tabs" role="tablist" aria-label="Choose a comparison">
        {(['Aadhaar', 'Passport'] as const).map(t => (
          <button key={t} role="tab" aria-selected={k === t} className={k === t ? 'on' : ''} onClick={() => setK(t)} type="button">{t === 'Aadhaar' ? 'In India: Aadhaar' : 'Worldwide: Passport'}</button>
        ))}
      </div>
      <div className="hw-map" key={k}>
        <div className="hd"><span>{k === 'Aadhaar' ? 'For people' : 'For travellers'}</span><span /><span>For products</span></div>
        {SETS[k].map(([a, b], i) => (
          <div className="row" key={a} style={{ ['--i' as string]: i }}>
            <b>{a}</b><i aria-label="is like"><svg viewBox="0 0 60 12"><path d="M2 6h54m-6-5 6 5-6 5" /></svg></i><b className="g">{b}</b>
          </div>
        ))}
      </div>
    </div>
  );
}
