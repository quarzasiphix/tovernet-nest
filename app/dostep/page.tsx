import type { Metadata } from 'next';
import AccessRedeem from '@/components/tovernet/selfservice/AccessRedeem';

export const metadata: Metadata = {
  title: 'Dostęp do zamówienia | Tovernet',
  robots: { index: false, follow: false, nocache: true },
};

export default function Page() {
  return <AccessRedeem />;
}
