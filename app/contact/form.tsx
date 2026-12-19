'use client';
import { useCallback, useEffect, useState } from 'react';
import { INDUSTRIES } from '../industries/data';

/** The three contact intents; `id` doubles as the URL hash (#demo, #samples, #verify). */
const TABS = [
  { id: 'demo', label: 'Book a demo', sub: 'See Checko on your category', title: 'Book a demo', lead: 'Tell us what you make. We will show Checko on your own category.', btn: 'Book my demo', interest: 'Book a demo' },
  { id: 'samples', label: 'Book sample labels', sub: 'Test labels on your own packs', title: 'Book sample labels', lead: 'Photocopy them, scan both, and see what happens.', btn: 'Book my sample labels', interest: 'Book sample labels' },
  { id: 'verify', label: 'Verify a product', sub: 'Get the official app', title: 'Verify a product', lead: 'Free on any everyday smartphone.', btn: '', interest: 'Verify a product' },
] as const;
type Id = typeof TABS[number]['id'];

/** One place for three intents. The tab can be set from the address (#demo, #samples, #verify). */
export default function ContactTabs() {
  const [tab, setTab] = useState<Id>('demo');
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [err, setErr] = useState('');
  useEffect(() => {
    const sync = () => { const h = location.hash.slice(1); if (h === 'demo' || h === 'samples' || h === 'verify') { setTab(h); setState('idle'); } };
    sync(); window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);
  const pick = useCallback((id: Id) => { setTab(id); setState('idle'); history.replaceState(null, '', `#${id}`); }, []);
  const idx = TABS.findIndex(t => t.id === tab);
  const cur = TABS[idx];

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget; if (!f.reportValidity()) return;
    setState('sending'); setErr('');
    try {
      const body = { ...Object.fromEntries(new FormData(f)), interest: cur.interest, source: 'checko.ai contact page' };
      const res = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const d = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(d.message || 'We couldn’t send that. Please try again.');
      setState('sent'); f.reset();
    } catch (x) { setState('error'); setErr(x instanceof Error ? x.message : 'We couldn’t send that. Please try again.'); }
  }

  return (
    <div className="ctd">
      <aside className="ctd-rail">
        <h3>How can we help?</h3>
        <div className="ctd-opts" role="tablist" aria-label="What would you like to do?">
          {TABS.map((t, i) => (
            <button key={t.id} role="tab" type="button" id={`tab-${t.id}`} aria-selected={tab === t.id} aria-controls="ct-panel" className={tab === t.id ? 'on' : ''} onClick={() => pick(t.id)}>
              <span className="no">{String(i + 1).padStart(2, '0')}</span><span className="tx"><b>{t.label}</b><small>{t.sub}</small></span><span className="ar" aria-hidden="true">→</span>
            </button>
          ))}
        </div>
        <ul className="ctd-reach">
          <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18v12H3zM3 7l9 6.5L21 7" /></svg><span><small>Write</small><a href="mailto:contact@checko.ai">contact@checko.ai</a></span></li>
          <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21zM12 7.5a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4z" /></svg><span><small>Visit</small>IIT Kanpur campus, Kanpur, India</span></li>
          <li className="tbc"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg><span><small>Talk</small>Sales phone and WhatsApp: number to be added</span></li>
        </ul>
        <ol className="ctd-next">
          <li><i>1</i>We reply within one business day.</li>
          <li><i>2</i>A short call to understand your products and risks.</li>
          <li><i>3</i>Your samples arrive, or we run a demo for your category.</li>
        </ol>
      </aside>
      <div className="ctd-main">
        <header className="ctd-title" key={`h-${tab}`}><span>{String(idx + 1).padStart(2, '0')} / 03</span><h3>{cur.title}</h3><p>{cur.lead}</p></header>
      <div className="ct-panel" id="ct-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} key={tab}>
        {tab === 'verify' ? (
          <div className="ct-verify">
            <div>
              <h3>Verify a product with the Checko app.</h3>
              <p>The app is free and works on any everyday smartphone. Point it at the label and you get “Genuine” or “Copy detected” in seconds.</p>
              <div className="stores">
                <a href="#verify" aria-label="Get Checko on Google Play"><img src="/assets/google-play.svg" alt="Get it on Google Play" width={162} height={48} /></a>
                <a href="#verify" aria-label="Download Checko on the App Store"><img src="/assets/app-store.svg" alt="Download on the App Store" width={144} height={48} /></a>
              </div>
            </div>
            <div className="ct-phone" aria-hidden="true"><div className="scr"><i className="sl" /><b>Genuine</b></div></div>
          </div>
        ) : state === 'sent' ? (
          <div className="ct-sent" role="status">
            <span className="ok"><svg viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg></span>
            <h3>Request received. Genuinely.</h3>
            <p>Our team will be in touch within one business day.</p>
            <button type="button" className="button ct-ghost" onClick={() => setState('idle')}>Send another request</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate>
            <div className="row">
              <label className="fld"><span>Name</span><input name="name" autoComplete="name" required maxLength={120} /></label>
              <label className="fld"><span>Work email</span><input name="email" type="email" autoComplete="email" required maxLength={160} /></label>
            </div>
            <div className="row">
              <label className="fld"><span>Company</span><input name="company" autoComplete="organization" required maxLength={160} /></label>
              <label className="fld"><span>Industry</span>
                <select name="industry" required defaultValue=""><option value="" disabled>Select your industry</option>{INDUSTRIES.map(i => <option key={i.id} value={i.name}>{i.name}</option>)}<option value="Other">Other</option></select>
              </label>
            </div>
            <div className="row">
              <label className="fld"><span>Country</span><input name="country" autoComplete="country-name" required maxLength={80} /></label>
              {tab === 'samples' ? <label className="fld"><span>Products to protect</span><input name="products" required maxLength={400} placeholder="For example: engine oil, cables" /></label> : <span />}
            </div>
            {tab === 'samples' && <label className="fld"><span>Delivery address</span><textarea name="address" rows={2} required maxLength={400} /></label>}
            <label className="fld"><span>Message <em>(optional)</em></span><textarea name="message" rows={3} maxLength={2000} placeholder="What do you want to protect?" /></label>
            <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <div className="foot">
              <button className="button" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : cur.btn}</button>
              <p className="note">We reply within one business day.</p>
            </div>
            <p className="err" role="alert">{state === 'error' ? err : ''}</p>
          </form>
        )}
      </div>
      </div>
    </div>
  );
}
