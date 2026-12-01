// Tovernet Websites, template v1: company websites from the live catalogue (tovernet.catalog_entries,
// checked 2026-11-27: Start 1 490, Firma 2 990, Pro 5 900 zł; plans 49 / 99 / 399 zł; 10 payments).
// Engine quote-v1 without page content, so it renders the first offer design (QuotePage, voice "ty").
// Prices are final (Tovernet is VAT-exempt).

import type { QuoteDefinition } from '../../quotes/pricing';
import type { OfferTemplate } from '../types';

const definition: QuoteDefinition = {
  id: 'websites',
  version: 1,
  validUntil: '',
  customer: { kennel: '', breed: '', greetingName: '' },
  intro: [],
  packages: [
    {
      key: 'start', name: 'Start', headline: 'Jedna dopracowana strona, która zbiera telefony i zapytania', priceMinor: 149000, revisionRounds: 1,
      facts: ['Strona główna do 6 sekcji', 'Przycisk „Zadzwoń” i formularz', '1 runda poprawek'], includes: ['contact'],
    },
    {
      key: 'firma', name: 'Firma', headline: 'Strona z podstronami usług i tekstami, które piszemy za Ciebie', priceMinor: 299000, revisionRounds: 2,
      facts: ['Strona główna + do 5 podstron', 'Teksty piszemy za Ciebie', '2 rundy poprawek'], includes: ['contact', 'texts', 'quote-form'], recommended: true,
    },
    {
      key: 'pro', name: 'Pro', headline: 'Rozbudowana strona z integracją i pracą nad widocznością', priceMinor: 590000, revisionRounds: 3,
      facts: ['Strona główna + do 12 podstron', 'Jedna integracja', '3 rundy poprawek'], includes: ['contact', 'texts', 'quote-form', 'integration', 'google-profile'],
    },
  ],
  features: [
    { key: 'contact', name: 'Formularz kontaktowy', description: 'Zapytania trafiają prosto na Twój e-mail.', addonMinor: null },
    { key: 'texts', name: 'Teksty stron', description: 'Piszemy teksty na podstawie ankiety, Ty je akceptujesz.', addonMinor: null },
    { key: 'quote-form', name: 'Formularz wyceny', description: 'Pola, których potrzebujesz, żeby wycenić zlecenie.', addonMinor: null },
    { key: 'integration', name: 'Integracja', description: 'Rezerwacje, mapa zasięgu albo CRM.', addonMinor: null },
    { key: 'google-profile', name: 'Wizytówka Google', description: 'Założona, uzupełniona i potwierdzona.', addonMinor: null },
    { key: 'booking', name: 'Rezerwacje online', description: 'Klient sam wybiera termin.', addonMinor: 69000 },
    { key: 'gsc', name: 'Google Search Console', description: 'Strona zgłoszona do Google, z raportem indeksowania.', addonMinor: 19000 },
  ],
  extras: [
    { key: 'page', name: 'Dodatkowa podstrona', description: 'Jedna podstrona w stylu strony, z Twoich tekstów i zdjęć.', unitMinor: 19000, maxQuantity: 10 },
    { key: 'email', name: 'Poczta w domenie', description: 'Na przykład kontakt@twojafirma.pl, u wybranego dostawcy poczty.', unitMinor: 29000, maxQuantity: 1 },
  ],
  roundPriceMinor: 29000,
  maxExtraRounds: 3,
  alwaysIncluded: [
    'Projekt dopasowany do Twojej firmy',
    'Strona szybka i wygodna na telefonie',
    'Podstawowe SEO: opisy dla Google, mapa strony, szybkie ładowanie',
    'Domena zarejestrowana na Twoją firmę i certyfikat SSL',
  ],
  plans: [
    { key: 'utrzymanie', name: 'Utrzymanie', monthlyMinor: 4900, tagline: 'Strona działa, jest bezpieczna i ma kopię zapasową.', points: ['Serwer i SSL', 'Codzienna kopia zapasowa', 'Aktualizacje bezpieczeństwa', 'Odnowienie domeny'] },
    { key: 'opieka', name: 'Opieka', monthlyMinor: 9900, tagline: 'Do 30 minut zmian co miesiąc, robimy je za Ciebie.', points: ['Wszystko z Utrzymania', '30 minut zmian w miesiącu', 'Pomoc e-mail'], recommended: true },
    { key: 'widocznosc', name: 'Widoczność lokalna', monthlyMinor: 39900, tagline: 'Co miesiąc nowa podstrona, wizytówka Google i raport.', points: ['Wszystko z Opieki', '1 nowa podstrona lub artykuł w miesiącu', 'Wizytówka Google', 'Raport miesięczny'] },
  ],
  instalments: { count: 10, consumerFirstMinor: 70000 },
};

export const websitesV1: OfferTemplate = {
  key: 'websites',
  version: 1,
  productLine: 'websites',
  engine: 'quote-v1',
  title: 'Tovernet Websites: strona firmowa',
  description: 'Pakiety Start / Firma / Pro z katalogu, plany po publikacji, 10 płatności.',
  defaults: { engine: 'quote-v1', definition },
  required: ['definition.validUntil', 'definition.customer.kennel', 'definition.customer.greetingName'],
};
