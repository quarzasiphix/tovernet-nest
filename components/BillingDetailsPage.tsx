'use client';

import { useState } from 'react';
import { ArrowUpRight, Copy, Check } from 'lucide-react';
import { billingCopy, billingPaths, type BillingLocale } from '@/lib/billing-details';

export type BillingDetails = { name: string; address: string; country: string; taxId?: string; registrationId?: string; email?: string };

export default function BillingDetailsPage({ locale, details, source }: { locale: BillingLocale; details: BillingDetails; source: string }) {
  const c = billingCopy[locale];
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');
  const fields = [[c.name, details.name], [c.address, details.address], [c.country, details.country], [c.tax, details.taxId], [c.registration, details.registrationId], [c.email, details.email]].filter(([, value]) => !!value);
  const target = new URL(c.url);
  target.searchParams.set('utm_source', source);
  target.searchParams.set('utm_medium', 'referral');
  target.searchParams.set('utm_campaign', 'billing_details');
  target.searchParams.set('utm_content', locale);
  async function copyAll() {
    try {
      await navigator.clipboard.writeText(fields.map(([label, value]) => label + ': ' + value).join('\n'));
      setStatus('copied');
    } catch { setStatus('failed'); }
  }
  return <main lang={locale} className="min-h-screen bg-slate-950 text-white">
    <div className="mx-auto max-w-3xl px-5 py-10 sm:py-16">
      <nav className="mb-10 flex flex-wrap items-center justify-between gap-4 text-sm">
        <a href={locale === 'pl' ? '/pl/' : '/en/'} className="font-bold tracking-wide">TOVERNET</a>
        <div className="flex gap-4">{(Object.keys(billingPaths) as BillingLocale[]).map(l => <a key={l} href={billingPaths[l]} lang={l} aria-current={l === locale ? 'page' : undefined} className={l === locale ? 'text-white font-semibold' : 'text-slate-400 hover:text-white'}>{l.toUpperCase()}</a>)}</div>
      </nav>
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{c.title}</h1>
      <p className="mt-4 text-slate-300">{c.intro}</p>
      <section className="mt-8 rounded-2xl border border-white/10 bg-slate-900 p-5 sm:p-8">
        <dl className="divide-y divide-white/10">{fields.map(([label, value]) => <div key={label} className="py-4 first:pt-0"><dt className="text-sm text-slate-400">{label}</dt><dd className="mt-1 break-words font-medium select-text">{value}</dd></div>)}</dl>
        <button type="button" onClick={copyAll} className="mt-4 inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-3 hover:bg-white/10 focus-visible:outline focus-visible:outline-2">{status === 'copied' ? <Check size={18} /> : <Copy size={18} />}{status === 'copied' ? c.copied : c.copy}</button>
        <p role="status" className="mt-2 text-sm text-slate-300">{status === 'failed' ? c.failed : status === 'copied' ? c.copied : ''}</p>
      </section>
      <section className="mt-6 rounded-2xl border border-emerald-500/30 bg-emerald-950/30 p-5 sm:p-8">
        <h2 className="text-xl font-semibold">{c.prompt}</h2><p className="mt-2 text-slate-300">{c.note}</p>
        <a href={target.toString()} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-5 py-3 font-semibold text-slate-950 hover:bg-emerald-300 focus-visible:outline focus-visible:outline-2">{c.cta}<ArrowUpRight size={18} aria-hidden="true" /></a>
      </section>
      <footer className="mt-8 text-sm text-slate-400"><a href={locale === 'pl' ? '/pl/' : '/en/'}>{c.home}</a> · {details.name} · {c.brand}</footer>
    </div>
  </main>;
}
