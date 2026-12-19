import type { Metadata } from 'next';
import { JetBrains_Mono } from 'next/font/google';
import SiteHeader from '../components/site-header';
import { SiteFooter } from '../components/sections';
import Reveal from '../components/reveal';
import Backdrop from '../components/backdrop';
import PageHero from '../components/page-hero';
import Kit from './kit';
import ContactTabs from './form';
import '../about/about.css';
import '../about/about-cards.css';
import '../components/pagekit.css';
import './ct.css';
import '../components/unify.css';

const jetbrains = JetBrains_Mono({ subsets: ['latin'], weight: ['500'], variable: '--font-years', display: 'swap' });

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Try copying it. Book sample labels, book a demo or verify a product with the Checko app.',
  alternates: { canonical: '/contact' },
};

/* Copy: the "PAGE 08 · CONTACT / GET STARTED" sheet. Email is contact@checko.ai as noted there.
   The "Verify safely" block stays off this page, as the sheet's note asks (it belongs on a download page). */

export default function ContactPage() {
  return (
    <div className={`abp ct ${jetbrains.variable}`} id="top">
      <a className="skip-link" href="#ct-main">Skip to content</a>
      <Backdrop />
      <SiteHeader />
      <main id="ct-main">
        <PageHero split
          id="ct-title" eyebrow="Contact and get started"
          lines={[{ text: 'Try copying it.', gold: true }]}
          lead="Book sample labels. Photocopy them, scan both labels, and see what happens."
          actions={[{ label: 'Book a demo', href: '#demo' }, { label: 'Book sample labels', href: '#samples', ghost: true }]}
        >
          <Kit />
        </PageHero>

        <section className="ct-start" aria-labelledby="ct-s1">
          <span id="demo" className="ct-anchor" /><span id="samples" className="ct-anchor" /><span id="verify" className="ct-anchor" />
          <div className="abp-wrap">
            <span className="problem-pill" data-rv>Get started</span>
            <h2 id="ct-s1" data-rv>What would you <span className="hl">like to do?</span></h2>
            <div data-rv><ContactTabs /></div>
          </div>
        </section>

        <section className="abp-cta" aria-labelledby="ct-cta">
          <div className="abp-wrap">
            <h2 id="ct-cta" data-rv>Every product deserves its own fingerprint. Let us start with yours.</h2>
            <div className="abp-actions" data-rv><a className="button abp-btn-light" href="#demo">Book a demo</a></div>
          </div>
        </section>

        <a className="abp-next" href="/">
          <span className="abp-wrap">
            <small>Back to the beginning: Home</small>
            <b>Every product deserves its own fingerprint.<span aria-hidden="true">→</span></b>
          </span>
        </a>
      </main>
      <SiteFooter base="/" />
      <Reveal />
    </div>
  );
}
