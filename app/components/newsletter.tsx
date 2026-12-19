'use client';

import { useState } from 'react';

/* Footer · newsletter sign-up. Posts to the same lead endpoint as the contact form. */

type Status = 'idle' | 'sending' | 'sent' | 'error';

export default function Newsletter() {
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    setStatus('sending'); setError('');
    try {
      const body = { ...Object.fromEntries(new FormData(form)), interest: 'Newsletter' };
      const res = await fetch('/api/lead', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const data = await res.json().catch(() => ({}));
      // a static preview has no API route behind it; say so rather than looking broken
      if (res.status === 404 || res.status === 405) throw new Error('Sign-up isn’t connected on this preview build.');
      if (!res.ok) throw new Error(data.message || 'We couldn’t sign you up. Please try again.');
      setStatus('sent'); form.reset();
    } catch (err) {
      setStatus('error'); setError(err instanceof Error ? err.message : 'We couldn’t sign you up. Please try again.');
    }
  }

  return (
    <div className="ft-news">
      <h3>Checko by email</h3>
      <p>New comparisons, case studies and research. About once a month.</p>

      {status === 'sent' ? (
        <p className="ft-news-ok" role="status">
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4.5 10.4 8.2 14 15.5 6" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          You’re on the list.
        </p>
      ) : (
        <form className="ft-news-form" onSubmit={submit} noValidate>
          <label className="sr-only" htmlFor="ft-news-email">Work email</label>
          <div className="ft-news-row">
            <input id="ft-news-email" name="email" type="email" autoComplete="email" required maxLength={160} placeholder="you@company.com" />
            <button type="submit" aria-label="Subscribe" disabled={status === 'sending'}>
              <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h13M12 5l7 7-7 7" /></svg>
            </button>
          </div>
          {/* spam trap: people never see or fill this */}
          <input className="hp" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <p className="ft-news-err" role="alert">{status === 'error' ? error : ''}</p>
        </form>
      )}
    </div>
  );
}
