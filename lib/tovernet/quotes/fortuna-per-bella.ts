import type { QuoteDefinition } from './pricing';

// First personal offer (inquiry 2026-11-25, /hodowcy form): Westie kennel, PL + EN, admin panel,
// dog profiles, pedigrees, galleries. Prices: ksiegai docs/plans/tovernet/30-custom-offers.md § 6.
// Data only. Any price or scope change: bump `version`.
// v1: still served on the customer's link and stored in her tovernet.quotes row. v2 (new copy and
// page design) is in fortuna-per-bella-v2.ts, on the owner's test link until approved; then switch
// the customer slug in registry.ts and her DB row together and delete this file and QuotePage.tsx.
export const fortunaPerBella: QuoteDefinition = {
  id: 'fortuna-per-bella',
  version: 1,
  validUntil: '2026-12-18',
  customer: {
    kennel: 'Fortuna per Bella',
    breed: 'West Highland White Terrier',
    greetingName: 'Pani Joanno',
  },
  intro: [
    'Dziękujemy za zapytanie o stronę dla hodowli Fortuna per Bella. Przygotowaliśmy tę ofertę specjalnie dla Ciebie, na podstawie tego, o co prosisz: wersja polska i angielska, panel do samodzielnej edycji, profile psów z rodowodami i galerie.',
    'Poniżej są trzy gotowe propozycje. Środkową polecamy dla hodowli Westie, która chce pokazywać mioty i trafiać także do kupujących z zagranicy. Każdą możesz dopasować, a cena zmienia się od razu, bez ukrytych kosztów.',
  ],
  packages: [
    {
      key: 'hodowla',
      name: 'Hodowla',
      headline: 'Elegancka wizytówka hodowli po polsku',
      priceMinor: 299000,
      revisionRounds: 2,
      facts: ['Strona główna, O nas, Nasze psy, Galeria, Kontakt', 'Do 8 profili psów', 'Wersja polska'],
      includes: ['panel', 'dogs', 'pedigrees', 'gallery', 'contact'],
    },
    {
      key: 'hodowla-pl-en',
      name: 'Hodowla PL + EN',
      headline: 'Pełna strona hodowli, także dla kupujących z zagranicy',
      priceMinor: 449000,
      revisionRounds: 3,
      facts: ['Wszystko z wersji Hodowla', 'Do 15 profili psów', 'Wersja polska i angielska'],
      includes: ['panel', 'dogs', 'pedigrees', 'gallery', 'contact', 'english', 'litters', 'achievements'],
      recommended: true,
    },
    {
      key: 'hodowla-plus',
      name: 'Hodowla Plus',
      headline: 'Wszystko, czego potrzebuje rozwinięta hodowla',
      priceMinor: 649000,
      revisionRounds: 4,
      facts: ['Wszystko z wersji PL + EN', 'Bez limitu profili psów', 'Aktualności z hodowli'],
      includes: ['panel', 'dogs', 'pedigrees', 'gallery', 'contact', 'english', 'litters', 'achievements', 'plans', 'tree', 'news'],
    },
  ],
  features: [
    { key: 'panel', name: 'Panel do samodzielnej edycji', description: 'Dodajesz psy, zdjęcia i mioty z telefonu, bez pisania do nas.', addonMinor: null },
    { key: 'dogs', name: 'Profile psów', description: 'Zdjęcia, imię z przydomkiem, data urodzenia, umaszczenie, badania.', addonMinor: null },
    { key: 'pedigrees', name: 'Rodowody i dokumenty psów', description: 'Do profilu psa możesz dołączyć posiadany rodowód w formie PDF lub zdjęcia do obejrzenia lub pobrania na stronie. Dane rodziców i dziadków możesz uzupełnić opcjonalnie.', addonMinor: null },
    { key: 'gallery', name: 'Galerie zdjęć', description: 'Albumy psów, miotów i wystaw, ładnie wyglądające na telefonie.', addonMinor: null },
    { key: 'contact', name: 'Formularz kontaktowy', description: 'Zapytania przychodzą prosto na Twój e-mail.', addonMinor: null },
    { key: 'english', name: 'Wersja angielska', description: 'Cała strona po angielsku, z przełącznikiem języka.', addonMinor: 99000 },
    { key: 'litters', name: 'Mioty i szczenięta', description: 'Planowane i urodzone mioty, szczenięta ze statusem: dostępny, zarezerwowany.', addonMinor: 69000 },
    { key: 'achievements', name: 'Osiągnięcia i wystawy', description: 'Tytuły, oceny i wyniki wystaw przy każdym psie.', addonMinor: 39000 },
    { key: 'plans', name: 'Plany hodowlane i lista oczekujących', description: 'Zapowiedzi skojarzeń i formularz zapisu na szczenię.', addonMinor: 59000 },
    { key: 'tree', name: 'Interaktywne drzewo przodków', description: 'Opcjonalna prezentacja trzech pokoleń przodków na stronie psa, na podstawie danych wpisanych w panelu. Nie jest potrzebna do publikowania skanu rodowodu.', addonMinor: 89000 },
    { key: 'news', name: 'Aktualności z hodowli', description: 'Krótkie wpisy o tym, co u Was słychać.', addonMinor: 19000 },
  ],
  extras: [
    { key: 'email', name: 'Poczta w domenie hodowli', description: 'Np. kontakt@fortunaperbella.pl, skonfigurowana u wybranego dostawcy.', unitMinor: 29000, maxQuantity: 1 },
    { key: 'import', name: 'Przeniesienie danych psów', description: 'Uzupełniamy profile psów, dodajemy zdjęcia i załączamy posiadane rodowody z Twoich plików lub skanów.', unitMinor: 19000, maxQuantity: 5, unit: 'za 10 psów' },
    { key: 'page', name: 'Dodatkowa podstrona', description: 'Np. o rasie, poradnik dla nowych właścicieli.', unitMinor: 19000, maxQuantity: 5 },
  ],
  roundPriceMinor: 29000,
  maxExtraRounds: 3,
  alwaysIncluded: [
    'Projekt pod Twoją hodowlę, nie gotowy szablon',
    'Strona szybka i czytelna na telefonie',
    'Podstawowe SEO: opisy dla Google, mapa strony, szybkie ładowanie',
    'Domena rejestrowana na Ciebie, certyfikat SSL',
    'Podgląd przed publikacją i Gwarancja zadowolenia',
  ],
  plans: [
    {
      key: 'utrzymanie',
      name: 'Utrzymanie',
      monthlyMinor: 4900,
      tagline: 'Strona i panel działają. Zmiany zamawiasz osobno.',
      points: ['Hosting strony i panelu, SSL', 'Codzienna kopia zapasowa', 'Aktualizacje bezpieczeństwa', 'Odnowienie domeny'],
    },
    {
      key: 'opieka',
      name: 'Opieka',
      monthlyMinor: 9900,
      tagline: 'Psy dodajesz sama w panelu, resztą zajmujemy się my.',
      points: ['Wszystko z Utrzymania', 'Do 30 minut zmian co miesiąc', 'Pomoc techniczna, gdy czegoś nie wiesz', 'Miesięczne podsumowanie odwiedzin'],
      recommended: true,
    },
    {
      key: 'rozwoj',
      name: 'Rozwój i widoczność',
      monthlyMinor: 39900,
      tagline: 'Systematyczna praca, żeby kupujący znajdowali Was w Google.',
      points: ['Wszystko z Opieki', 'Co miesiąc nowa podstrona lub artykuł', 'Wizytówka Google', 'Raport z Google co miesiąc'],
    },
  ],
  instalments: { count: 10, consumerFirstMinor: 70000 },
};
