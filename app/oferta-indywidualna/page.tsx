import type { Metadata } from 'next';
import DynamicOffer from '@/components/tovernet/offers/DynamicOffer';

// Personal offers from the database: /oferta-indywidualna/?o=<slug>#<token>.
// Unlisted (noindex, not in the sitemap). Architecture: docs/offers/README.md.
export const metadata: Metadata = {
  title: 'Oferta | Tovernet',
  robots: { index: false, follow: false, nocache: true },
};

export default function Page() {
  return <DynamicOffer />;
}
