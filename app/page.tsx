import SiteHeader from './components/site-header';
import Bot from './components/bot';
import CheckoProblemWhy from './components/checko-problem-why/CheckoProblemWhy';
import { Contact, Hero, SiteFooter } from './components/sections';
import Industries from './components/industries-shelf';
import Reveal from './components/reveal';
import ScrollFx from './components/scroll-fx';
import SmoothScroll from './components/smooth-scroll';
import Backdrop from './components/backdrop';
import Solutions from './components/solutions';
// import Compare from './components/compare'; // comparison section: kept in the repo, hidden on the home page
import CheckoHero from './components/checko-hero/CheckoHero';
import LabelFlight from './components/label-flight';
import InkTrail from './components/ink-trail';
import Tickets from './components/tickets';
import TrustBar, { LogoStrip } from './components/trust-bar';
import Shorts from './components/shorts';
import Testimonials from './components/testimonials';
import Knowledge from './components/knowledge';
import HomeFaq from './components/home-faq';

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Backdrop />
      <div className="site-shell" id="top">
        <SiteHeader />
        <main id="main">
          <CheckoHero />
          <LabelFlight />
          <Hero />
          <TrustBar />
          <CheckoProblemWhy />
          <Solutions />
          {/* <Compare /> is intentionally hidden on the home page */}
          <Industries />
          <Shorts />
          <Testimonials />
          <Knowledge />
          <HomeFaq />
          <Contact />
          <LogoStrip />
        </main>
        <SiteFooter />
        <Bot />
        <Reveal />
        <InkTrail />
        <Tickets />
        <ScrollFx />
        <SmoothScroll />
      </div>
    </>
  );
}
