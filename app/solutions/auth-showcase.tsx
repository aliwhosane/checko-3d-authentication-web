
/* Authenticate, as a showcase: the words and three proofs on the left, a tilted phone doing the scan on the right with cards floating round it. */
const TICK = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.500 4.500 4.500L19 7.500" /></svg>;

/* Cross icon, used on the "Copy detected" sheet. */
const CROSS = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true"><path d="M7 7l10 10M17 7 7 17" /></svg>;

/**
 * Copy and three proofs on the left, a tilted phone on the right that scans a label.
 * The phone screen shows two result sheets (`a` Genuine, `b` Copy detected); CSS alternates between them.
 */
export default function AuthShowcase({ title, body, chips }: { title: React.ReactNode; body: string; chips: string[] }) {
  return (
    <div className="svp-row-in au">
      <div className="svp-copy au-copy">
        <span className="problem-pill" data-rv>01 · Authenticate</span>
        <h2 id="svp-authenticate" data-rv>{title}</h2>
        <p className="svp-body" data-rv>{body}</p>
        <ul className="au-list" data-rv-stagger>
          {chips.map(c => <li key={c}>{TICK}{c}</li>)}
        </ul>
      </div>

      <div className="svp-drift au-stage" aria-hidden="true">
        <i className="au-orbit o1" /><i className="au-orbit o2" /><i className="au-glow" />
        <div className="au-phone">
          <span className="au-btn b1" /><span className="au-btn b2" /><span className="au-btn b3" />
          <div className="au-screen">
            <i className="au-notch" />
            <div className="ap" aria-hidden="true">
              <div className="ap-logo"><img src="/assets/checko.svg" alt="" width={479} height={139} /></div>
              <div className="ap-lab">
                <img src="/assets/checko-label.webp" alt="" />
                <i className="ap-fr"><u /></i>
              </div>
              <i className="ap-flash" />
              <div className="ap-sheet a">
                <i className="grab" />
                <div className="ap-top"><b>{TICK}</b><div><em>Genuine</em></div><span className="num" /></div>
              </div>
              <div className="ap-sheet b">
                <i className="grab" />
                <div className="ap-top"><b>{CROSS}</b><div><em>Copy detected</em></div><span className="num" /></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
