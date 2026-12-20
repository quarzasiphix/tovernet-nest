import BillingDetailsPage from '@/components/BillingDetailsPage';
import { billingMetadata } from '@/lib/billing-details';
import { sellerBillingDetails } from '@/lib/seller-billing';
import { notFound } from 'next/navigation';
import { unstable_setRequestLocale } from 'next-intl/server';

export const metadata = billingMetadata('pl');
export default function Page({ params: { locale } }: { params: { locale: string } }) {
  if (locale !== 'pl') notFound();
  unstable_setRequestLocale(locale);
  return <BillingDetailsPage locale="pl" details={sellerBillingDetails('pl')} source="tovernet-online" />;
}
