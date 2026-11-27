import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import QuotePage from '@/components/tovernet/quote/QuotePage';
import { QUOTES } from '@/lib/tovernet/quotes/fortuna-per-bella';

// Personal offers (ksiegai docs/plans/tovernet/30-custom-offers.md). Unlisted: unguessable slug,
// noindex, not in the sitemap. Static export: one page per entry in QUOTES.
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(QUOTES).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const def = QUOTES[params.slug];
  return {
    title: def ? `Oferta dla ${def.customer.kennel} | Tovernet` : 'Oferta | Tovernet',
    robots: { index: false, follow: false, nocache: true },
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  const def = QUOTES[params.slug];
  if (!def) notFound();
  return <QuotePage def={def} slug={params.slug} />;
}
