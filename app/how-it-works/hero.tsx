import { labelSvg } from '../components/checko-label';
const LABEL = labelSvg({ logo: '/assets/checko.svg', seed: 11, ink: 'drops' });

/** Hero visual: one real label, never the same twice. A ring pulses out from it. */
export default function HwHero() {
  return (
    <div className="hwh" aria-hidden="true">
      <i className="r r1" /><i className="r r2" /><i className="r r3" />
      <div className="card"><div className="art" dangerouslySetInnerHTML={{ __html: LABEL }} /><i className="sheen" /></div>
      <span className="c c1">Raised 3D pattern</span><span className="c c2">Unique serial</span><span className="c c3">Never the same twice</span>
    </div>
  );
}
