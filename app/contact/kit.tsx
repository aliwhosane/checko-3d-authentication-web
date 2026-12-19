import { labelSvg } from '../components/checko-label';

const ORIG = labelSvg({ logo: '/assets/checko.svg', seed: 5, ink: 'drops' });

/** Real Checko label next to its photocopy. A scanner checks each in turn: Genuine, then Copy detected. */
export default function Kit() {
  return (
    <div className="ctk" role="img" aria-label="An original Checko label and a photocopy of it. A scan says Genuine for the original and Copy detected for the copy.">
      <div className="ctk-lab o"><small>Original</small><div className="art" dangerouslySetInnerHTML={{ __html: ORIG }} /><b className="res ok"><svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>Genuine</b></div>
      <div className="ctk-lab c"><small>Your photocopy</small><div className="art" dangerouslySetInnerHTML={{ __html: ORIG }} /><b className="res no"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" /></svg>Copy detected</b></div>
      <div className="ctk-scan"><span /><i /></div>
    </div>
  );
}
