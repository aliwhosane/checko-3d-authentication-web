'use client';

import { useEffect, useRef, useState } from 'react';

/*
 * Section · Knowledge Centre — a rail of entries, each carrying the kind of thing it is
 * (Comparison, Blog, Case study, White paper) so the stack reads at a glance.
 *
 * The comparison is the real one: it opens the technology table from Checko's own paper,
 * "Common pitfalls in selecting anti-counterfeiting technologies" (Prof. Deepak,
 * National Centre for Flexible Electronics, IIT Kanpur). The rest are sample entries.
 */

type Kind = 'Comparison' | 'Blog' | 'Case study' | 'White paper';
type Entry = { kind: Kind; tags: string[]; read: string; title: string; body: string; img?: string; fit?: 'contain'; sample?: boolean; opens?: 'compare' };

const ENTRIES: Entry[] = [
  {
    kind: 'Comparison', tags: ['Technology'], read: '8 min read', opens: 'compare',
    img: '/assets/checko-label.webp', fit: 'contain',
    title: 'Common pitfalls in selecting anti-counterfeiting technologies',
    body: 'Eleven technologies, two questions each: can the tag be cloned, and can anyone authenticate it anywhere? Only one answers yes to both.',
  },
  {
    kind: 'Blog', tags: ['Technology', 'Brand protection'], read: '5 min read',
    img: '/assets/blog/retail.webp',
    title: 'Why holograms and QR codes fail against counterfeiters',
    body: 'Most anti-counterfeiting marks are 2D. Anything 2D can be photographed, printed and pasted onto a fake.',
  },
  {
    kind: 'Blog', tags: ['Technology'], read: '4 min read',
    img: '/assets/blog/lab.webp',
    title: 'What is a PUF label, in plain words',
    body: 'A physically unclonable function is a pattern made by nature, not by a machine. Here is why that matters.',
  },
  {
    kind: 'Blog', tags: ['Agrochemicals'], read: '4 min read',
    img: '/assets/blog/agro.webp',
    title: 'Fake pesticides: what they cost farmers, and how to check',
    body: 'A fake bottle costs more than its price. It can cost a season.',
  },
  {
    kind: 'Case study', tags: ['Electricals'], read: '6 min read', sample: true,
    img: '/assets/blog/electricals.webp',
    title: 'Rolling Checko out across a full product line',
    body: 'How a brand moves from a pilot run to labels on every pack, and what the packaging team has to change.',
  },
  {
    kind: 'White paper', tags: ['Packaging'], read: 'Download', sample: true,
    img: '/assets/blog/package.webp',
    title: 'Choosing a label format for your packaging',
    body: 'Sizes, surfaces and application speeds, and how to fit verification into an existing line.',
  },
  {
    kind: 'Blog', tags: ['Retail'], read: '4 min read', sample: true,
    img: '/assets/blog/retail.webp',
    title: 'How a retailer can check a pack in ten seconds',
    body: 'What the shop-floor check looks like, and why the person selling the product should be able to run it too.',
  },
  {
    kind: 'Case study', tags: ['Agrochemicals'], read: '5 min read', sample: true,
    img: '/assets/blog/agro.webp',
    title: 'Protecting a pesticide range across dealer networks',
    body: 'Where counterfeits turned up, how scan reports showed it, and what the brand did next.',
  },
  {
    kind: 'White paper', tags: ['Technology'], read: 'Download', sample: true,
    img: '/assets/blog/lab.webp',
    title: 'Inside a 3D PUF: how the pattern forms',
    body: 'A short technical note on how the ink forms a random pattern that cannot be reproduced on purpose.',
  },
  {
    kind: 'Blog', tags: ['Technology'], read: '5 min read', sample: true,
    img: '/assets/blog/lab.webp',
    title: 'Why a photocopy can never pass as the original',
    body: 'A copy flattens a three-dimensional pattern into a picture. Here is what gets lost.',
  },
  {
    kind: 'Blog', tags: ['Brand protection'], read: '4 min read', sample: true,
    img: '/assets/blog/retail.webp',
    title: 'The thief retailer, and why he fears a scan',
    body: 'Counterfeits survive because the seller can say he did not know. A public check removes that excuse.',
  },
  {
    kind: 'Case study', tags: ['Electricals'], read: '6 min read', sample: true,
    img: '/assets/blog/electricals.webp',
    title: 'Cutting fake cables from a dealer network',
    body: 'How scan reports pointed to the regions where fakes were sold, and where to advertise the check.',
  },
  {
    kind: 'White paper', tags: ['Packaging'], read: 'Download', sample: true,
    img: '/assets/blog/package.webp',
    title: 'Applying labels at line speed',
    body: 'Application methods, curing and placement, and how to keep the pattern readable on every pack.',
  },
  {
    kind: 'Blog', tags: ['Agrochemicals'], read: '4 min read', sample: true,
    img: '/assets/blog/agro.webp',
    title: 'A farmer’s guide to checking a bottle',
    body: 'Three steps in the app, and what a genuine result looks like.',
  },
  {
    kind: 'Case study', tags: ['FMCG'], read: '5 min read', sample: true,
    img: '/assets/blog/retail.webp',
    title: 'Verifying fast-moving packs at scale',
    body: 'What changes when a brand moves millions of units a month, and how the checks keep up.',
  },
  {
    kind: 'Blog', tags: ['Technology'], read: '3 min read', sample: true,
    img: '/assets/blog/lab.webp',
    title: 'QR code or PUF: what each one proves',
    body: 'A QR code says where to look. A PUF says what is real. They do different jobs.',
  },
  {
    kind: 'White paper', tags: ['Brand protection'], read: 'Download', sample: true,
    img: '/assets/blog/package.webp',
    title: 'A brand owner’s checklist for anti-counterfeiting',
    body: 'Questions to ask any vendor before you commit, drawn from the two criteria that matter.',
  },
  {
    kind: 'Comparison', tags: ['Technology'], read: '3 min read', sample: true,
    img: '/assets/blog/electricals.webp',
    title: 'Scratch codes vs 3D PUF labels',
    body: 'One protects the code while it is covered. The other lets anyone check, anywhere.',
  },
];

// The comparison table, from the paper. ✓ = meets the criterion, ✗ = does not.
type Row = [string, boolean, boolean, string];
const ROWS: Row[] = [
  ['Hologram', false, false, 'The supplier can make identical copies again and again, and the check is only “does the colour shift”.'],
  ['QR code', false, false, 'A photocopy is a working clone, and it authenticates as genuine.'],
  ['QR with web, SMS or WhatsApp', false, false, 'The code is clonable and the destination can be faked, so the check itself can be misdirected.'],
  ['Encrypted or dynamic QR', false, false, 'Back-end conveniences. Once the code is copied it behaves like the genuine one.'],
  ['QR-based track and trace', false, false, 'A copied code returns the same answer; genuine products get scanned many times too.'],
  ['Copy-detection patterns', false, false, 'Any 2D graphic can be re-shot with a macro lens, cleaned up and reprinted.'],
  ['Embedded image in artwork', false, false, 'Microdots and hidden patterns are still 2D artwork, and the check is usually web-based.'],
  ['Multiple small images', false, false, 'A pattern of small images is read as a picture, and a picture can be copied.'],
  ['Scratch code', true, false, 'Unclonable while covered, but the retailer cannot check it, so he can plead ignorance.'],
  ['Passive RFID', false, false, 'A passive tag can be programmed to answer like the genuine one, and needs a special reader.'],
  ['Active RFID', true, false, 'Encryption in the chip makes it unclonable, but only a special reader can authenticate it.'],
  ['3D PUF — Checko', true, true, 'A random 3D pattern formed by the ink itself, read by any smartphone, anywhere, through the app.'],
];


// The paper in full, from "Common pitfalls in selecting anti-counterfeiting technologies".
type Block = { h?: string; p?: string; s?: string };
const PAPER: Block[] = [
  { p: 'It is difficult to call out a start date for modern printing. But if we regard the invention of Gutenberg’s printing press in 1450 AD as that, the introduction of anti-counterfeiting technologies on printed packages is dated soon after. Yet counterfeiting grows year on year. That suggests a need to pause and re-evaluate the approach to addressing it.' },
  { p: 'To be clear, we are referring to counterfeiting as the case where a buyer is duped into buying a counterfeit. Where the buyer is aware and still knowingly buys a knock-down or grey-market product, that is excluded here, although it may be a concern in other ways, such as brand erosion if not direct revenue loss. Also excluded are non-consumer-facing products, such as passports, where authentication is done by specialised personnel.' },
  { p: 'Consider the following aspects to establish the right approach to selecting anti-counterfeiting technology for consumer products.' },

  { h: '1. “Consumer” vs “Thief” as the focus' },
  { p: 'Brands always keep consumers at the centre of everything they design, including when they select anti-counterfeiting technology. They work on the premise that consumers will go by the manual, religiously use the provided technology in big numbers to verify authenticity, and blow the whistle when they come across fakes. The fact of the matter is that consumer behaviour is not to do this, irrespective of industry, strata of society, or any other segment of people one can think of.' },
  { p: 'To validate this, observe our own behaviour and that of those around us: as consumers, do we scan a product to establish authenticity before buying? When asked, the answer we found is that we rarely scan for authenticity. This suggests a simple change of design approach. Rather than focusing on the end consumer, address the source of the counterfeit sale — a dishonest retailer, distributor or wholesaler, henceforth called the “Thief Retailer”.' },
  { p: 'When designing a product, one could follow a design-to-cost approach, trimming down or upscaling features. Unlike product design, anti-counterfeiting technology design has to have a black or white outcome; no shades of grey are permissible. It is similar to leaving a house with four doors: is it prudent to lock three and leave one open, content that you are 75% secure? Indeed, we lock all the doors. You cannot lower the standard when the strategy is directed at a thief.' },
  { s: 'In selecting anti-counterfeiting technology, think of protection from the Thief Retailer, not convenience for the consumer. This has critical implications. A technology may require an app, which we know few people download, and may be rejected on consumer-focused thinking. That is a mistake when one thinks like a thief.' },

  { h: '2. Fear in the Thief Retailer as a means of prevention' },
  { p: 'Even when a brand provides a means of authentication, as consumers we rarely check. Thinking of the consumer as a defence against counterfeits is therefore a mistake. Instead, examine the psychology of the Thief Retailer. Would he sell fakes if he feared getting caught? No. Do most technologies prevalent in the market make a Thief Retailer fear? Also no, because with most of them he has an escape route: as long as he can feign ignorance and claim to be a victim of whoever he bought from, he gets away.' },
  { p: 'A real example. Theft is reported on a factory floor. The floor manager deploys a large number of cameras, with a notice pasted in bold below each one — “you are under camera surveillance”. Whether or not the cameras are functional, no more theft is reported. Why? Merely by instilling the fear of being caught red-handed. This is a real story narrated by a factory owner, where only a few cameras were working.' },
  { s: 'It is not necessary that the consumer checks authenticity; the threat that a consumer, retailer or brand inspector is able to check unambiguously is sufficient. If the technology can establish the complicity of the Thief Retailer with certainty, and can be used to obtain a conviction, it deters him even more. We believe this is a new approach to anti-counterfeiting.' },

  { h: '3. Can hidden features, scratch codes or specialised equipment protect consumer goods?' },
  { p: 'The answer is clearly no. None of these options allow the retailer to authenticate. If the Thief Retailer and consumers are excluded from the ability to authenticate, the seller of fakes has a ready excuse for not recognising a fake, and gets away as a “victim” rather than a thief. Only overt technology that can be authenticated by any retailer or consumer is proper technology.' },
  { s: 'The ability to authenticate must be accurate and available to anyone, anywhere, at any time. This also implies the security feature must be overt. In short, complete democratisation of the power and means to authenticate is required.' },

  { h: '4. Is web, SMS or WhatsApp based authentication reliable?' },
  { p: 'The pathway to preventing counterfeits is to instil the fear of getting caught. If a counterfeit product carries an equivalent fake or misdirected website (phishing or script spoofing), SMS or WhatsApp number, and that authentication is devised to always confirm genuineness, the Thief Retailer regains the ability to deny involvement — how could he have known the product was fake?' },
  { p: 'Therefore, if authentication involves the internet, it should always be through an app downloaded only from the Play Store or App Store. These apps prevent misdirection. Consumer-based thinking may regard an app download as a negative, but for protection of a product the thinking needs to be Thief-Retailer focused. Taking away deniability is what creates the fear, and that is only available through an app. The actual download and check by a consumer is not necessary; it is the threat that one of them might that creates the fear, and the seller does not know which consumer will.' },
  { s: 'Rely on an app on a mobile phone for authentication. Ease for a consumer who rarely checks is not a priority. The availability of the app works like the notice “you are under camera surveillance”. Web, SMS and WhatsApp are open to abuse, hence unreliable. The threat has to be reliable too.' },

  { h: '5. Can the technology be two-dimensional if a smartphone does the checking?' },
  { p: 'All two-dimensional overt features can be copied to the scale that a mobile phone camera sees. Any technology that uses phones in the hands of consumers has to be designed for the lowest camera standards, and for users with shakier hands; some focus and motion blur is common. That limits the size of the features used for authentication. If a provider uses very small features to prevent copying, the genuine product also struggles to authenticate. And if the features are large enough to be seen in a slightly blurred phone photo, copying that two-dimensional picture is easy — in some cases a mere photocopy will do. For more sophisticated designs, it is simple enough to take a professional picture of a genuine tag with a macro lens or microscope, and edit it until the print mimics the original.' },
  { s: 'The overt security features in a tag should always be three-dimensional.' },

  { h: '6. The role of advertising the technology on the product' },
  { p: 'It is important to advertise the technology available to ascertain genuineness. First, it means fake products without security features are not sold. Second, it creates fear in the mind of the Thief Retailer. Reaching consumers through advertising is normally tough and expensive, but here only the pretension of reaching the consumer is sufficient: ostensibly the target is the consumer, but we are targeting the Thief Retailer, who perceives a further risk of getting caught.' },
  { s: 'Based on scan reports, identify the regions where more counterfeits of a product are sold, and advertise in that region, so the Thief Retailer perceives a greater risk of app downloads and checks by consumers.' },

  { h: 'In conclusion: two criteria' },
  { p: '1. The authentication should be reliable and available to anyone, anywhere and at any time — implicitly meaning the Thief Retailer should also be able to authenticate, so that he cannot claim he did not know the product was fake. A corollary is that if a mobile phone is used, an app should be preferred over web, SMS or WhatsApp authentication, regardless of the number of app downloads.' },
  { p: '2. The physical tag attached to the product must be unclonable. Otherwise, however good the authentication, the response will be genuine even for a copied tag. Only tags made by nature — random features, not numbers, similar to a human fingerprint — can be unclonable. Any tag engineered by people can be made again and again, which violates the definition. Difficult-to-make tags, such as advanced holograms or 2D tags with hidden or copy-detection patterns, are often pushed as unclonable, which they are not. Unclonable tags are those even the manufacturer cannot make again. With a smartphone doing the checking, this means a three-dimensional tag with features too small for even a 3D printer — and 3D printers are far too slow for mass production.' },
  { p: 'On digital protection such as blockchain: any physical product has to carry a physical identifier that triggers the blockchain response. The blockchain may be very secure, but if the physical identifier is copied, it returns the same answer for genuine and fake alike. And if the physical tag is made unclonable, there is limited justification for using blockchain for authentication.' },
  { p: 'If either criterion is violated, the technology is no good. Measured against them, the table shows how most available technologies fail. Often a technology shows good results for a short period, only because counterfeiters take a few months to adapt. After that, the fakes are back and brands seek yet another technology. Rather than constantly changing technology, it is better to settle the strategy first and select the technology accordingly.' },
];

const ICON: Record<Kind, string> = {
  Comparison: '<path d="M12 4v16M7 9H3m4 6H3M21 9h-4m4 6h-4"/><rect x="3" y="7" width="4" height="10" rx="1"/><rect x="17" y="7" width="4" height="10" rx="1"/>',
  Blog: '<path d="M4 4h11l5 5v11H4z"/><path d="M15 4v5h5M8 13h8M8 17h5"/>',
  'Case study': '<path d="M5 4h14v16H7a2 2 0 0 1-2-2z"/><path d="M5 18a2 2 0 0 1 2-2h12"/><path d="M9 8h6"/>',
  'White paper': '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/><path d="M12 11v6m0 0-2.5-2.5M12 17l2.5-2.5"/>',
};
const TONE: Record<Kind, string> = { Comparison: 'k-cyan', Blog: 'k-green', 'Case study': 'k-apricot', 'White paper': 'k-sage' };

const Arrow = ({ back }: { back?: boolean }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d={back ? 'M15 6l-6 6 6 6' : 'M9 6l6 6-6 6'} />
  </svg>
);
const Tick = () => <svg viewBox="0 0 20 20" aria-hidden="true" className="kc-y"><path d="M4.5 10.4 8.2 14 15.5 6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const Cross = () => <svg viewBox="0 0 20 20" aria-hidden="true" className="kc-n"><path d="M6 6l8 8M14 6l-8 8" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>;

export default function Knowledge() {
  const rail = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState<[boolean, boolean]>([true, false]);
  const dlg = useRef<HTMLDialogElement>(null);
  const [view, setView] = useState<'table' | 'paper'>('table');

  useEffect(() => {
    const r = rail.current; if (!r) return;
    const on = () => setEdge([r.scrollLeft < 8, r.scrollLeft + r.clientWidth > r.scrollWidth - 8]);
    on();
    r.addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    return () => { r.removeEventListener('scroll', on); removeEventListener('resize', on); };
  }, []);

  const step = (dir: number) => { const r = rail.current; if (r) r.scrollBy({ left: dir * (r.clientWidth - 2 * parseFloat(getComputedStyle(r).paddingLeft)), behavior: 'smooth' }); };

  useEffect(() => {
    const open = () => { setView('table'); dlg.current?.showModal(); };
    window.addEventListener('checko:compare', open);
    return () => window.removeEventListener('checko:compare', open);
  }, []);

  return (
    <section className="knowledge" id="knowledge" aria-labelledby="knowledge-title">
      <div className="kc-head" data-sx="rise">
        <div>
          <h2 id="knowledge-title">From the <span className="hl">Knowledge Centre.</span></h2>
        </div>
        <div className="kc-top-actions">
          <a className="button secondary kc-visit" href="#contact">Visit Knowledge Centre<span aria-hidden="true">→</span></a>
          <div className="kc-ctrl">
            <button type="button" aria-label="Previous" disabled={edge[0]} onClick={() => step(-1)}><Arrow back /></button>
            <button type="button" aria-label="Next" disabled={edge[1]} onClick={() => step(1)}><Arrow /></button>
          </div>
        </div>
      </div>

      <div className="kc-rail" ref={rail} role="list">
        {ENTRIES.map((en, i) => {
          const inner = (
            <>
              <span className={`kc-poster ${TONE[en.kind]}${en.img ? ' has-img' : ''}${en.fit === 'contain' ? ' fit-in' : ''}`}>
                {en.img
                  ? <img src={en.img} alt="" loading="lazy" decoding="async" width={720} height={450} />
                  : <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: ICON[en.kind] }} />}
                <span className="kc-kind">{en.kind}</span>
                {en.sample && <span className="kc-sample">Sample</span>}
              </span>
              <span className="kc-meta">{en.tags.join(' · ')} · {en.read}</span>
              <h3>{en.title}</h3>
              <p>{en.body}</p>
              {en.opens && <span className="kc-open">Read in full <span aria-hidden="true">→</span></span>}
            </>
          );
          return (
            <div className="kc-item" role="listitem" key={en.title} style={{ ['--i' as string]: i }}>
              {en.opens
                ? <button type="button" className="kc-card kc-real" onClick={() => { setView('table'); dlg.current?.showModal(); }}>{inner}</button>
                : <span className="kc-card">{inner}</span>}
            </div>
          );
        })}
      </div>

      <dialog className="kc-dlg" ref={dlg} onClick={e => { if (e.target === dlg.current) dlg.current?.close(); }}>
        <div className="kc-dlg-in">
          <header>
            <h3>Eleven technologies, two questions each.</h3>
            <p className="kc-dlg-sub">Can the tag be cloned? And can anyone authenticate it, anywhere, at any time? A technology has to answer both.</p>
            <div className="kc-tabs" role="tablist" aria-label="How to read this">
              <button type="button" role="tab" aria-selected={view === 'table'} className={view === 'table' ? 'on' : ''} onClick={() => setView('table')}>The table</button>
              <button type="button" role="tab" aria-selected={view === 'paper'} className={view === 'paper' ? 'on' : ''} onClick={() => setView('paper')}>Read in full</button>
            </div>
            <button type="button" className="kc-close" aria-label="Close" onClick={() => dlg.current?.close()}>
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
            </button>
          </header>
          <div className="kc-table-wrap" hidden={view !== 'table'}>
            <table className="kc-table">
              <thead>
                <tr><th scope="col">Technology</th><th scope="col">Unclonable</th><th scope="col">Reliable authentication</th><th scope="col">Why</th></tr>
              </thead>
              <tbody>
                {ROWS.map(([name, uncl, auth, why]) => (
                  <tr key={name} className={uncl && auth ? 'win' : undefined}>
                    <th scope="row">{name}</th>
                    <td>{uncl ? <Tick /> : <Cross />}</td>
                    <td>{auth ? <Tick /> : <Cross />}</td>
                    <td>{why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="kc-paper" hidden={view !== 'paper'}>
            <article>
              <h4>Common pitfalls in selecting anti-counterfeiting technologies</h4>
              <p className="kc-by">Prof. Deepak · National Centre for Flexible Electronics, IIT Kanpur</p>
              {PAPER.map((b, i) => (
                b.h ? <h5 key={i}>{b.h}</h5>
                  : b.s ? <p key={i} className="kc-sugg"><b>Suggestion</b>{b.s}</p>
                    : <p key={i}>{b.p}</p>
              ))}
              <p className="kc-more"><button type="button" onClick={() => setView('table')}>See the technology table <span aria-hidden="true">→</span></button></p>
            </article>
          </div>
          <footer className="kc-dlg-foot">
            <p>From “Common pitfalls in selecting anti-counterfeiting technologies”, Prof. Deepak, National Centre for Flexible Electronics, IIT Kanpur.</p>
            <a className="button" href="#contact" onClick={() => dlg.current?.close()}>Talk to our team<span aria-hidden="true">→</span></a>
          </footer>
        </div>
      </dialog>
    </section>
  );
}
