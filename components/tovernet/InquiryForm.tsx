'use client';

import { useState, type FormEvent } from 'react';
import { publicAction } from '@/lib/tovernet/api';
import { track } from '@/lib/tovernet/analytics';

const COPY = {
  pl: {
    failed: 'Nie udało się wysłać.',
    sent: 'Dziękujemy. Odezwiemy się w sprawie tego zapytania i niczego więcej nie wyślemy bez Twojej zgody.',
    name: 'Imię i nazwisko', email: 'E-mail', phone: 'Telefon (opcjonalnie)', message: 'Wiadomość (opcjonalnie)',
    sending: 'Wysyłanie…', submit: 'Wyślij zapytanie',
    privacy: 'Dane wykorzystamy do odpowiedzi na to zapytanie. Administrator: Tovernet sp. z o.o.',
    privacyLink: 'Polityka prywatności', privacyHref: '/pl/polityka-prywatnosci/',
  },
  en: {
    failed: 'Could not send. Please try again.',
    sent: "Thank you. We'll reply about this request and won't send you anything else without your consent.",
    name: 'Full name', email: 'Email', phone: 'Phone (optional)', message: 'Message (optional)',
    sending: 'Sending…', submit: 'Send request',
    privacy: 'We use your details only to answer this request. Data controller: Tovernet sp. z o.o.',
    privacyLink: 'Privacy policy', privacyHref: '/en/polityka-prywatnosci/',
  },
} as const;

/** `tone="site"`: Tovernet design system (components/site); default keeps the offer/studio look. */
export default function InquiryForm({ source, intro, onSent, locale = 'pl', tone }: { source: string; intro: string; onSent?: () => void; locale?: 'pl' | 'en'; tone?: 'site' }) {
  const c = COPY[locale];
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState('sending');
    try {
      await publicAction('tovernetLead.submit', {
        source,
        contactName: String(f.get('name') ?? ''),
        email: String(f.get('email') ?? ''),
        phone: String(f.get('phone') ?? ''),
        notes: String(f.get('message') ?? '') || intro,
      });
      setState('sent');
      track('inquiry_sent', { source: source.startsWith('demo:') ? 'offer' : source });
      onSent?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : c.failed);
      setState('error');
    }
  };

  if (state === 'sent') {
    return (
      <p role="status" className={tone === 'site' ? 'tn-h4' : 'rounded-lg bg-emerald-50 p-5 text-emerald-900'}>
        {c.sent}
      </p>
    );
  }

  const site = tone === 'site';
  const field = site ? 'tn-input' : 'w-full rounded-none border border-[#15161A] bg-white px-4 py-3 text-[#15161A] focus:border-slate-900 focus:outline-none';
  const label = site ? 'tn-field' : 'block text-sm font-medium text-[#5A5C60]';
  return (
    <form onSubmit={submit} className={site ? 'tn-form' : 'space-y-3'}>
      <label className={label}>{c.name}
        <input name="name" required autoComplete="name" className={site ? field : `mt-1 ${field}`} />
      </label>
      <div className={site ? 'tn-form__row' : 'grid gap-3 sm:grid-cols-2'}>
        <label className={label}>{c.email}
          <input name="email" type="email" required autoComplete="email" className={site ? field : `mt-1 ${field}`} />
        </label>
        <label className={label}>{c.phone}
          <input name="phone" type="tel" autoComplete="tel" className={site ? field : `mt-1 ${field}`} />
        </label>
      </div>
      <label className={label}>{c.message}
        <textarea name="message" rows={3} className={site ? field : `mt-1 ${field}`} />
      </label>
      {state === 'error' && <p role="alert" className="text-sm text-red-700">{error}</p>}
      <button disabled={state === 'sending'} className={site ? 'tn-btn tn-btn--primary' : 'w-full rounded-none bg-[#15161A] px-6 py-4 font-semibold text-white hover:bg-[#2536C4] disabled:opacity-50'}>
        {state === 'sending' ? c.sending : c.submit}
      </button>
      <p className={site ? 'tn-meta' : 'text-xs text-[#5A5C60]'}>
        {c.privacy}{' '}
        <a href={c.privacyHref} className="underline">{c.privacyLink}</a>.
      </p>
    </form>
  );
}
