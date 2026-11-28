import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import OfferPage from '@/components/tovernet/quote/OfferPage';
import QuotePage from '@/components/tovernet/quote/QuotePage';
import { QUOTES } from '@/lib/tovernet/quotes/registry';

// Personal offers (ksiegai docs/plans/tovernet/30-custom-offers.md). Unlisted: unguessable slug,
// noindex, not in the sitemap. Static export: one page per entry in QUOTES.
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(QUOTES).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const offer = QUOTES[params.slug];
  return {
    title: offer ? `Oferta dla ${offer.def.customer.kennel} | Tovernet` : 'Oferta | Tovernet',
    robots: { index: false, follow: false, nocache: true },
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  const offer = QUOTES[params.slug];
  if (!offer) notFound();
  return offer.content
    ? <OfferPage def={offer.def} content={offer.content} slug={params.slug} />
    : <QuotePage def={offer.def} slug={params.slug} />;
}
