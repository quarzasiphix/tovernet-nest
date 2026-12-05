import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import PricingPage from '@/components/tovernet/selfservice/PricingPage';
import { SELF_SERVICE_SITE } from '@/lib/tovernet/selfService';

const title = 'Cennik stron internetowych dla firm | Tovernet';
const description = 'Pakiety Start, Firma i Pro, plany po publikacji i dodatki. Zamów stronę online, bez zakładania konta, albo zapytaj o wycenę.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: 'https://tovernet.online/cennik/' },
  openGraph: { title, description, url: 'https://tovernet.online/cennik/', locale: 'pl_PL', type: 'website' },
  robots: { index: SELF_SERVICE_SITE, follow: true },
};

export default function Page() {
  // Built only with the self-service shop on (32-self-service-purchase.md); otherwise 404.
  if (!SELF_SERVICE_SITE) notFound();
  return <PricingPage />;
}
