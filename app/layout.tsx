import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import { IBM_Plex_Mono, Inter, Sora } from 'next/font/google';
import { site } from './content';
import Cursor from './components/cursor';
import './globals.css';

// self-hosted at build time: no request to Google from the visitor, and no layout shift on swap
// brand guideline (Checko Brand Guidelines · Colour & Type): Sora 600 for headings, Inter 400/600 for body,
// a mono for small labels and codes
const sora = Sora({ subsets: ['latin'], weight: ['600'], variable: '--font-display', display: 'swap' });
const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-sans', display: 'swap' });
const mono = IBM_Plex_Mono({ subsets: ['latin'], weight: ['500'], variable: '--font-mono', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: '%s | Checko' },
  description: site.description,
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website', url: '/', siteName: 'Checko', title: site.title, description: site.description, locale: 'en_IN',
    images: [{ url: '/assets/og.jpg', width: 1200, height: 630, alt: 'Checko: Scan it. Know it’s genuine.' }],
  },
  twitter: { card: 'summary_large_image', title: site.title, description: site.description, images: ['/assets/og.jpg'] },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: '#ffffff', width: 'device-width', initialScale: 1 };

// Runs before first paint, so scroll-reveal sections (data-rv) start hidden only when JS can animate them in.
const jsScript = `try{document.documentElement.classList.add('js')}catch(e){}`;

// Loader: painted from inline CSS before the app bundle arrives, so the page never looks "already there".
// It clears on window load, and a pure-CSS fallback clears it after 6s in case the script never runs.
const loaderCss = `
#ck-loader{position:fixed;inset:0;z-index:999;display:grid;place-items:center;background:#0b1f1a;animation:ck-fail 0s linear 6s forwards}
#ck-loader .ck-in{display:grid;justify-items:center;gap:18px}
#ck-loader .ck-ring{position:relative;width:46px;height:46px}
#ck-loader .ck-ring svg{width:100%;height:100%;animation:ck-spin 1.1s linear infinite}
#ck-loader .ck-ring circle{fill:none;stroke-width:3;stroke-linecap:round}
#ck-loader .ck-ring .t{stroke:#f7f5f026}
#ck-loader .ck-ring .f{stroke:#4eab47;stroke-dasharray:34 92}
#ck-loader .ck-dots{display:flex;gap:7px}
#ck-loader .ck-dots i{width:7px;height:7px;border-radius:50%;background:#f7f5f0;opacity:.25;animation:ck-dot 1.1s ease-in-out infinite}
#ck-loader .ck-dots i:nth-child(2){animation-delay:.16s}
#ck-loader .ck-dots i:nth-child(3){animation-delay:.32s}
#ck-loader.is-out{opacity:0;visibility:hidden;transition:opacity .45s ease,visibility 0s .45s}
@keyframes ck-spin{to{transform:rotate(360deg)}}
@keyframes ck-dot{0%,100%{opacity:.2;transform:translateY(0)}40%{opacity:1;transform:translateY(-5px)}}
@keyframes ck-fail{to{opacity:0;visibility:hidden}}
html.ck-loading,html.ck-loading body{overflow:hidden}
@media (prefers-reduced-motion:reduce){#ck-loader .ck-ring svg,#ck-loader .ck-dots i{animation-duration:0s}}
`;

// marks the page as loading as early as possible
const loadingScript = `try{document.documentElement.classList.add('ck-loading')}catch(e){}`;

// clears the loader once everything has loaded, after a short minimum so it never just flickers
const clearScript = `(function(){var l=document.getElementById('ck-loader');if(!l)return;var t0=Date.now();var done=false;
function out(){if(done)return;done=true;var wait=Math.max(0,700-(Date.now()-t0));setTimeout(function(){l.className='is-out';document.documentElement.classList.remove('ck-loading');setTimeout(function(){if(l.parentNode)l.parentNode.removeChild(l)},600)},wait)}
if(document.readyState==='complete')out();else window.addEventListener('load',out);setTimeout(out,6000)})()`;

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Checko',
  url: site.url,
  logo: `${site.url}/assets/checko.png`,
  slogan: site.tagline,
  description: site.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${inter.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <Script id="ck-js" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: jsScript }} />
        <Script id="ck-loading" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: loadingScript }} />
        <style dangerouslySetInnerHTML={{ __html: loaderCss }} />
        <Script id="ck-jsonld" type="application/ld+json" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      {/* extensions (e.g. ColorZilla's cz-shortcut-listen) add attributes to <body> before React loads */}
      <body suppressHydrationWarning>
        <div id="ck-loader" role="status" aria-label="Loading Checko" suppressHydrationWarning>
          <div className="ck-in">
            <span className="ck-ring">
              <svg viewBox="0 0 44 44" aria-hidden="true"><circle className="t" cx="22" cy="22" r="19" /><circle className="f" cx="22" cy="22" r="19" /></svg>
            </span>
            <span className="ck-dots" aria-hidden="true"><i /><i /><i /></span>
          </div>
        </div>
        {children}
        <Cursor />
        <Script id="ck-clear" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: clearScript }} />
      </body>
    </html>
  );
}
