'use client';
import { useCallback, useRef, useState } from 'react';
import './industries-shelf.css';

/** Which of the client's two copy versions to show ('v1' or 'v2'); an empty V2 field falls back to V1. */
const VERSION: 'v1' | 'v2' = 'v2';

/** One industry on the shelf: `k` image key, `s` short name, `n` full name, `w` who it protects,
 *  `h1`/`h2` the headline (V1/V2), `b1`/`b2` the description (V1/V2), `u` use-case keys (see LABEL), `a` image alt text. */
type D = { k: string; s: string; n: string; w: string; h1: string; h2: string; b1: string; b2: string; u: string[]; a: string };
const DATA: D[] = [
    { k: 'auto', s: 'Automotive', n: 'Automotive', w: 'Protects drivers and workshops',
      h1: "When Counterfeit Parts Fail, Lives and Reputations Pay.", h2: "The smallest counterfeit part can create the biggest problems.",
      b1: "Protecting every part, securing every ride with verifiable product authentication.", b2: "Follow every component beyond the factory, with aftermarket visibility and warranty registration built in.",
      u: ['auth', 'trace', 'warranty', 'engage'], a: 'Brake disc rotor and its box carrying Checko labels' },
    { k: 'lub', s: 'Lubricants', n: 'Lubricants', w: 'Protects workshops and drivers',
      h1: "One wrong pour can cost an engine its performance.", h2: "",
      b1: "Let mechanics, dealers and vehicle owners verify engine oils and lubricants before they go into a vehicle.", b2: "Track lubricant packs through distribution and reward mechanics and dealers for choosing genuine products.",
      u: ['auth', 'trace', 'loyal'], a: 'Engine oil can carrying a Checko label' },
    { k: 'apparel', s: 'Apparel', n: 'Apparel & textile', w: 'Protects shoppers',
      h1: "Let Every Original Fabric Tell Its Story.", h2: "When imitation becomes indistinguishable, originality pays the price.",
      b1: "Let every label tell the story of the garment, its origin and the brand behind it.", b2: "",
      u: ['auth', 'engage'], a: 'Folded polo shirt with a Checko swing tag' },
    { k: 'fmcg', s: 'FMCG', n: 'FMCG', w: 'Protects everyday shoppers',
      h1: "Every genuine purchase leads to a life protected.", h2: "The most familiar products can hide the least familiar fakes.",
      b1: "Let consumers, retailers and distributors verify products, protect public health and keep unsafe counterfeits out of circulation.", b2: "Turn every pack into a point of verification, a loyalty touchpoint and another reason for shoppers to come back.",
      u: ['auth', 'trace', 'geo', 'loyal', 'engage'], a: 'Whole wheat atta pack carrying a Checko label' },
    { k: 'pharma', s: 'Pharma', n: 'Pharma', w: 'Protects patients',
      h1: "Protecting the integrity of every dose.", h2: "A medicine is only as trustworthy as what's inside it.",
      b1: "Enable patients, pharmacists and healthcare professionals to verify medicines at the pack level, protecting confidence in every dose.", b2: "Put medicine provenance, batch visibility and product information within reach of every patient.",
      u: ['auth', 'trace', 'geo', 'engage'], a: 'Pain relief tablet box carrying a Checko label' },
    { k: 'nutra', s: 'Supplements', n: 'Nutraceuticals & supplements', w: 'Protects health-conscious buyers',
      h1: "Your Wellness Deserves More Than Promises.", h2: "What's promised on the pack must match what's inside.",
      b1: "Help consumers verify supplements, explore product information and make more informed choices about what goes into their body.", b2: "Bring greater transparency to every supplement, from product origin to the consumer's daily routine.",
      u: ['auth', 'trace', 'engage'], a: 'Protein powder tub and multivitamin bottle carrying Checko labels' },
    { k: 'spirits', s: 'Spirits', n: 'Spirits & alcohol', w: 'Protects drinkers and bars',
      h1: "Every Bottle Verified. Every Sip Trusted.", h2: "The label may look familiar. The liquid may tell another story.",
      b1: "Know your bottle before you pour, with easy authentication that helps distinguish genuine products from fakes.", b2: "Let the bottle tell its true story, from the distillery to the final pour.",
      u: ['auth', 'trace', 'geo', 'engage'], a: 'Spirits bottle carrying a Checko neck seal' },
    { k: 'agro', s: 'Agriculture', n: 'Agriculture', w: 'Protects farmers',
      h1: "Securing the inputs that grow our future.", h2: "A counterfeit seed can compromise an entire season.",
      b1: "Help farmers verify and choose genuine seeds, fertilisers and crop protection products before they reach the soil.", b2: "Follow seeds and agricultural inputs through distribution, while giving farmers product information right where they need it.",
      u: ['auth', 'trace', 'geo', 'engage'], a: 'Crop protection bottle and maize seed bag carrying Checko labels' },
    { k: 'build', s: 'Construction', n: 'Building materials & construction', w: 'Protects builders and homeowners',
      h1: "Building trust into every material.", h2: "What looks solid on the outside may not hold up inside.",
      b1: "Identify counterfeits on site and track project diversions.", b2: "Know where every material goes, from the dealer's warehouse to the construction site.",
      u: ['auth', 'trace', 'geo', 'warranty'], a: 'Cement bag and bricks carrying a Checko label' },
    { k: 'sports', s: 'Sports', n: 'Sports & fitness', w: 'Protects athletes and gym-goers',
      h1: "Never Let a Fake Get in the Game.", h2: "When performance is on the line, fakes have no place.",
      b1: "Protect every purchase, from running shoes to training equipment.", b2: "Give athletes confidence in their gear, with exclusive experiences and hassle-free warranty registration.",
      u: ['auth', 'loyal', 'warranty', 'engage'], a: 'Kettlebell and sports bottle carrying Checko labels' },
    { k: 'elec', s: 'Electricals', n: 'Electricals & electronics', w: 'Protects households and electricians',
      h1: "Protecting the technology we depend on.", h2: "The danger of a fake often lies beneath the surface.",
      b1: "Prevent counterfeits from compromising critical components and infrastructure.", b2: "Keep devices, components and warranties connected long after the point of purchase.",
      u: ['auth', 'trace', 'warranty', 'engage'], a: 'Electrical wire coil and switch carrying Checko labels' },
    { k: 'publish', s: 'Publishing', n: 'Publishing', w: 'Protects readers and institutions',
      h1: "Stop Piracy at the Source.", h2: "When ideas are copied, creators pay the price.",
      b1: "Give every original edition a way to fight piracy through secure authentication and exclusive reader experiences.", b2: "",
      u: ['auth', 'trace', 'engage'], a: 'Stack of books carrying Checko labels' },
    { k: 'docs', s: 'Documents', n: 'Documents & certificates', w: 'Protects issuers and verifiers',
      h1: "Eliminate Document Forgery at the Source.", h2: "A convincing seal doesn't make a document authentic.",
      b1: "Make certificates, credentials and official documents instantly verifiable, without relying on visual inspection alone.", b2: "Make every credential traceable, independently verifiable and easier to validate.",
      u: ['auth', 'trace', 'engage'], a: 'Printed certificate carrying a Checko label' },
    { k: 'ecom', s: 'E-commerce', n: 'E-commerce', w: 'Protects online shoppers',
      h1: "Bringing trust to every transaction.", h2: "The click is genuine. The product that arrives may not be.",
      b1: "Help customers verify products upon delivery, identify signs of pilferage and give brands greater control over product integrity.", b2: "Connect the online order to the product at the doorstep, with location-aware delivery intelligence.",
      u: ['auth', 'trace', 'geo', 'engage'], a: 'Gift boxes carrying Checko labels' },
    { k: 'home', s: 'Homeware', n: 'Homeware', w: 'Protects home buyers',
      h1: "Protecting the value of genuine living.", h2: "Even the things we bring home deserve to be genuine.",
      b1: "Give brands and buyers a reliable way to distinguish genuine furnishings and homeware from counterfeit imitations.", b2: "Put the story, ownership and warranty of every genuine home purchase at the customer's fingertips.",
      u: ['auth', 'loyal', 'warranty'], a: 'Enamel cookware set box carrying a Checko label' },
    { k: 'others', s: 'Others', n: 'Others', w: 'Protects any branded product',
      h1: "If it carries value, it deserves to be verifiable.", h2: "",
      b1: "Whatever the product or industry, make authenticity verifiable and every scan an opportunity to connect with the customer.", b2: "From product verification to supply-chain visibility, customer rewards and warranty registration, make every scan count.",
      u: ['auth', 'trace', 'geo', 'loyal', 'engage', 'warranty'], a: 'Plain carton carrying a Checko label' },
];
/** Use-case icons as SVG path data, keyed like LABEL. */
const ICON: Record<string, string> = {
    auth: 'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1zM9 12l2 2 4-4',
    trace: 'M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15M3 19a3 3 0 1 0 6 0a3 3 0 1 0-6 0M15 5a3 3 0 1 0 6 0a3 3 0 1 0-6 0',
    geo: 'M20 10c0 5-5.5 10.2-7.4 11.8a1 1 0 0 1-1.2 0C9.5 20.2 4 15 4 10a8 8 0 0 1 16 0M9 10a3 3 0 1 0 6 0a3 3 0 1 0-6 0',
    loyal: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
    engage: 'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2zM8 8h8M8 12h5',
    warranty: 'M9 2h6a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 14l2 2 4-4'
  };
/** Display names of the use cases. */
const LABEL: Record<string, string> = { auth: 'Authentication', trace: 'Track and trace', geo: 'Geo-fencing', loyal: 'Secure loyalty', engage: 'Customer engagement', warranty: 'Warranty registration' };
const N = DATA.length;
const two = (k: number) => (k < 9 ? '0' : '') + (k + 1);
const src = (d: D) => `/assets/industries/${d.k}.webp`;
/** The headline and description for the chosen VERSION, falling back to V1 when that version is empty. */
const head = (d: D) => (VERSION === 'v2' && d.h2) || d.h1;
const desc = (d: D) => (VERSION === 'v2' && d.b2) || d.b1;

const Svg = ({ size, d, w = 2 }: { size: number; d: string; w?: number }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);

/** Industries we serve: a shelf of products. Pick one and it is scanned; the card tells its story. */
export default function IndustriesShelf() {
  const [i, setI] = useState(0);     // selected industry
  const [run, setRun] = useState(0); // bumped on every selection so the scan animation replays
  const rail = useRef<HTMLDivElement>(null);
  const d = DATA[i];

  /** Selects industry `k` (wrapping around) and centres its tab in the scrollable rail. */
  const go = useCallback((k: number) => {
    k = (k + N) % N;
    setI(k); setRun(r => r + 1);
    const sc = rail.current, el = sc?.querySelectorAll<HTMLElement>('[role="tab"]')[k];
    if (sc && el && sc.scrollWidth > sc.clientWidth) sc.scrollTo({ left: el.offsetLeft - (sc.clientWidth - el.offsetWidth) / 2, behavior: 'smooth' });
  }, []);
  /** Keyboard support for the tab rail: arrows move, Home/End jump to the ends, focus follows the selection. */
  const onKey = (e: React.KeyboardEvent) => {
    const to = ({ ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: N - 1 } as Record<string, number>)[e.key];
    if (to === undefined) return;
    e.preventDefault(); go(to);
    requestAnimationFrame(() => rail.current?.querySelectorAll<HTMLElement>('[role="tab"]')[(to + N) % N]?.focus());
  };

  return (
    <section id="industries" className="ish" aria-labelledby="ish-title">
      <div className="ish-wrap">
        <div className="ish-head">
          <div className="ish-headl">
            <h2 id="ish-title" className="ish-h">Protecting the products your customers <em>rely on.</em></h2>
          </div>
          <p className="ish-hint"><Svg size={16} d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M7 12h10" />Pick a product to scan it</p>
        </div>

        <div className="ish-rail" ref={rail}>
          <div className="ish-shelf" role="tablist" aria-label="Industries" onKeyDown={onKey} style={{ '--n': N } as React.CSSProperties}>
            <span className="ish-finder" aria-hidden="true" style={{ left: `${(i * 100) / N}%` }}><i className="c tl" /><i className="c tr" /><i className="c bl" /><i className="c br" /><i key={run} className="beam" /></span>
            {DATA.map((x, k) => (
              <button key={x.k} type="button" role="tab" id={`ish-tab-${x.k}`} aria-selected={k === i} tabIndex={k === i ? 0 : -1} className="ish-tab" onClick={() => go(k)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src(x)} alt="" width={60} height={52} loading="lazy" /><span>{x.s}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="ish-card" role="tabpanel" aria-labelledby={`ish-tab-${d.k}`}>
          <div className="ish-shot">
            <i className="c tl" aria-hidden="true" /><i className="c tr" aria-hidden="true" /><i className="c bl" aria-hidden="true" /><i className="c br" aria-hidden="true" />
            <i key={`b${run}`} className="beam" aria-hidden="true" />
            <span className="ish-num">{two(i)} / {N}</span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={`p${run}`} className="prod" src={src(d)} alt={d.a} />
            <span className="ish-stamp-row"><span key={`s${run}`} className="ish-stamp"><svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8fe3a8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>Genuine</span></span>
          </div>
          <div className="ish-perf" aria-hidden="true" />
          <div className="ish-info" key={`i${run}`}>
            <p className="ish-who"><Svg size={16} d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M8 7a4 4 0 1 0 8 0a4 4 0 1 0-8 0" />{d.w}</p>
            <h3 className="ish-name">{d.n}</h3>
            <p className="ish-prob">{head(d)}</p>
            <p className="ish-sol">{desc(d)}</p>
            <ul className="ish-uses" aria-label="What Checko covers here">{d.u.map(u => <li key={u}><Svg size={14} d={ICON[u]} />{LABEL[u]}</li>)}</ul>
            <div className="ish-cta"><a className="button" href="/industries">Explore<Svg size={16} d="M5 12h14M13 6l6 6-6 6" w={2.2} /></a><a className="ish-link" href="/contact">Talk to our team</a></div>
          </div>
        </div>

        <div className="ish-meta">
          <p className="ish-note">Checko labels work across all of these industries, on almost any pack.</p>
          <div className="ish-step">
            <button type="button" aria-label="Previous industry" onClick={() => go(i - 1)}><Svg size={18} d="M19 12H5M11 6l-6 6 6 6" /></button>
            <span className="ish-count">{two(i)} / {N}</span>
            <span className="ish-track" aria-hidden="true"><i style={{ width: `${((i + 1) / N) * 100}%` }} /></span>
            <button type="button" aria-label="Next industry" onClick={() => go(i + 1)}><Svg size={18} d="M5 12h14M13 6l6 6-6 6" /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
