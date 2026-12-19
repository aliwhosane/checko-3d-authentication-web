import type { Metadata } from 'next';
import { JetBrains_Mono } from 'next/font/google';
import SiteHeader from '../components/site-header';
import { SiteFooter } from '../components/sections';
import Reveal from '../components/reveal';
import ScrollFx from '../components/scroll-fx';
import SolutionsFx from './fx';
import Backdrop from '../components/backdrop';
import PageHero from '../components/page-hero';
import Hub from './hub';
import AuthShowcase from './auth-showcase';
import EngageShowcase from './engage-showcase';
import { SceneAuth, SceneEngage, SceneTrace, SceneInsights, Platform } from './scenes';
import '../about/about.css';
import '../about/about-cards.css';
import '../components/pagekit.css';
import './solutions.css';
import '../components/unify.css';

const jetbrains = JetBrains_Mono({ subsets: ['latin'], weight: ['500'], variable: '--font-years', display: 'swap' });

export const metadata: Metadata = {
  title: 'Solutions',
  description: 'One scan can do more than verify. Checko Authenticate, Engage, Trace and Insights, on one platform.',
  alternates: { canonical: '/solutions' },
};

/*
 * Copy: the "PAGE 03 · SERVICES / SOLUTIONS" sheet, with the accepted wording applied.
 * Removed as the sheet asks: the secondary CTA ("See a dashboard demo") and the enterprise-ready list.
 */
type Row = { id: string; n: string; name: string; q: string; theme: string; title: React.ReactNode; body: string[]; chips: string[]; scene: React.ReactNode; cap: string };
const ROWS: Row[] = [
  {
    id: 'authenticate', n: '01', name: 'Authenticate', q: 'Is it genuine?', theme: 'light',
    title: <>Let every customer check <span className="hl">what’s real.</span></>,
    body: ['Every product carries a Checko label with a unique signature that can’t be cloned. Customers, retailers and field teams scan it with the Checko app and get a clear “Genuine” or “Copy detected” result.'],
    chips: ['Copy-proof labels', 'Unclonable signature', 'Everyday smartphones', 'Instant result'],
    scene: <SceneAuth />, cap: 'Checko Authenticate',
  },
  {
    id: 'engage', n: '02', name: 'Engage', q: 'Talk to the buyer', theme: 'dark',
    title: <>Turn each scan into a <span className="hl">customer moment.</span></>,
    body: ['After the scan, your customer lands on your content: product information, demos, AR/VR experiences, and offers tailored to them. Register warranties digitally, run scan-to-win programmes, and build a first-party customer database, with consent.'],
    chips: ['Product information', 'Demos and AR/VR', 'Digital warranty', 'Scan-to-win'],
    scene: <SceneEngage />, cap: 'Checko Engage',
  },
  {
    id: 'trace', n: '03', name: 'Trace', q: 'Where did it go?', theme: 'sage',
    title: <>See where your <span className="hl">products go.</span></>,
    body: ['Follow each unit, carton and pallet from factory to distributor to shelf. Spot diversion and grey-market leaks early.'],
    chips: ['Unit-to-pallet linking', 'Handheld scanning', 'Chain of custody'],
    scene: <SceneTrace />, cap: 'Checko Trace',
  },
  {
    id: 'insights', n: '04', name: 'Insights', q: 'What does it mean?', theme: 'ink',
    title: <>Know where your products are, who is scanning them, and <span className="hl">where fakes appear.</span></>,
    body: [
      'Powered with intelligence to protect revenue, tighten distribution and make every market decision with real-world data.',
      'A dedicated dashboard shows genuine and suspect scans by city and region, with alerts when patterns look wrong.',
    ],
    chips: ['Interactive map', 'Anomaly alerts', 'Scheduled reports'],
    scene: <SceneInsights />, cap: 'Checko Insights',
  },
];

const JIC = [
  <path key="a" d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6z M9 12l2.2 2.2L15.5 10" />,
  <path key="b" d="M5 5h14v10H10l-4 4v-4H5z M9 9.5h6" />,
  <path key="c" d="M6 18a2 2 0 1 0 0-.01M18 6a2 2 0 1 0 0-.01M8 18h6a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h6" />,
  <path key="d" d="M5 19V9M12 19V5M19 19v-7" />,
];

export default function SolutionsPage() {
  return (
    <div className={`abp svp ${jetbrains.variable}`} id="top">
      <a className="skip-link" href="#svp-main">Skip to content</a>
      <Backdrop />
      <SiteHeader />
      <main id="svp-main">
        <PageHero
          id="svp-title" eyebrow="Solutions"
          lines={[{ text: 'One scan can do' }, { text: 'more than verify.', gold: true }]}
          lead="The same scan that proves a product is genuine can register warranties, reward customers, trace stock and map fakes."
          actions={[{ label: 'Book a demo', href: '/contact#demo' }]}
        />
        <section className="svp-flow" aria-label="One scan, four answers">
          <Hub />
        </section>
        <section className="svp-jumpsec">
          <nav className="svp-wrap svp-jumps" aria-label="The four solutions" data-rv-stagger>
            {ROWS.map((r, i) => (
              <a key={r.id} href={`#${r.id}`} className={`svp-jump j${i}`}>
                <small>{r.n}</small>
                <svg className="jic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{JIC[i]}</svg>
                <em className="jvert" aria-hidden="true">{r.name}</em>
                <div className="jin">
                <b>{r.name}</b>
                <span>{r.q}</span>
                <div className="jv" aria-hidden="true">
                  {i === 0 && <><img src="/assets/checko-label.webp" alt="" /><u /><u /><s>Genuine</s></>}
                  {i === 1 && <><u /><u /><u /></>}
                  {i === 2 && <><u /><u /><u /><s /></>}
                  {i === 3 && <><u /><u /><u /><u /><u /><svg viewBox="0 0 100 40" preserveAspectRatio="none"><path d="M4 32 C 18 30, 24 22, 38 24 S 60 30, 70 14 S 90 8, 96 6" /></svg><s /></>}
                </div>
                </div>
              </a>
            ))}
          </nav>
        </section>

        {/* The four solutions */}
        {ROWS.map((r, i) => (
          <section key={r.id} id={r.id} className={`svp-row ${r.theme}${i % 2 ? ' flip' : ''}`} aria-labelledby={`svp-${r.id}`}>
            <div className="svp-wrap svp-panel" data-n={r.n} data-sx={r.id === 'engage' ? undefined : 'rise'}>
              {r.id === 'authenticate' ? <AuthShowcase title={r.title} body={r.body[0]} chips={r.chips} /> : r.id === 'engage' ? <EngageShowcase title={r.title} body={r.body[0]} chips={r.chips} /> : (
              <div className="svp-row-in">
                <div className="svp-copy">
                  <span className="problem-pill" data-rv>{r.n} · {r.name}</span>
                  <h2 id={`svp-${r.id}`} data-rv>{r.title}</h2>
                  {r.body.map(t => <p key={t} className="svp-body" data-rv>{t}</p>)}
                  <ul className="svp-chips" data-rv-stagger>
                    {r.chips.map(c => <li key={c}>{c}</li>)}
                  </ul>
                </div>
                <div className="svp-drift">
                  <div className="svp-tkt" data-rv>
                    <div className="svp-tkt-a">{r.scene}</div>
                    <div className="svp-tkt-b"><b>{r.cap}</b></div>
                  </div>
                </div>
              </div>
              )}
            </div>
          </section>
        ))}

        {/* 5 · the platform */}
        <section className="svp-plat" aria-labelledby="svp-plat-title">
          <div className="svp-wrap">
            <span className="problem-pill" data-rv>One platform</span>
            <h2 id="svp-plat-title" data-rv>The platform behind the <span className="hl">four solutions.</span></h2>
            <div data-sx="rise"><Platform /></div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="abp-cta" aria-labelledby="svp-cta-title">
          <div className="abp-wrap" data-sx="zoom">
            <h2 id="svp-cta-title">Start with protection. Grow into insight.</h2>
            <div className="abp-actions">
              <a className="button abp-btn-light" href="/contact">Book a demo</a>
              <a className="button abp-btn-ghost" href="/#compare">Compare plans</a>
            </div>
          </div>
        </section>

        {/* Next-page band */}
        <a className="abp-next" href="/features">
          <span className="abp-wrap">
            <small>Next: Features</small>
            <b>Everything you need to protect each product.<span aria-hidden="true">→</span></b>
          </span>
        </a>
      </main>
      <SiteFooter base="/" />
      <Reveal />
      <ScrollFx />
      <SolutionsFx />
    </div>
  );
}
