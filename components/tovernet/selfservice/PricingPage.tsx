'use client';

// /cennik/: one pricing page for every industry (32-self-service-purchase.md § 4.2). The industry
// chosen here becomes the order's concept; the shop and checkout are the industry pages' own.

import { useEffect, useState } from 'react';
import { NICHES } from '@/lib/tovernet/niches';
import { setEntryPoint, track } from '@/lib/tovernet/analytics';
import { brandFonts, TOVERNET_PHONE } from '@/lib/tovernet/brand';
import InquiryForm from '../InquiryForm';
import Shop from './Shop';
import b from '../brand.module.css';
import x from './shop.module.css';

const GENERAL = NICHES.find((n) => n.variant === 'business') ?? NICHES[0];

export default function PricingPage() {
  const [key, setKey] = useState(GENERAL.key);
  const niche = NICHES.find((n) => n.key === key) ?? GENERAL;

  useEffect(() => {
    setEntryPoint('pricing_page', niche.key);
  }, [niche.key]);
  useEffect(() => { track('pricing_page_viewed', {}); }, []);

  return (
    <main lang="pl" className={`${brandFonts} ${b.tv}`}>
      <header className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <a href="/pl/" className={b.word}>tovernet</a>
        <a href="#zapytanie" className="px-4 py-2 text-sm font-bold" style={{ background: '#15161A', color: '#FAFAF7' }}>Zapytaj o wycenę</a>
      </header>
      <section className="mx-auto max-w-6xl px-5 pb-8 pt-6">
        <h1 className={b.h2}>Cennik stron internetowych</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed" style={{ color: '#5A5C60' }}>
          Te same pakiety dla każdej branży. Wybierz swoją, żeby strona od początku miała właściwy układ i treści. Zamówisz online albo zapytasz o wycenę.
        </p>
        <label className="mt-6 block max-w-md text-sm font-semibold">
          Twoja branża
          <select className="mt-2 block w-full border px-3 py-2 text-base font-normal" value={key}
                  onChange={(e) => { setKey(e.target.value); track('pricing_niche_selected', { niche: e.target.value }); }}>
            {NICHES.map((n) => <option key={n.key} value={n.key}>{n.label}</option>)}
          </select>
        </label>
        <p className="mt-3 text-sm"><a className="underline" href={niche.path}>Zobacz przykładową stronę: {niche.label}</a></p>
      </section>

      <Shop variant={niche.variant} entryPoint="pricing_page" sample={niche.sample} heading={`Pakiety: ${niche.label}`} />

      <section id="zapytanie" className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight">Zapytaj o wycenę</h2>
          <p className="mt-4 text-lg text-slate-700">Nie wiesz, który pakiet wybrać, albo potrzebujesz czegoś spoza cennika? Napisz, odpowiemy z propozycją.</p>
          <p className="mt-4">Albo zadzwoń: <a href={TOVERNET_PHONE.href} className="font-bold underline">{TOVERNET_PHONE.label}</a></p>
        </div>
        <div className={b.box}>
          <InquiryForm source={`cennik:${niche.key}`} intro={`Zapytanie z cennika, branża: ${niche.label}`} />
        </div>
      </section>

      <nav aria-label="Strony dla branż" className="mx-auto max-w-6xl px-5 pb-12 text-sm">
        <ul className="flex flex-wrap gap-3">{NICHES.map((n) => <li key={n.key}><a href={n.path} className="underline">{n.label}</a></li>)}</ul>
      </nav>
    </main>
  );
}
