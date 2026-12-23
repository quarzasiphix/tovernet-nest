'use client';

import { useId, useState } from 'react';
import posthog from 'posthog-js';
import { GATEWAY } from '@/lib/tovernet/api';
import { SELLER } from '@/lib/seller';

const COPY = {
  pl: { name: 'Imię i nazwisko', email: 'E-mail', phone: 'Telefon', message: 'Czego potrzebujesz?', hint: 'Podaj e-mail albo telefon, żebyśmy mogli odpowiedzieć.', submit: 'Wyślij zapytanie', sending: 'Wysyłanie…', done: 'Dziękujemy. Odpowiemy na podany kontakt.', privacy: 'Dane wykorzystamy tylko do odpowiedzi na zapytanie.', policy: 'Polityka prywatności' },
  en: { name: 'Name', email: 'E-mail', phone: 'Phone', message: 'What do you need?', hint: 'Leave an e-mail or phone number so we can reply.', submit: 'Send', sending: 'Sending…', done: 'Thank you. We will reply to the contact you gave.', privacy: 'We use your details only to answer this enquiry.', policy: 'Privacy policy' },
};

/**
 * Enquiry form for redesigned pages. Same gateway action (tovernetLead.submit) and analytics
 * event (contact_form_submitted) as components/ContactForm.tsx; mailto fallback if the gateway fails.
 */
export default function LeadForm({ locale, source, intro }: { locale: 'pl' | 'en'; source: string; intro?: string }) {
  const c = COPY[locale];
  const id = useId();
  const [f, setF] = useState({ name: '', email: '', phone: '', message: '' });
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const reachable = f.email.trim() || f.phone.trim();
  const ok = f.message.trim().length > 0 && reachable;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!ok || state !== 'idle') return;
    setState('sending');
    const notes = intro ? `${intro}\n\n${f.message}` : f.message;
    try {
      const res = await fetch(`${GATEWAY}/v1/public`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'tovernetLead.submit', source, contactName: f.name, email: f.email, phone: f.phone, notes }),
      });
      if (!res.ok) throw new Error(`gateway ${res.status}`);
      posthog.capture('contact_form_submitted', { source });
    } catch {
      const body = [`${c.name}: ${f.name}`, `${c.email}: ${f.email}`, `${c.phone}: ${f.phone}`, '', notes].join('\n');
      window.location.href = `mailto:${SELLER.email}?subject=${encodeURIComponent('Zapytanie z tovernet.online')}&body=${encodeURIComponent(body)}`;
      posthog.capture('contact_form_submitted', { source, fallback: 'mailto' });
    }
    setState('sent');
  }

  if (state === 'sent') return <p role="status" className="tn-h4">{c.done}</p>;

  const field = (k: keyof typeof f, label: string, type = 'text', auto?: string) => (
    <div className="tn-field">
      <label htmlFor={`${id}-${k}`}>{label}</label>
      {k === 'message'
        ? <textarea id={`${id}-${k}`} className="tn-input" required value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} />
        : <input id={`${id}-${k}`} className="tn-input" type={type} autoComplete={auto} value={f[k]} onChange={(e) => setF({ ...f, [k]: e.target.value })} />}
    </div>
  );

  return (
    <form className="tn-form" onSubmit={submit} noValidate>
      {field('name', c.name, 'text', 'name')}
      <div className="tn-form__row">
        {field('email', c.email, 'email', 'email')}
        {field('phone', c.phone, 'tel', 'tel')}
      </div>
      {field('message', c.message)}
      <p className="tn-meta">{c.hint} {c.privacy} <a href={`/${locale}/polityka-prywatnosci/`}>{c.policy}</a>.</p>
      <div><button type="submit" className="tn-btn tn-btn--primary" disabled={!ok || state === 'sending'}>{state === 'sending' ? c.sending : c.submit}</button></div>
    </form>
  );
}
