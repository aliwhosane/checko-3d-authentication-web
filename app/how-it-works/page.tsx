import type { Metadata } from 'next';
import { JetBrains_Mono } from 'next/font/google';
import SiteHeader from '../components/site-header';
import { SiteFooter } from '../components/sections';
import Reveal from '../components/reveal';
import Backdrop from '../components/backdrop';
import PageHero from '../components/page-hero';
import { Copier } from './macro';
import Idea from './idea';
import HwHero from './hero';
import Journey from './journey';
import Exploded from './exploded';
import '../about/about.css';
import '../about/about-cards.css';
import '../components/pagekit.css';
import './how.css';

const jetbrains = JetBrains_Mono({ subsets: ['latin'], weight: ['500'], variable: '--font-years', display: 'swap' });

export const metadata: Metadata = {
  title: 'How It Works',
  description: 'Every Checko label forms its own raised 3D pattern as it is printed. No two are ever the same. See how it works and why it cannot be copied.',
  alternates: { canonical: '/how-it-works' },
};

/* Copy: the "PAGE 05 · HOW IT WORKS" sheet, accepted wording. Patents appear only as "Patented in India & US". */
const PHASES = [
  { n: '01', t: 'Discovery', d: 'We learn about your products, risks and packaging.' },
  { n: '02', t: 'Samples and pilot', d: 'Test labels on your line and in the market.' },
  { n: '03', t: 'Set-up', d: 'We configure codes, the app experience and your dashboard.' },
  { n: '04', t: 'Roll-out', d: 'Scale across products and markets, with ongoing support.' },
];
const FAQ = [
  ['Do customers need special hardware?', 'No. Any everyday smartphone with the free Checko app.'],
  ['Will it slow down our packing line?', 'No. Labels can be applied by hand, semi-automatically or fully automatically.'],
  ['Can a high-quality copy pass?', 'Copies lack the physical depth of the original, so they fail the check.'],
  ['What if someone copies the serial number?', 'The serial only works with its own 3D pattern; a copied number on its own will not verify.'],
];

export default function HowItWorksPage() {
  return (
    <div className={`abp hw ${jetbrains.variable}`} id="top">
      <a className="skip-link" href="#hw-main">Skip to content</a>
      <Backdrop />
      <SiteHeader />
      <main id="hw-main">
        <PageHero split
          id="hw-title" eyebrow="How it works"
          lines={[{ text: 'Born random.' }, { text: 'Built to be unique.', gold: true }]}
          lead="Every Checko label forms its own raised 3D pattern as it’s printed. No two are ever the same."
          actions={[{ label: 'Book a demo', href: '/contact#demo' }, { label: 'Download the whitepaper', href: '/#knowledge', ghost: true }]}
        ><HwHero /></PageHero>

        {/* 1 · three simple steps (pinned) */}
        <Journey />

        {/* 2 · three layers (pinned, exploded) */}
        <Exploded />

        {/* 3 · a familiar idea */}
        <section className="pk-sec" aria-labelledby="hw-s3">
          <div className="abp-wrap hw-two">
            <div>
              <span className="problem-pill" data-rv>A familiar idea</span>
              <h2 id="hw-s3" data-rv>Aadhaar for people. <span className="hl">Checko for products.</span></h2>
              <p className="pk-sub" data-rv>An identity you already trust, applied to every pack.</p>
            </div>
            <div className="abp-tkt" data-rv>
              <div className="abp-tkt-a hw-idea-a"><Idea /></div>
              <div className="abp-tkt-b"><b className="hw-line">One identity per person. One fingerprint per pack.</b></div>
            </div>
          </div>
        </section>

        {/* 4 · why it cannot be copied */}
        <section className="pk-sec" aria-labelledby="hw-s4">
          <div className="abp-wrap">
            <span className="problem-pill" data-rv>Why it cannot be copied</span>
            <h2 id="hw-s4" data-rv>Protected by physics, <span className="hl">and backed by patents.</span></h2>
            <p className="pk-sub" data-rv>The pattern is created by a random physical process, so not even Checko can recreate it. A photocopy or high-resolution reprint is flat. It fails the depth check.</p>
            <div className="hw-pat" data-rv><span>Patented in</span><b>India</b><b>US</b></div>
            <div data-rv><Copier /></div>
          </div>
        </section>

        {/* 5 · getting started */}
        <section className="pk-sec" aria-labelledby="hw-s5">
          <div className="abp-wrap">
            <span className="problem-pill" data-rv>Getting started</span>
            <h2 id="hw-s5" data-rv>From first call to <span className="hl">first scan.</span></h2>
            <div className="pk-grid c4" data-rv-stagger>
              {PHASES.map(p => (
                <article key={p.n} className="abp-tkt pk-t">
                  <div className="abp-tkt-a"><span className="hw-num">{p.n}</span></div>
                  <div className="abp-tkt-b"><b>{p.t}</b><p>{p.d}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 6 · questions */}
        <section className="pk-sec" id="faq" aria-labelledby="hw-s6">
          <div className="abp-wrap">
            <span className="problem-pill" data-rv>Questions, answered</span>
            <h2 id="hw-s6" data-rv>Common questions, <span className="hl">answered simply.</span></h2>
            <div className="hw-qa" data-rv-stagger>
              {FAQ.map(([q, a], i) => (<details key={q} open={i === 0}><summary>{q}<i aria-hidden="true" /></summary><p>{a}</p></details>))}
            </div>
          </div>
        </section>

        <section className="abp-cta" aria-labelledby="hw-cta">
          <div className="abp-wrap">
            <h2 id="hw-cta" data-rv>Seeing is believing. Try copying it.</h2>
            <div className="abp-actions" data-rv>
              <a className="button abp-btn-light" href="/contact#samples">Book sample labels</a>
              <a className="button abp-btn-ghost" href="/contact#demo">Book a demo</a>
            </div>
          </div>
        </section>
        <a className="abp-next" href="/industries">
          <span className="abp-wrap"><small>Next: Industries / Use Cases</small><b>Made for categories where fakes do real damage.<span aria-hidden="true">→</span></b></span>
        </a>
      </main>
      <SiteFooter base="/" />
      <Reveal />
    </div>
  );
}
