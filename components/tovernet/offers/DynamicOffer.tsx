'use client';

// Offers stored in the database (tovernet.quotes, created in KsięgaI admin from a template):
// /oferta-indywidualna/?o=<slug>#<token>. The page is one static file; the offer snapshot comes
// from public-api tovernetQuote.offer, so a new customer offer needs no code change or site deploy.
// The token in the fragment signs the recipient in (useQuoteSession, tovernetQuote.login).
// Offers with a page of their own (lib/tovernet/quotes/registry.ts, Fortuna) keep their URLs.
//
// Admin preview of a draft: ?o=<slug>&p=<token> (tovernetOfferLink); service-v1 pages switch off
// acceptance and analytics. quote-v1 drafts render normally (their checkout refuses drafts server-side).
// Development only: ?podglad=<instance> renders a local instance (lib/tovernet/offers/instances)
// with acceptance and analytics switched off, for reviewing copy before the backend is deployed.

import { useEffect, useState } from 'react';
import { functionAction } from '@/lib/tovernet/api';
import { track } from '@/lib/tovernet/analytics';
import type { OfferContent } from '@/lib/tovernet/quotes/offer';
import type { QuoteDefinition } from '@/lib/tovernet/quotes/pricing';
import type { OfferRef } from '@/lib/tovernet/offers/events';
import type { ServiceOfferDefinition } from '@/lib/tovernet/offers/types';
import OfferPage from '@/components/tovernet/quote/OfferPage';
import QuotePage from '@/components/tovernet/quote/QuotePage';
import ServiceOfferPage from './ServiceOfferPage';

type Loaded =
  | { engine: 'service-v1'; slug: string; ref: OfferRef; definition: ServiceOfferDefinition; preview: boolean; accepted?: boolean }
  | { engine: 'quote-v1'; slug: string; ref: OfferRef; definition: QuoteDefinition; content: OfferContent | null; preview: boolean };

type PublicOffer = {
  slug: string; offer_id: string; template_key: string; template_version: number; product_line: string;
  engine: 'service-v1' | 'quote-v1'; definition: unknown; content: OfferContent | null; preview: boolean; state: string;
};

const SLUG_RE = /^[a-z0-9-]{8,80}$/;
const TOKEN_RE = /^[0-9a-f]{64}$/;

async function localPreview(name: string): Promise<Loaded | null> {
  if (process.env.NODE_ENV !== 'development') return null;
  const [{ TEMPLATES }, { resolveOffer }, instances] = await Promise.all([
    import('@/lib/tovernet/offers/templates'), import('@/lib/tovernet/offers/resolve'), import('@/lib/tovernet/offers/instances'),
  ]);
  const inst = instances.INSTANCES[name];
  if (!inst) return null;
  const r = resolveOffer(TEMPLATES, inst);
  const ref = { offerId: r.offerId, templateKey: r.templateKey, templateVersion: r.templateVersion, productLine: r.productLine };
  return r.definition.engine === 'service-v1'
    ? { engine: 'service-v1', slug: `podglad-${name}`, ref, definition: r.definition, preview: true }
    : { engine: 'quote-v1', slug: `podglad-${name}`, ref, definition: r.definition.definition, content: r.definition.content ?? null, preview: true };
}

export default function DynamicOffer() {
  const [state, setState] = useState<{ status: 'loading' | 'missing' | 'error' } | { status: 'ready'; offer: Loaded }>({ status: 'loading' });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const preview = params.get('podglad');
    const slug = params.get('o') ?? '';
    // Admin preview of a draft: ?o=<slug>&p=<preview token>. Removed from the address bar at once.
    const previewToken = params.get('p') ?? '';
    if (previewToken) {
      params.delete('p');
      window.history.replaceState(null, '', `${window.location.pathname}?${params.toString()}${window.location.hash}`);
    }
    (async () => {
      if (preview) {
        const local = await localPreview(preview);
        setState(local ? { status: 'ready', offer: local } : { status: 'missing' });
        return;
      }
      if (!SLUG_RE.test(slug)) { setState({ status: 'missing' }); return; }
      try {
        const { offer } = await functionAction<{ offer: PublicOffer | null }>('tovernetQuote.offer', {
          slug, ...(TOKEN_RE.test(previewToken) ? { previewToken } : {}),
        });
        if (!offer) { setState({ status: 'missing' }); track('offer_unavailable', { surface: 'dynamic' }); return; }
        const ref = { offerId: offer.offer_id, templateKey: offer.template_key, templateVersion: offer.template_version, productLine: offer.product_line };
        setState({
          status: 'ready',
          offer: offer.engine === 'service-v1'
            ? { engine: 'service-v1', slug, ref, definition: offer.definition as ServiceOfferDefinition, preview: offer.preview, accepted: !['published', 'viewed', 'package_selected', 'draft'].includes(offer.state) }
            : { engine: 'quote-v1', slug, ref, definition: offer.definition as QuoteDefinition, content: offer.content, preview: offer.preview },
        });
      } catch {
        setState({ status: 'error' });
        track('offer_load_failed', { surface: 'dynamic' });
      }
    })();
  }, []);

  if (state.status === 'loading') return <p style={{ padding: 32, textAlign: 'center', color: '#97A6BF' }}>Wczytujemy ofertę…</p>;
  if (state.status !== 'ready') {
    return (
      <main style={{ maxWidth: 560, margin: '0 auto', padding: '64px 16px', textAlign: 'center' }}>
        <h1>{state.status === 'missing' ? 'Ta oferta jest niedostępna' : 'Nie udało się wczytać oferty'}</h1>
        <p>{state.status === 'missing'
          ? 'Mogła wygasnąć albo zostać zastąpiona nowszą wersją. Napisz do nas, a prześlemy aktualną ofertę.'
          : 'Spróbuj odświeżyć stronę za chwilę.'} <a href="mailto:contact@tovernet.online">contact@tovernet.online</a></p>
      </main>
    );
  }
  const { offer } = state;
  if (offer.engine === 'service-v1') return <ServiceOfferPage def={offer.definition} slug={offer.slug} offer={offer.ref} preview={offer.preview} alreadyAccepted={offer.accepted} />;
  return offer.content
    ? <OfferPage def={offer.definition} content={offer.content} slug={offer.slug} />
    : <QuotePage def={offer.definition} slug={offer.slug} />;
}
