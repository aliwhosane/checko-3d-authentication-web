import type { Metadata } from 'next';
import { JetBrains_Mono } from 'next/font/google';
import SiteHeader from '../components/site-header';
import { SiteFooter } from '../components/sections';
import Reveal from '../components/reveal';
import Backdrop from '../components/backdrop';
import PageHero from '../components/page-hero';
import Tabs, { type FGroup } from './tabs';
import '../about/about.css';
import '../about/about-cards.css';
import '../components/pagekit.css';
import './features.css';
import '../components/unify.css';

/** Mono face used for the numerals on this page. */
const jetbrains = JetBrains_Mono({ subsets: ['latin'], weight: ['500'], variable: '--font-years', display: 'swap' });

export const metadata: Metadata = {
  title: 'Features',
  description: 'Everything you need to protect each pack: copy-resistant labels, a free verification app and a practical platform, designed to work together.',
  alternates: { canonical: '/features' },
};

/* Copy: the "PAGE 04 · FEATURES" sheet, using the "Done" column wording where there is one. */
const LABEL = [
  'Unclonable 3D pattern on every label, tactile by nature and easy to tell apart by touch',
  'Unique serial number linked to that exact pattern',
  'Labels, tags, tapes and seals',
  'Multiple substrate options (paper, film or plastic) for different operational needs: tamper-evident, heat resistant, tear resistant and more',
  'Tested successfully on high speed automatic application lines',
  'Applied by hand or semi-automatically on the line you already run',
];
const FORMATS = [
  { n: 'Checko Taffeta', t: 'For apparel', d: 'A woven-style label that carries the unclonable pattern into garments.' },
  { n: 'Checko WAT', t: 'Water Activated Tape', d: 'Seals cartons and shows pilferage, with the pattern on the tape itself. Built for FMCG.' },
  { n: 'Checko IML', t: 'In-Mould Labels', d: 'Moulded into the pack for paint and lubricant containers.' },
];
const APP = [
  'Free to download for anyone',
  'Works with a standard 5MP smartphone camera',
  'Results in seconds',
  'A robust algorithm that tells a real 3D pattern from a 2D fake, so photocopies and high-resolution reprints fail the check',
  'Available in multiple languages',
  'No login needed to verify',
  'Report a suspected fake directly from the app',
  'Seamless integration with your own customer app',
];
const PLAT = [
  'Generate and activate codes per purchase order',
  'Bulk upload via Excel or CSV',
  'Warranty and loyalty modules',
  'Track and trace',
  'Analytics and alerts',
  'Scheduled reports and exports',
];
const SEC = [
  'A physical 3D pattern that cannot be reproduced by printing',
  'Every serial number tied to one pattern only',
  'Customer data collected with consent',
  'Reports and exports on a schedule you set',
];
/* '1' = yes, '0' = no, '~' = partly. Text is for screen readers and a short caption. */
const CMP: { row: string; v: [string, string][] }[] = [
  { row: 'Hard to copy: a physical 3D pattern cannot be reproduced by printing', v: [['0', 'Can be replicated'], ['0', 'Copied by printing'], ['~', 'Tags can be cloned'], ['1', 'Cannot be printed']] },
  { row: 'Easy to verify: any everyday smartphone, no special reader', v: [['~', 'Needs a trained eye'], ['1', 'Any phone'], ['~', 'NFC phones or a reader'], ['1', 'Any phone']] },
  { row: 'More than security: warranty, rewards, traceability and analytics on the same scan', v: [['0', 'Security only'], ['~', 'Links only'], ['~', 'Needs added systems'], ['1', 'All on one scan']] },
];
/** Comparison table columns; the last one is Checko. */
const COLS = ['Hologram', 'QR code', 'RFID / NFC', 'Checko'];

/** The four chapters shown by <Tabs>: label, app, platform, security. */
const GROUP_DATA: FGroup[] = [
  {
    id: 'label', n: '01', name: 'The label', who: 'Packaging',
    title: <>A fingerprint for <span className="hl">every pack format.</span></>,
    intro: 'Labels, tags, tapes and seals, all carrying a pattern that forms naturally and can never be made twice.',
    items: LABEL,
    pills: FORMATS.map(f => ({ n: f.n, t: f.t })),
  },
  {
    id: 'app', n: '02', name: 'The app', who: 'Customers',
    title: <>Verification that <span className="hl">anyone can use.</span></>,
    intro: 'A real 3D pattern and a flat copy look alike to the eye. The algorithm tells them apart in seconds.',
    items: APP,
  },
  {
    id: 'platform', n: '03', name: 'The platform', who: 'Marketing and ops',
    title: <>Everyday control, <span className="hl">on one platform.</span></>,
    intro: 'From the purchase order to the report in your inbox, the work stays in one place.',
    items: PLAT,
  },
  {
    id: 'security', n: '04', name: 'Security', who: 'IT',
    title: <>Designed with <span className="hl">security in mind.</span></>,
    intro: 'Protection starts in the label and carries through to how the data is handled.',
    items: SEC,
  },
];

function Mark({ k }: { k: string }) {
  return <i className={`mk m${k === '1' ? 'y' : k === '0' ? 'n' : 'p'}`} aria-hidden="true">{k === '1' ? '✓' : k === '0' ? '×' : '–'}</i>;
}

/** /features: hero, the four animated chapters, the comparison table and the closing call to action. */
export default function FeaturesPage() {
  return (
    <div className={`abp ft ${jetbrains.variable}`} id="top">
      <a className="skip-link" href="#ft-main">Skip to content</a>
      <Backdrop />
      <SiteHeader />
      <main id="ft-main">
        <PageHero
          id="ft-title" eyebrow="Features"
          lines={[{ text: 'Everything you need to' }, { text: 'protect each pack.', gold: true }]}
          lead="Physical unclonability and digital protection in one label: a naturally formed, unique 3D pattern, read by an AI/ML algorithm so anyone can authenticate a product, anywhere, anytime."
          actions={[{ label: 'Book a demo', href: '/contact#demo' }, { label: 'Order a sample kit', href: '/contact#samples', ghost: true }]}
        />

        <Tabs groups={GROUP_DATA} />

        <section className="ft-cmp" id="compare" aria-labelledby="ft-cmp-title">
          <div className="abp-wrap">
            <span className="problem-pill" data-rv>05 · How Checko compares</span>
            <h2 id="ft-cmp-title" data-rv>Why did the top brands <span className="hl">choose Checko?</span></h2>
            <div className="ft-tbl" data-rv>
              <table>
                <thead>
                  <tr><th scope="col"><span className="sr">Feature</span></th>{COLS.map((c, i) => <th key={c} scope="col" className={i === 3 ? 'cx edge-t' : ''}>{c}</th>)}</tr>
                </thead>
                <tbody>
                  {CMP.map((r, ri) => (
                    <tr key={r.row}>
                      <th scope="row">{r.row}</th>
                      {r.v.map(([k, t], i) => (
                        <td key={i} className={i === 3 ? `cx${ri === CMP.length - 1 ? ' edge-b' : ''}` : ''}><Mark k={k} /><span>{t}</span></td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="abp-cta" aria-labelledby="ft-cta-title">
          <div className="abp-wrap">
            <h2 id="ft-cta-title" data-rv>See the features working together.</h2>
            <div className="abp-actions" data-rv>
              <a className="button abp-btn-light" href="/contact#demo">Book a demo</a>
              <a className="button abp-btn-ghost" href="/contact#samples">Book sample labels</a>
            </div>
          </div>
        </section>

        <a className="abp-next" href="/how-it-works">
          <span className="abp-wrap">
            <small>Next: How It Works</small>
            <b>Born random. Built to be unique.<span aria-hidden="true">→</span></b>
          </span>
        </a>
      </main>
      <SiteFooter base="/" />
      <Reveal />
    </div>
  );
}
