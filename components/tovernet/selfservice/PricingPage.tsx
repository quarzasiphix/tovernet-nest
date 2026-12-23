'use client';

// /cennik/: one pricing page for every industry (32-self-service-purchase.md § 4.2). The industry
// chosen here becomes the order's concept; the shop and checkout are the industry pages' own.

import { useEffect, useState } from 'react';
import { NICHES } from '@/lib/tovernet/niches';
import { setEntryPoint, track } from '@/lib/tovernet/analytics';
import { brandFonts, TOVERNET_PHONE } from '@/lib/tovernet/brand';
import InquiryForm from '../InquiryForm';
import Shop from './Shop';
import Header from '@/components/site/Header';
import Footer from '@/components/site/Footer';

const GENERAL = NICHES.find((n) => n.variant === 'business') ?? NICHES[0];

export default function PricingPage() {
  const [key, setKey] = useState(GENERAL.key);
  const niche = NICHES.find((n) => n.key === key) ?? GENERAL;

  useEffect(() => {
    setEntryPoint('pricing_page', niche.key);
  }, [niche.key]);
  useEffect(() => { track('pricing_page_viewed', {}); }, []);

  return (
    <div lang="pl" className={`tn ${brandFonts}`}>
      <a href="#tresc" className="tn-skip">Przejdź do treści</a>
      <Header locale="pl" current="pricing" />
      <main id="tresc">
        <section className="tn-section" aria-labelledby="price-h" style={{ paddingBottom: 'var(--tn-space-8)' }}>
          <div className="tn-container"><div className="tn-stack-5" style={{ maxWidth: '48rem' }}>
            <h1 id="price-h" className="tn-h1">Cennik stron internetowych</h1>
            <p className="tn-lead">Te same pakiety dla każdej branży. Wybierz swoją, żeby strona od początku miała właściwy układ i treści. Zamówisz online albo zapytasz o wycenę.</p>
            <div className="tn-field" style={{ maxWidth: '28rem' }}>
              <label htmlFor="niche-select">Twoja branża</label>
              <select id="niche-select" className="tn-input" value={key}
                      onChange={(e) => { setKey(e.target.value); track('pricing_niche_selected', { niche: e.target.value }); }}>
                {NICHES.map((n) => <option key={n.key} value={n.key}>{n.label}</option>)}
              </select>
            </div>
            <p className="tn-small"><a href={niche.path}>Zobacz przykładową stronę: {niche.label}</a></p>
            <p className="tn-meta">Modernizację istniejącej strony, przejęcie obsługi i systemy na zamówienie wyceniamy indywidualnie: <a href="/pl/modernizacja-strony-internetowej/">modernizacja</a>, <a href="/pl/przejecie-obslugi-strony/">przejęcie obsługi</a>, <a href="/pl/oprogramowanie-na-zamowienie/">oprogramowanie</a>.</p>
          </div></div>
        </section>

        <Shop variant={niche.variant} entryPoint="pricing_page" sample={niche.sample} heading={`Pakiety: ${niche.label}`} />

        <section id="zapytanie" className="tn-section tn-section--subtle" aria-labelledby="ask-h">
          <div className="tn-container tn-split tn-split--top">
            <div className="tn-stack-4">
              <h2 id="ask-h" className="tn-h2">Zapytaj o wycenę</h2>
              <p className="tn-lead">Nie wiesz, który pakiet wybrać, albo potrzebujesz czegoś spoza cennika? Napisz, odpowiemy z propozycją.</p>
              <p>Albo zadzwoń: <a href={TOVERNET_PHONE.href} className="tn-num">{TOVERNET_PHONE.label}</a></p>
            </div>
            <InquiryForm tone="site" source={`cennik:${niche.key}`} intro={`Zapytanie z cennika, branża: ${niche.label}`} />
          </div>
        </section>

        <nav id="branze" aria-labelledby="branze-h" className="tn-section">
          <div className="tn-container">
            <h2 id="branze-h" className="tn-h3" style={{ marginBottom: 'var(--tn-space-5)' }}>Strony dla branż</h2>
            <ul className="tn-plain tn-chips">{NICHES.map((n) => <li key={n.key}><a href={n.path}>{n.label}</a></li>)}</ul>
          </div>
        </nav>
      </main>
      <Footer locale="pl" />
    </div>
  );
}
