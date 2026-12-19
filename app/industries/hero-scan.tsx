'use client';
import { useEffect, useState } from 'react';
import Pack from './pack';

/** Hero examples: the product photo (`img`), the fake it is named after, and the harm a fake causes. */
const ITEMS = [
  { img: 'lub', name: 'Lubricants', bad: 'Fake oil', harm: 'Damaged engines' },
  { img: 'agro', name: 'Agro', bad: 'Fake seeds', harm: 'A failed harvest' },
  { img: 'auto', name: 'Auto parts', bad: 'Fake spares', harm: 'Drivers at risk' },
  { img: 'elec', name: 'Electricals', bad: 'Fake wires', harm: 'House fires' },
  { img: 'pharma', name: 'Pharma', bad: 'Fake medicines', harm: 'Patients harmed' },
];

/** One real pack at a time: a fake is named, a scan sweeps across, and the answer is Genuine. */
export default function HeroScan() {
  const [i, setI] = useState(0);        // index of the example on show
  const [hold, setHold] = useState(false);
  // rotate to the next example every 4.6s; paused while the pointer is over the block
  useEffect(() => {
    if (hold) return;
    const id = setInterval(() => setI((n) => (n + 1) % ITEMS.length), 4600);
    return () => clearInterval(id);
  }, [hold, i]);
  const x = ITEMS[i];
  return (
    <div className="ixh" onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)}>
      <div className="ixh-glow" />
      {/* keyed by index so the CSS scan animation restarts for each example */}
      <div className="ixh-stage" key={i}>
        <span className="ixh-bad"><small>Without a Checko label</small><b>{x.bad}</b><em>{x.harm}</em></span>
        <Pack img={x.img} className="ixh-pack">
          <i className="c1" /><i className="c2" /><i className="c3" /><i className="c4" />
          <i className="ixh-line" />
        </Pack>
        <span className="ixh-ok"><svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg><span><small>With a Checko label</small><b>Genuine</b></span></span>
      </div>
      <div className="ixh-nav" role="tablist" aria-label="Examples">
        {ITEMS.map((t, n) => <button key={t.name} type="button" role="tab" aria-selected={n === i} className={n === i ? 'on' : ''} onClick={() => setI(n)}><span>{t.name}</span></button>)}
      </div>
    </div>
  );
}
