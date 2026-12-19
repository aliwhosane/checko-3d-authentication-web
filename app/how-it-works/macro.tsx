'use client';
import { useEffect, useState } from 'react';

import { BUMPS } from './bumps';

/** The raised-pattern dots; `flat` renders the same layout without relief (what a photocopy looks like). */
function Bumps({ flat }: { flat?: boolean }) {
  return <>{BUMPS.map((b, i) => <i key={i} className={flat ? 'bp flat' : 'bp'} style={{ left: `${b.x}%`, top: `${b.y}%`, width: `${b.s}px`, height: `${b.s}px` }} />)}</>;
}

/** "Try copying it": photocopying flattens the pattern, and the depth check fails. */
export function Copier() {
  const [st, setSt] = useState<'idle' | 'copying' | 'done'>('idle');
  useEffect(() => {
    if (st !== 'copying') return;
    const id = setTimeout(() => setSt('done'), 1900);
    return () => clearTimeout(id);
  }, [st]);
  return (
    <div className={`hw-copy ${st}`}>
      <div className="hw-cp-pair">
        <figure className="hw-cp-card">
          <div className="hw-cp-face"><Bumps />{st === 'copying' && <i className="hw-scanline go" />}</div>
          <figcaption><small>Original label</small><b className="ok">Genuine</b></figcaption>
          <svg viewBox="0 0 160 40" className="hw-prof"><path d="M0 28 L14 28 L20 8 L28 30 L38 6 L48 32 L58 12 L68 28 L80 4 L92 30 L104 10 L116 32 L128 8 L140 28 L160 28" /></svg>
        </figure>
        <i className="hw-cp-arrow" aria-hidden="true">→</i>
        <figure className="hw-cp-card copy">
          <div className="hw-cp-face">{st === 'done' ? <Bumps flat /> : <span className="ph">Waiting for a copy</span>}</div>
          <figcaption><small>Photocopy or reprint</small><b className={st === 'done' ? 'no' : 'idle'}>{st === 'done' ? 'Copy detected' : '—'}</b></figcaption>
          <svg viewBox="0 0 160 40" className="hw-prof flat"><path d="M0 28 H160" /></svg>
        </figure>
      </div>
      <div className="hw-cp-bar">
        <p aria-live="polite">{st === 'done' ? 'The copy is flat. It fails the depth check, so the app says Copy detected.' : st === 'copying' ? 'Copying…' : 'Press the button and make a copy of the label.'}</p>
        <button type="button" className="button hw-cp-btn" disabled={st === 'copying'} onClick={() => setSt(st === 'done' ? 'idle' : 'copying')}>{st === 'done' ? 'Try again' : 'Photocopy it'}</button>
      </div>
    </div>
  );
}
