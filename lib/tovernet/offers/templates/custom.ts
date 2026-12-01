// Custom offers, template v1: an individually configured commercial proposal on the service-v1
// engine. Staff supply the packages, services and (optionally) a subscription and testing
// environment as overrides. Defaults are only the neutral structure and safe payment options.

import type { OfferTemplate, ServiceOfferDefinition } from '../types';

const definition: ServiceOfferDefinition = {
  engine: 'service-v1',
  id: 'custom',
  version: 1,
  validUntil: '',
  currency: 'PLN',
  customer: { name: '', shortName: '', greeting: 'Dzień dobry,', audience: '' },
  hero: { kicker: 'Oferta Tovernet', title: '', lead: '', outcomes: [] },
  packages: [],
  services: [],
  arrangements: [
    { key: 'jednorazowo', name: 'Jednorazowo', tagline: 'Całość przy podpisaniu umowy.', upfront: { percent: 100 }, instalments: 0, upfrontWhen: 'przy podpisaniu umowy' },
    { key: 'polowa', name: 'Połowa i połowa', tagline: '50% przy podpisaniu umowy, reszta po miesiącu.', upfront: { percent: 50 }, instalments: 1, upfrontWhen: 'przy podpisaniu umowy' },
  ],
  recommendedArrangement: 'jednorazowo',
  subscription: null,
  trial: null,
  stages: [],
  demo: null,
  roadmap: [],
  risk: ['Akceptacja oferty nie pobiera opłat. Wiążąca jest dopiero podpisana umowa.'],
  faq: [],
  terms: [
    'Podane ceny są cenami końcowymi. Sprzedawca korzysta ze zwolnienia z VAT (art. 113 ust. 1 ustawy o VAT).',
    'Akceptacja oferty jest prośbą o przygotowanie umowy. Wiążące warunki określa umowa.',
  ],
  priceNote: 'Ceny końcowe, bez VAT (zwolnienie podmiotowe).',
};

export const customV1: OfferTemplate = {
  key: 'custom',
  version: 1,
  productLine: 'custom',
  engine: 'service-v1',
  title: 'Oferta indywidualna',
  description: 'Dowolny zakres: pakiety, usługi, warianty płatności, opcjonalnie abonament i środowisko testowe.',
  defaults: definition,
  required: ['validUntil', 'customer.name', 'customer.shortName', 'hero.title'],
};
