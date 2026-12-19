'use client';

import { useEffect, useRef, useState } from 'react';
import { industries } from '../content';
import { scrollToTarget } from './smooth-scroll';

/*
 * Floating element · the ask-Checko bot.
 * A short, scripted conversation — what they make, what worries them, how soon — with a
 * box underneath so they can type anything the buttons do not cover. Everything it collects
 * is handed to the enquiry form, so nobody types the same thing twice. No back end, nothing stored.
 */

type Step = { id: string; ask: string; options: { label: string; value?: string }[] };
type Turn = { from: 'bot' | 'me'; text: string };

const TOPICS: Record<string, string> = {
  'Fakes on the market': 'Then the first job is authentication: a label a buyer, a retailer or your own inspector can check on the spot, with no special reader.',
  'No idea where stock goes': 'That is Checko Trace — every scan carries a place and a time, so you can see diversion as it happens instead of months later.',
  'Warranty and loyalty': 'One label can do both: the same scan that proves the product is genuine registers the warranty and the reward.',
  'Market intelligence': 'Checko Insights turns those scans into demand by region, repeat buyers and suspicious patterns.',
};

const STEPS: Step[] = [
  {
    id: 'industry', ask: 'What do you make?',
    options: [...industries.slice(0, 7).map(i => ({ label: i.name })), { label: 'Something else', value: 'Other' }],
  },
  { id: 'topic', ask: 'What worries you most right now?', options: [...Object.keys(TOPICS).map(label => ({ label })), { label: 'Something else' }] },
  { id: 'when', ask: 'And how soon are you looking at this?', options: [{ label: 'We are evaluating now' }, { label: 'In the next few months' }, { label: 'Just reading up' }] },
];

export default function Bot() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [typed, setTyped] = useState<Turn[]>([]);   // anything they write themselves
  const [draft, setDraft] = useState('');
  const panel = useRef<HTMLDivElement>(null);
  const done = step >= STEPS.length;

  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', esc);
    const body = panel.current?.querySelector('.bot-body');
    if (body) body.scrollTop = body.scrollHeight;
    return () => window.removeEventListener('keydown', esc);
  }, [open, step, typed]);

  const pick = (s: Step, label: string, value?: string) => {
    setAnswers(a => ({ ...a, [s.id]: value ?? label }));
    setStep(k => k + 1);
  };

  const say = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setDraft('');
    setTyped(t => [...t, { from: 'me', text }, { from: 'bot', text: 'Got it. I have noted that down — put your email in the form and the team will come back on it.' }]);
  };

  const note = typed.filter(t => t.from === 'me').map(t => t.text).join(' · ');

  const toForm = () => {
    setOpen(false);
    window.dispatchEvent(new CustomEvent('checko:lead', { detail: { ...answers, note } }));
    scrollToTarget(document.getElementById('contact'));
  };
  const toCheck = () => {
    setOpen(false);
    scrollToTarget(document.getElementById('compare'));
  };
  const again = () => { setAnswers({}); setTyped([]); setStep(0); };

  const cur = STEPS[Math.min(step, STEPS.length - 1)];

  return (
    <div className={`bot${open ? ' open' : ''}`}>
      <div className="bot-panel" ref={panel} role="dialog" aria-label="Ask Checko" aria-hidden={!open}>
        <div className="bot-head">
          <span className="bot-ava" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <rect x="4" y="8" width="16" height="11" rx="3.5" /><path d="M12 4.5v3.5M8.8 13h.01M15.2 13h.01M9.5 16.2h5" /><circle cx="12" cy="3.4" r="1.2" fill="currentColor" stroke="none" />
            </svg>
          </span>
          <div><b>Ask Checko</b><span>Three quick questions, or just type</span></div>
          <button type="button" className="bot-x" onClick={() => setOpen(false)} aria-label="Close">
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
          </button>
        </div>

        <div className="bot-body" data-lenis-prevent>
          {STEPS.slice(0, step).map(s => (
            <div key={s.id} className="bot-turn">
              <p className="bot-said">{s.ask}</p>
              <p className="bot-mine">{answers[s.id]}</p>
            </div>
          ))}

          {!done && (
            <div className="bot-turn">
              <p className="bot-said">{cur.ask}</p>
              <div className="bot-opts">
                {cur.options.map(o => (
                  <button key={o.label} type="button" onClick={() => pick(cur, o.label, o.value)}>{o.label}</button>
                ))}
              </div>
            </div>
          )}

          {done && (
            <div className="bot-turn">
              <p className="bot-said">{TOPICS[answers.topic] ?? 'Tell us what you make and we will take it from there — Checko labels fit almost any pack.'}</p>
              <p className="bot-said">Want our team to take you through it on your own product?</p>
              <div className="bot-end">
                <button type="button" className="button bot-cta" onClick={toForm}>Talk to our team<span aria-hidden="true">→</span></button>
                <button type="button" className="bot-link" onClick={toCheck}>Check my current solution first</button>
                <button type="button" className="bot-link" onClick={again}>Start again</button>
              </div>
            </div>
          )}

          {typed.map((t, i) => (
            <p key={`${i}-${t.text.slice(0, 8)}`} className={t.from === 'me' ? 'bot-mine bot-free' : 'bot-said bot-free'}>{t.text}</p>
          ))}
        </div>

        <form className="bot-compose" onSubmit={say}>
          <label className="sr-only" htmlFor="bot-msg">Type a message</label>
          <input id="bot-msg" value={draft} onChange={e => setDraft(e.target.value)} placeholder="Or type your question…" maxLength={400} autoComplete="off" />
          <button type="submit" aria-label="Send" disabled={!draft.trim()}>
            <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h13M12 5l7 7-7 7" /></svg>
          </button>
        </form>
      </div>

      <button type="button" className="bot-fab" onClick={() => setOpen(o => !o)} aria-expanded={open} aria-label={open ? 'Close Ask Checko' : 'Ask Checko'}>
        <svg className="bot-ic-chat" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3.5" y="8" width="17" height="11.5" rx="3.6" /><path d="M12 4v4M8.6 13h.01M15.4 13h.01M9.4 16.4h5.2M1.6 12.5v3M22.4 12.5v3" /><circle cx="12" cy="2.9" r="1.3" fill="currentColor" stroke="none" />
        </svg>
        <svg className="bot-ic-x" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
        <i className="bot-ping" aria-hidden="true" />
      </button>
    </div>
  );
}
