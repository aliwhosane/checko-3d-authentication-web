import type { Metadata } from 'next';
import { JetBrains_Mono } from 'next/font/google';
import SiteHeader from '../components/site-header';
import { SiteFooter } from '../components/sections';
import Reveal from '../components/reveal';
import ScrollFx from '../components/scroll-fx';
import ScrollBar from './scroll-bar';
import Backdrop from '../components/backdrop';
import AboutHero from './about-hero';
import GuideStage from './guide-stage';
import Belief from './belief';
import TeamCards from './team-cards';
import { backers, principles, story, team } from './about-data';
import './about.css';
import './about-cards.css';

// years in the timeline echo the serial-number style of the label (UI note on the sheet)
const jetbrains = JetBrains_Mono({ subsets: ['latin'], weight: ['500'], variable: '--font-years', display: 'swap' });

export const metadata: Metadata = {
  title: 'About',
  description: 'Checko was born at IIT Kanpur’s National Centre for Flexible Electronics. Today it protects products across 10+ industries.',
  alternates: { canonical: '/about' },
  // draft: the story and team still need content from the Checko team. Remove this line when they are filled in.
  robots: { index: false, follow: true },
};

// the four backers from about-data.ts, each with a short mark and a plain one-line description
const BACKER_INFO: [string, string, string][] = [
  ['IITK', backers[0] ?? 'IIT Kanpur', 'Where the research began'],
  ['IESA', backers[1] ?? 'IESA', 'India Electronics & Semiconductor Association'],
  ['BIRAC', backers[2] ?? 'BIRAC BIG grant', 'Biotechnology Industry Research Assistance Council'],
  ['IUSSTF', backers[3] ?? 'IUSSTF', 'Indo-U.S. Science and Technology Forum'],
];

const Arrow = () => <span aria-hidden="true">→</span>;

export default function AboutPage() {
  return (
    <div className={`abp ${jetbrains.variable}`} id="top">
      <a className="skip-link" href="#abp-main">Skip to content</a>
      {/* the home page's own backdrop: ivory with drifting brand light, behind every section */}
      <Backdrop />
      <SiteHeader />
      {/* not id="main": globals.css makes every "#main > section" transparent for the home page's backdrop */}
      <main id="abp-main">
        {/* Hero */}
        <AboutHero />

        {/* 1 · Our belief */}
        <Belief />

        {/* 2 · Our story */}
        <section className="abp-sec abp-story" aria-labelledby="abp-story-title">
          <div className="abp-wrap abp-split abp-split-top">
            <div className="abp-tkt" data-rv>
              <div className="abp-tkt-a">
                <span className="problem-pill">Our story</span>
                <h2 id="abp-story-title">From one patent to <span className="hl">400 million</span> products.</h2>
                <p className="abp-company">A Transpacks Technologies company</p>
              </div>
              <div className="abp-tkt-b">
                <ol className="abp-timeline" data-rv-stagger>
                  {story.map(m => (
                    <li key={m.when + m.text}>
                      <span className="abp-year">{m.when}</span>
                      <span>{m.text}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
            <figure className="abp-photo" data-rv>
              <div className="abp-photo-slot has-img" data-sx="lift">
                <img src="/assets/voices/bg-auto-sm.webp" alt="A production line with finished trucks" loading="lazy" decoding="async" />
              </div>
            </figure>
          </div>
        </section>

        {/* 3 · What guides us */}
        <section className="abp-sec abp-guide" aria-labelledby="abp-guide-title">
          <div className="abp-wrap">
            <GuideStage items={principles} />
          </div>
        </section>

        {/* 4 · Backing and recognition */}
        <section className="abp-sec abp-backers" aria-labelledby="abp-backers-title">
          <div className="abp-wrap">
            <span className="problem-pill" data-rv>Backed by</span>
            <h2 id="abp-backers-title" data-rv>Built on research. <span className="hl">Recognised</span> by the industry.</h2>
            <div data-sx="rise">
            <ul className="abp-bk" data-rv-stagger>
              {BACKER_INFO.map(([mark, name, note], i) => (
                <li key={name} className="abp-tkt abp-bk-t" style={{ '--h': i } as React.CSSProperties}>
                  <div className="abp-tkt-a"><span className="abp-bk-mono">{mark}</span></div>
                  <div className="abp-tkt-b"><b>{name}</b><small>{note}</small></div>
                </li>
              ))}
            </ul>
            </div>
          </div>
        </section>

        {/* 5 · Team */}
        <section className="abp-sec abp-team" id="team" aria-labelledby="abp-team-title">
          <div className="abp-wrap">
            <span className="problem-pill" data-rv>The team</span>
            <h2 id="abp-team-title" data-rv>Meet the <span className="hl">people</span> behind Checko.</h2>
            <div data-sx="rise"><TeamCards leaders={team} /></div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="abp-cta" aria-labelledby="abp-cta-title">
          <div className="abp-wrap" data-sx="zoom">
            <h2 id="abp-cta-title">See what Checko can do for your brand.</h2>
            <div className="abp-actions">
              <a className="button abp-btn-light" href="/contact#demo">Book a demo</a>
              <a className="button abp-btn-ghost" href="/#solutions">Explore solutions</a>
            </div>
          </div>
        </section>

        {/* Next-page band */}
        <a className="abp-next" href="/#solutions">
          <span className="abp-wrap">
            <small>Next: Solutions</small>
            <b>One scan can do more than verify.<Arrow /></b>
          </span>
        </a>
      </main>
      <SiteFooter base="/" />
      <Reveal />
      <ScrollFx />
      <ScrollBar />
    </div>
  );
}
