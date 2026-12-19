import type { Metadata } from 'next';
import { JetBrains_Mono } from 'next/font/google';
import SiteHeader from '../components/site-header';
import { SiteFooter } from '../components/sections';
import Reveal from '../components/reveal';
import Backdrop from '../components/backdrop';
import PageHero from '../components/page-hero';
import Explorer from './explorer';
import HeroScan from './hero-scan';
import Uses from './uses';
import '../about/about.css';
import '../about/about-cards.css';
import '../components/pagekit.css';
import './ix.css';
import '../components/unify.css';

const jetbrains = JetBrains_Mono({ subsets: ['latin'], weight: ['500'], variable: '--font-years', display: 'swap' });

export const metadata: Metadata = {
  title: 'Industries and use cases',
  description: 'Made for categories where fakes do real damage. Lubricants, agrochemicals, automotive, electricals, pharma, excise, FMCG, apparel, documents and e-commerce.',
  alternates: { canonical: '/industries' },
};

/* Stories: Havells and Chambal use the challenge and fit from the sheet. Headline results are left out until the Checko team confirms them. */
const STORIES = [
  { brand: 'Havells', logo: 'havells.png', img: 'elec', tag: 'Electricals', challenge: 'Fake wires and switches cause fires.', did: 'Authentication plus digital warranty.' },
  { brand: 'Chambal', logo: 'chambal.png', img: 'agro', tag: 'Agrochemicals & seeds', challenge: 'Fake inputs destroy crops and farmer incomes.', did: 'Local-language scans, territory checks and farmer loyalty.' },
];
/** Pack formats the label can be applied to (shown as a row of chips). */
const PACKS = ['Bottle caps', 'Cartons', 'Woven tags', 'Seals', 'Bags', 'Tapes', 'Certificates', 'Parcels', 'Labels', 'Swing tags'];

/** /industries: hero, sector explorer, customer stories and pack formats. */
export default function IndustriesPage() {
  return (
    <div className={`abp ix ${jetbrains.variable}`} id="top">
      <a className="skip-link" href="#ix-main">Skip to content</a>
      <Backdrop />
      <SiteHeader />
      <main id="ix-main">
        <PageHero split
          id="ix-title" eyebrow="Industries and use cases"
          lines={[{ text: 'Made for categories where' }, { text: 'fakes do real damage.', gold: true }]}
          lead="When a fake fails, real people pay: farmers, drivers, patients. That’s where we start."
          actions={[{ label: 'Talk to our team', href: '/contact' }, { label: 'Book a demo', href: '/contact#demo', ghost: true }]}
        >
          <HeroScan />
        </PageHero>

        <Explorer>
          <span className="problem-pill" data-rv>Find your industry</span>
          <h2 id="ix-s1" data-rv>Pick your <span className="hl">industry.</span></h2>
          <p className="ix-sub" data-rv>You will see the risk it faces, how Checko helps, and who already trusts it.</p>
        </Explorer>

        <section className="ix-use-sec" aria-labelledby="ix-s2">
          <div className="abp-wrap">
            <span className="problem-pill" data-rv>Common use cases</span>
            <h2 id="ix-s2" data-rv>How teams <span className="hl">use Checko.</span></h2>
            <Uses />
          </div>
        </section>

        <section className="ix-stories" aria-labelledby="ix-s3">
          <div className="abp-wrap">
            <span className="problem-pill" data-rv>Stories from the field</span>
            <h2 id="ix-s3" data-rv>Real brands. <span className="hl">Practical results.</span></h2>
            <div className="ixst" data-rv-stagger>
              {STORIES.map((s, i) => (
                <article key={s.brand} className={`ixst-card${i % 2 ? ' flip' : ''}`}>
                  <div className="ixst-ph"><img src={`/assets/ind2/${s.img}.webp`} alt="" loading="lazy" /><span>{s.tag}</span></div>
                  <div className="ixst-body">
                    <img className="logo" src={`/assets/logos/${s.logo}`} alt={s.brand} loading="lazy" />
                    <small>The challenge</small>
                    <h3>{s.challenge}</h3>
                    <div className="arrow" aria-hidden="true"><i /><svg viewBox="0 0 24 24"><path d="M12 5v14m0 0-5-5m5 5 5-5" /></svg></div>
                    <small className="g">What Checko did</small>
                    <p>{s.did}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="ix-not" aria-labelledby="ix-s4">
          <div className="abp-wrap ix-not-in">
            <div>
              <span className="problem-pill" data-rv>Not listed?</span>
              <h2 id="ix-s4" data-rv>Don’t see your <span className="hl">industry?</span></h2>
              <p className="ix-lead" data-rv>If your product can be copied, it can carry a Checko fingerprint. Tell us what you make and we’ll show you how it fits.</p>
              <div className="abp-actions" data-rv><a className="button" href="/contact">Tell us what you make</a></div>
            </div>
            <div className="ix-belt" aria-hidden="true"><div className="run">{[...PACKS, ...PACKS].map((p, i) => <span key={i}><i />{p}</span>)}</div></div>
          </div>
        </section>

        <section className="abp-cta" aria-labelledby="ix-cta">
          <div className="abp-wrap">
            <h2 id="ix-cta" data-rv>Let us help you protect your brand.</h2>
            <div className="abp-actions" data-rv>
              <a className="button abp-btn-light" href="/contact">Talk to our team</a>
              <a className="button abp-btn-ghost" href="/contact#demo">Book a demo</a>
            </div>
          </div>
        </section>

        <a className="abp-next" href="/#compare">
          <span className="abp-wrap">
            <small>Next: Pricing / Plans</small>
            <b>Plans that can grow with you.<span aria-hidden="true">→</span></b>
          </span>
        </a>
      </main>
      <SiteFooter base="/" />
      <Reveal />
    </div>
  );
}
