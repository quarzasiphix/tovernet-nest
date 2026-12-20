import BillingDetailsPage from '@/components/BillingDetailsPage';
import { billingMetadata } from '@/lib/billing-details';
import { sellerBillingDetails } from '@/lib/seller-billing';

export const metadata = billingMetadata('nl');
export default function Page() {
  return <BillingDetailsPage locale="nl" details={sellerBillingDetails('nl')} source="tovernet-online" />;
}
