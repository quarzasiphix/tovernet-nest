'use client';

import ConceptSite from './ConceptSite';
import InquiryForm from './InquiryForm';
import OfferGate from './OfferGate';
import { usePersonalOffer } from './usePersonalOffer';
import { NICHES, NICHE_BY_KEY, type NicheKey } from '@/lib/tovernet/niches';
import { brandFonts, TOVERNET_PHONE } from '@/lib/tovernet/brand';
import { track } from '@/lib/tovernet/analytics';
import { useEffect } from 'react';
import OfferLoader, { OFFER_PRELOAD_SCRIPT } from './OfferLoader';
import { INSTALMENTS_MARKETING, MARKETING_START } from '@/lib/tovernet/payments';
import { setEntryPoint } from '@/lib/tovernet/analytics';
import { SELF_SERVICE_SITE } from '@/lib/tovernet/selfService';
import Shop from './selfservice/Shop';

import { price as zl } from './studio/motion';
import Header from '@/components/site/Header';
import Footer from '@/components/site/Footer';
import { Faq } from '@/components/site/ui';
import BeautyPaths, { BEAUTY_KEYS } from '@/components/site/BeautyPaths';
import l from './loader.module.css';

/**
 * Niche landing page. The static HTML is the generic, indexable page with a sample
 * company. Opened from a letter or e-mail (fragment with a demo id), the same URL turns
 * into that company's personalised concept and pricing.
 */
export default function NichePage({ nicheKey }: { nicheKey: NicheKey }) {
  const niche = NICHE_BY_KEY[nicheKey];
  const offer = usePersonalOffer();
  // Offer link that failed: drop the pre-paint flag so the generic page and its notice show.
  useEffect(() => {
    if (offer.status === 'missing' || offer.status === 'error') document.documentElement.classList.remove('tv-offer');
  }, [offer.status]);
  // Generic (indexable) page: an industry-page visit, the first step of the self-service funnel.
  const generic = offer.status !== 'ready' && offer.status !== 'loading';
  useEffect(() => {
    if (!generic) return;
    setEntryPoint('industry_page', niche.key);
    track('industry_page_viewed', { niche: niche.key, variant: niche.variant });
  }, [generic, niche.key, niche.variant]);
  if (offer.status === 'ready' && offer.demo) return <OfferGate demo={offer.demo} track={offer.track} personalLink={offer.personalLink} />;
  if (offer.status === 'loading') return <OfferLoader />;

  const others = NICHES.filter((n) => n.key !== niche.key);
  const beauty = BEAUTY_KEYS.includes(niche.key);

  return (
    <>
    <script dangerouslySetInnerHTML={{ __html: OFFER_PRELOAD_SCRIPT }} />
    <OfferLoader className={l.pre} />
    <div lang="pl" className={`tn ${brandFonts} ${l.generic}`}>
      <a href="#tresc" className="tn-skip">Przejdź do treści</a>
      {(offer.status === 'missing' || offer.status === 'error') && (
        <div role="alert" className="tn-alert">
          {offer.status === 'error' ? 'Nie udało się załadować Twojego konceptu. Odśwież stronę za chwilę.' : 'Ten koncept wygasł albo został usunięty. Poniżej zobaczysz przykład, a o nowy możesz zapytać w formularzu.'}
        </div>
      )}
      <Header locale="pl" current="industries" />

      <main id="tresc">
        <section className="tn-section" aria-labelledby="niche-h">
          <div className="tn-container"><div className="tn-stack-6" style={{ maxWidth: '56rem' }}>
            <p className="tn-meta">Strony internetowe · {niche.label}</p>
            <h1 id="niche-h" className="tn-h1">{niche.h1}</h1>
            <p className="tn-lead">{niche.intro}</p>
            {INSTALMENTS_MARKETING && (
              <p className="tn-note" style={{ fontSize: 'var(--tn-type-body)' }}>
                <b>Zacznij od {zl(MARKETING_START.upfront)}.</b> Resztę płacisz w miesięcznych ratach, bez odsetek. Strona razem od {zl(MARKETING_START.total)}.
              </p>
            )}
            <div className="tn-actions">
              {/* Placement names kept from the old header so existing PostHog funnels stay continuous. */}
              {SELF_SERVICE_SITE && (
                <a href="#cennik" className="tn-btn tn-btn--primary" onClick={() => track('cta_clicked', { placement: 'landing_header_prices', page: niche.key })}>Cennik i zamówienie</a>
              )}
              <a href="#zapytanie" className={`tn-btn ${SELF_SERVICE_SITE ? 'tn-btn--secondary' : 'tn-btn--primary'}`} onClick={() => track('cta_clicked', { placement: 'landing_header', page: niche.key })}>Zapytaj o wycenę</a>
            </div>
          </div></div>
        </section>

        {beauty && <BeautyPaths nicheKey={niche.key} />}

        <section aria-label="Przykładowa strona" className="tn-section" style={{ paddingTop: 0 }}>
          <div className="tn-container">
            <p className="tn-meta" style={{ marginBottom: 'var(--tn-space-3)' }}>Przykład z fikcyjną firmą:</p>
            {/* Fictional sample company: excluded from index.md/index.json for AI agents. */}
            <div className="tn-sample" data-agent-exclude="">
              <ConceptSite company={{ ...niche.sample, krs: null }} variant={niche.variant} embedded />
            </div>
          </div>
        </section>

        <section className="tn-section tn-section--subtle" aria-labelledby="needs-h">
          <div className="tn-container">
            <div className="tn-sect-head"><h2 id="needs-h" className="tn-h2">Co ma znaczenie na takiej stronie</h2></div>
            <ul className="tn-plain tn-needs">
              {niche.needs.map(([title, text]) => (
                <li key={title} className="tn-stack-2"><h3 className="tn-h4">{title}</h3><p className="tn-muted">{text}</p></li>
              ))}
            </ul>
          </div>
        </section>

        {SELF_SERVICE_SITE && <Shop variant={niche.variant} entryPoint="industry_page" sample={niche.sample} />}

        <section className="tn-section" aria-labelledby="faq-h">
          <div className="tn-container">
            <div className="tn-sect-head"><h2 id="faq-h" className="tn-h2">Pytania</h2></div>
            <Faq items={niche.faq} />
          </div>
        </section>

        <section id="zapytanie" className="tn-section tn-section--subtle" aria-labelledby="ask-h">
          <div className="tn-container tn-split tn-split--top">
            <div className="tn-stack-4">
              <h2 id="ask-h" className="tn-h2">Zapytaj o wycenę</h2>
              <p className="tn-lead">Napisz, czym zajmuje się Twoja firma. Odpowiemy z propozycją zakresu i ceną. Nie obiecujemy pozycji w Google ani liczby zapytań, bo na to nie mamy pełnego wpływu.</p>
              <p>Albo zadzwoń: <a href={TOVERNET_PHONE.href} className="tn-num">{TOVERNET_PHONE.label}</a></p>
            </div>
            <InquiryForm tone="site" source={`landing:${niche.key}`} intro={`Zapytanie ze strony: ${niche.label}`} />
          </div>
        </section>

        <nav aria-labelledby="others-h" className="tn-section">
          <div className="tn-container">
            <h2 id="others-h" className="tn-h3" style={{ marginBottom: 'var(--tn-space-5)' }}>Strony dla innych branż</h2>
            <ul className="tn-plain tn-chips">
              {others.map((n) => <li key={n.key}><a href={n.path}>{n.label}</a></li>)}
            </ul>
          </div>
        </nav>
      </main>
      <Footer locale="pl" />
    </div>
    </>
  );
}
