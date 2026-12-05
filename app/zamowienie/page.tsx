import type { Metadata } from 'next';
import OrderStatus from '@/components/tovernet/selfservice/OrderStatus';

export const metadata: Metadata = {
  title: 'Status zamówienia | Tovernet',
  robots: { index: false, follow: false, nocache: true },
};

export default function Page() {
  return <OrderStatus />;
}
