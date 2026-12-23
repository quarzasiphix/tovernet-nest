import { SELLER } from '@/lib/seller';
import type { BillingLocale } from '@/lib/billing-details';
import type { BillingDetails } from '@/components/BillingDetailsPage';

export function sellerBillingDetails(locale: BillingLocale): BillingDetails {
  return { name: SELLER.name, address: SELLER.street + ', ' + SELLER.postal + ' ' + SELLER.city, country: locale === 'pl' ? 'Polska' : locale === 'nl' ? 'Polen' : 'Poland', taxId: SELLER.nip, registrationId: SELLER.krs, email: SELLER.email };
}
