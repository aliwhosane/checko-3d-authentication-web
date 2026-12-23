/*
 * Trust bar — sits between the opening hero and the scan-to-verify section.
 * Top: the four figures that back the claim, split by hairlines (2x2 on small screens).
 * Below: the client names, running past in one continuous linear loop (the row is
 * written out twice so the loop closes without a jump). The names are set in marked
 * marks are normalised to one 160x56 box so none of them is cropped or outsized.
 */

const LOGOS = [
  { file: 'daimler', name: 'Daimler' },
  { file: 'hpcl', name: 'Hindustan Petroleum' },
  { file: 'indianoil', name: 'IndianOil' },
  { file: 'goldiee', name: 'Goldiee Group' },
  { file: 'ncert', name: 'NCERT' },
  { file: 'saint-gobain', name: 'Saint-Gobain' },
  { file: 'havells', name: 'Havells' },
  { file: 'chambal', name: 'Chambal Fertilisers and Chemicals' },
  { file: 'amazon', name: 'Amazon' },
  { file: 'noon', name: 'noon' },
  { file: 'godrej', name: 'Godrej' },
  { file: 'coats', name: 'Coats' },
  { file: 'tata', name: 'Tata' },
] as const;

const STATS = [
  // `\n` marks where each label breaks, so all four labels take the same two lines
  { value: '400M+', label: 'Products Protected\nBy Checko' },
  { value: 'Patented', label: 'Technology in\nthe US & India' },
  { value: 'IIT Kanpur', label: 'Where innovation\ntook shape' },
  { value: 'Fortune 500', label: 'Companies already\ntrust Checko' },
];


/** The logo run on its own, for the strip that sits above the footer. */
/** One group of logos, repeated enough times to fill a wide screen. */
const Row = ({ hidden }: { hidden?: boolean }) => (
  <div className="tb-row" aria-hidden={hidden || undefined}>
    {LOGOS.map(l => (
      <span className="tb-logo" key={l.file}>
        <img src={`/assets/logos/${l.file}.png`} alt={hidden ? '' : l.name} width={176} height={62} decoding="async" fetchPriority="low" />
      </span>
    ))}
  </div>
);

export function LogoStrip({ label = 'Trusted by' }: { label?: string }) {
  return (
    <section className="logo-strip" aria-label="Trusted by">
      <div className="ls-inner" data-sx="rise">
        <span className="tb-lab">{label}</span>
        <div className="tb-track-wrap">
          <div className="tb-track"><Row /><Row hidden /></div>
        </div>
      </div>
    </section>
  );
}

export default function TrustBar() {
  // two identical groups; the track slides exactly one group, then snaps back unseen
  return (
    <section id="trust" className="trust-bar" aria-label="Trusted by">
      <div className="tb-inner" data-sx="rise">
        <dl className="tb-stats">
          {STATS.map(s => (
            <div className="tb-stat" key={s.value + s.label}>
              <dt>{s.value}</dt>
              <dd>{s.label.split('\n').map((l, i) => <span key={i}>{i > 0 && <br />}{l}</span>)}</dd>
            </div>
          ))}
        </dl>

        <div className="tb-logos">
          <span className="tb-lab">Trusted by</span>
          <div className="tb-track-wrap">
            <div className="tb-track"><Row /><Row hidden /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
