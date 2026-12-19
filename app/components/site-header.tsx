'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { nav } from '../content';

/*
 * Header — the top bar, with a mega-menu panel under each section on desktop
 * and the same lists as accordions inside the slide-out on a phone.
 */

const ICONS: Record<string, string> = {
  shield: '<path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>',
  route: '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8.5 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.5"/>',
  chart: '<path d="M5 19V11M10 19V5M15 19v-6M20 19v-9M3 21h18"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5M3 17l9 5 9-5"/>',
  compare: '<rect x="3" y="7" width="5" height="11" rx="1"/><rect x="16" y="7" width="5" height="11" rx="1"/><path d="M12 3v18M10 9h4m-4 6h4"/>',
  box: '<path d="M21 8l-9-5-9 5 9 5z"/><path d="M3 8v8l9 5 9-5V8"/>',
  pill: '<rect x="3" y="8" width="18" height="8" rx="4"/><path d="M12 8v8"/>',
  tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
  bolt: '<path d="M13 2L5 13h6l-1 9 8-11h-6z"/>',
  leaf: '<path d="M20 4C10 4 4 9 4 17v3h3c8 0 13-6 13-16z"/><path d="M8 18c2-5 5-8 9-10"/>',
  book: '<path d="M5 4h14v16H7a2 2 0 0 1-2-2z"/><path d="M5 18a2 2 0 0 1 2-2h12"/>',
  pen: '<path d="M4 20h4l10-10-4-4L4 16z"/><path d="M14 6l4 4"/>',
  doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
  help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3 2.4V14"/><circle cx="12" cy="17.2" r="0.6" fill="currentColor"/>',
  spark: '<path d="M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2z"/>',
  warn: '<path d="M12 4l9 16H3z"/><path d="M12 10v4"/><circle cx="12" cy="17" r="0.6" fill="currentColor"/>',
  user: '<circle cx="12" cy="8" r="3.5"/><path d="M4.5 20c0-4.1 3.4-7 7.5-7s7.5 2.9 7.5 7"/>',
  cal: '<rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
};
const Ic = ({ k }: { k?: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"
    dangerouslySetInnerHTML={{ __html: ICONS[k || 'grid'] || ICONS.grid }} />
);
const Chev = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="nav-chev" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg>
);

export default function SiteHeader() {
  const [open, setOpen] = useState(false);          // the phone slide-out
  const [mega, setMega] = useState<string | null>(null);  // which panel is down
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const root = useRef<HTMLElement>(null);
  // on inner pages (/about ...) "#section" links must go back to the home page's sections
  const onHome = usePathname() === '/';
  const to = (href: string) => (!onHome && href.startsWith('#') ? `/${href}` : href);
  const shut = useRef<number | undefined>(undefined);

  useEffect(() => {
    let prev = window.scrollY;
    const on = () => {
      const y = window.scrollY, d = y - prev;
      setScrolled(y > 8);
      // while the opening hero is pinned (it still reaches the bottom of the screen) the header stays,
      // otherwise its empty slot would show above the pinned scene
      const hero = document.querySelector('.ih');
      const heroPinned = !!hero && hero.getBoundingClientRect().bottom >= window.innerHeight - 1;
      if (y < 90 || heroPinned) setHidden(false);
      else if (d > 6) { setHidden(true); setMega(null); prev = y; }
      else if (d < -4) { setHidden(false); prev = y; }
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); setMega(null); } };
    const onResize = () => { if (window.innerWidth > 980) setOpen(false); else setMega(null); };
    const onDown = (e: MouseEvent) => { if (root.current && !root.current.contains(e.target as Node)) setMega(null); };
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    document.addEventListener('pointerdown', onDown);
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener('resize', onResize); document.removeEventListener('pointerdown', onDown); };
  }, []);

  const wide = () => typeof window !== 'undefined' && window.innerWidth > 980;
  const enter = (label: string) => { if (!wide()) return; clearTimeout(shut.current); setMega(label); };
  const leave = () => { if (!wide()) return; clearTimeout(shut.current); shut.current = window.setTimeout(() => setMega(null), 140); };
  const close = () => { setOpen(false); setMega(null); };

  return (
    <header ref={root} className={`header${scrolled ? ' scrolled' : ''}${hidden && !open ? ' hide' : ''}${open ? ' menu-open' : ''}${mega ? ' mega-open' : ''}`}>
      <div className="header-inner">
        <a href={to('#top')} className="brand" aria-label="Checko, back to top" onClick={close}>
          <img className="logo" src="/assets/checko-on-dark.svg" alt="Checko" width={479} height={139} />
        </a>

        <nav id="site-nav" className="nav" aria-label="Main">
          <ul>
            {nav.map(item => {
              const on = mega === item.label;
              return (
                <li key={item.label} className={`nav-item${on ? ' on' : ''}`} onMouseEnter={() => enter(item.label)} onMouseLeave={leave}>
                  <button
                    type="button" className="nav-top" aria-expanded={on} aria-haspopup="true"
                    onClick={() => setMega(m => (m === item.label ? null : item.label))}
                  >
                    {item.label}<Chev />
                  </button>

                  <div className="mega" hidden={!on && !open ? undefined : undefined}>
                    <div className="mega-in">
                      <div className="mega-main">
                        {item.overview && (
                          <a className="mega-over" href={to(item.overview)} onClick={close}>{item.label} overview <span aria-hidden="true">→</span></a>
                        )}
                        <ul className="mega-links">
                          {item.cols?.map(l => (
                            <li key={l.label}>
                              <a href={to(l.href)} onClick={close}>
                                <i><Ic k={l.icon} /></i>
                                <span><b>{l.label}</b>{l.note && <small>{l.note}</small>}</span>
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                      {item.feature && (
                        <a className="mega-feat" href={to(item.feature.href)} onClick={close}>
                          <span className="mega-feat-tag">{item.feature.tag}</span>
                          <b>{item.feature.title}</b>
                          <small>{item.feature.note}</small>
                        </a>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <a className="button nav-cta-mobile" href="/contact" onClick={close}>Book a demo</a>
        </nav>

        <a className="button nav-cta" href="/contact">Book a demo</a>
        <button
          type="button" className="menu-toggle" aria-controls="site-nav" aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => { setOpen(o => !o); setMega(null); }}
        >
          <span aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
