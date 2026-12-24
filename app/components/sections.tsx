/**
 * Home page sections that are plain markup: Hero, Contact and the site footer.
 */
import ScanDemo from './scan-demo';
import ContactForm from './contact-form';
import { Rise } from './motion';
import Newsletter from './newsletter';
import { Words } from './scroll-fx';

const Tick = () => (
  <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 12 4.5 4.5L19 7" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
);

/** Opening block: headline, short pitch, calls to action and the live scan demo. */
export function Hero() {
  return (
    <section id="verify" className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h2 id="hero-title" className="reveal" style={{ '--i': 1 } as React.CSSProperties}>
          One scan.<br /> Zero <span className="hl">doubt.</span>
        </h2>
        <p className="intro-text reveal" style={{ '--i': 2 } as React.CSSProperties}>
          <Words>Every Checko label carries a naturally formed random unclonable 3D pattern as unique as a fingerprint. Verify it instantly. Use every scan to connect, engage, support and understand your customers.</Words>
        </p>
        <div className="actions reveal" style={{ '--i': 3 } as React.CSSProperties}>
          <a className="button" href="#contact">Book a demo</a>
          <a className="button secondary" href="#samples">Book sample labels</a>
        </div>
        <p className="assurance reveal" style={{ '--i': 4 } as React.CSSProperties}>
          <svg className="assurance-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="6.5" y="2.5" width="11" height="19" rx="2.5" /><path d="M10.5 18.5h3" /></svg>
          Works with any smartphone, in any light. No special hardware.
        </p>
        <p className="stores reveal" style={{ '--i': 5 } as React.CSSProperties}>
          <span>Available on</span>
          <a className="store" href="#contact" aria-label="Get it on Google Play"><img src="/assets/google-play.svg" alt="Get it on Google Play" width={180} height={53} loading="lazy" /></a>
          <a className="store" href="#contact" aria-label="Download on the App Store"><img src="/assets/app-store.svg" alt="Download on the App Store" width={135} height={40} loading="lazy" /></a>
        </p>
      </div>
      <div className="hero-visual reveal" style={{ '--i': 2 } as React.CSSProperties}>
        <div data-sx="zoom"><ScanDemo /></div>
      </div>
    </section>
  );
}

/** Contact block: copy on the left, the enquiry form on the right. */
export function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <span id="samples" className="anchor" aria-hidden="true" />
      <div className="contact-copy" data-sx="rise">
        <h2 id="contact-title">Still need <span className="hl">more convincing&hellip;</span></h2>
        <p><Words>Book a demo, book sample labels to try on your own packaging, or get pricing for your volumes. Pricing depends on your product, label volume and integration needs.</Words></p>
        <ul className="contact-points">
          <li><Tick />A walkthrough built around your category</li>
          <li><Tick />Sample labels to test on your packaging</li>
          <li><Tick />A quote based on your business requirements.</li>
        </ul>
      </div>
      <ContactForm />
    </section>
  );
}

const FT_COLS: [string, [string, string][]][] = [
  ['Solutions', [['Checko Authenticate', '/solutions#authenticate'], ['Checko Engage', '/solutions#engage'], ['Checko Trace', '/solutions#trace'], ['Checko Insights', '/solutions#insights'], ['Packaging and labels', '/features'], ['Features', '/features']]],
  ['Industries', [['FMCG and staples', '/industries#fmcg'], ['Pharma', '/industries#pharma'], ['Apparel and textile', '/industries#apparel'], ['Automotive and lubricants', '/industries#automotive'], ['Agriculture', '/industries#agro'], ['All industries', '/industries']]],
  ['Technology', [['How it works', '/how-it-works'], ['Features', '/features'], ['Comparison', '#knowledge']]],
  ['Company', [['About Checko', '/about'], ['The problem we solve', '#problem'], ['Contact us', '/contact'], ['Careers', '/contact'], ['Events', '/contact'], ['Press and media', '/contact']]],
  ['Resources', [['Watch the shorts', '#watch'], ['Case studies', '#contact'], ['Knowledge centre', '#contact'], ['White papers', '#contact'], ['FAQ', '/how-it-works#faq'], ['Book a demo', '/contact'], ['Book sample labels', '/contact#samples']]],
];

const FT_SOCIAL: [string, string, string][] = [
  ['LinkedIn', '#contact', 'M4.98 3.5A2.5 2.5 0 1 1 0 3.5a2.5 2.5 0 0 1 4.98 0zM.2 8.1h4.56V24H.2zM8.34 8.1h4.37v2.17h.06c.61-1.15 2.1-2.37 4.32-2.37 4.62 0 5.48 3.04 5.48 7v9.1h-4.56v-8.07c0-1.92-.04-4.4-2.68-4.4-2.68 0-3.09 2.1-3.09 4.26V24H8.34z'],
  ['YouTube', '#watch', 'M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6z'],
  ['X', '#contact', 'M18.24 2h3.3l-7.2 8.23L22.84 22h-6.63l-5.2-6.79L5.06 22H1.75l7.7-8.8L1.16 2h6.8l4.7 6.21zm-1.16 18h1.83L7.01 3.88H5.05z'],
];

/** Site footer: navigation, contact details and the newsletter signup. */
// base="/" on inner pages, so "#section" links lead back to the home page's sections
export function SiteFooter({ base = '' }: { base?: string }) {
  const h = (href: string) => (href.startsWith('#') && href !== '#top' ? base + href : href);
  return (
    <footer className="footer">
      <div className="ft-inner">
        <div className="ft-top" data-sx="rise">
          <div className="ft-brand">
            <img className="logo" src="/assets/checko.svg" alt="Checko" width={479} height={139} loading="lazy" />
            <p className="ft-tag">The fingerprint of things.</p>
            <p className="ft-blurb">Every product gets a physical identity that can’t be copied, and anyone can check it with a phone.</p>
            <div className="ft-apps">
              <a href={h('#contact')} aria-label="Get Checko on Google Play"><img src="/assets/google-play.svg" alt="" width={135} height={40} loading="lazy" /></a>
              <a href={h('#contact')} aria-label="Download Checko on the App Store"><img src="/assets/app-store.svg" alt="" width={120} height={40} loading="lazy" /></a>
            </div>
            <ul className="ft-badges">
              <li>Patented in India &amp; US</li>
              <li>Born at IIT Kanpur</li>
            </ul>
            <Newsletter />
          </div>

          <nav className="ft-cols" aria-label="Footer">
            {FT_COLS.map(([head, links]) => (
              <Rise className="ft-col" key={head} y={16} solo delay={0}>
                <h3>{head}</h3>
                <ul>{links.map(([t, href]) => <li key={t}><a href={h(href)}>{t}</a></li>)}</ul>
              </Rise>
            ))}
          </nav>
        </div>

        <div className="ft-bottom">
          <p className="ft-legal">© {new Date().getFullYear()} Checko. Born at IIT Kanpur.</p>
          <nav className="ft-mini" aria-label="Legal">
            <a href={h('#contact')}>Privacy</a><a href={h('#contact')}>Terms</a><a href={h('#contact')}>Security</a>
          </nav>
          <div className="ft-social">
            <a className="ft-top-link" href="#top" aria-label="Back to top">
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
            </a>
            {FT_SOCIAL.map(([name, href, d]) => (
              <a key={name} href={h(href)} aria-label={name}><svg viewBox="0 0 24 24" aria-hidden="true"><path d={d} fill="currentColor" /></svg></a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
