// Tovernet Związki, template v1: digital management system for a breeding association, sold as
// an outcome (the office runs without paper and chasing payments), not as hours or software access.
// Engine service-v1: implementation package + three payment arrangements + subscription after
// free months + a free testing environment. Acceptance prepares a contract; it never charges.
//
// Delivery statuses were checked against the Związki platform (pok-platform, branch `platforma`) on
// 2026-12-01. 'existing' = in production on the platform; 'implementation' = work we do for this
// association (or a capability that is built but goes live during the implementation);
// 'roadmap' = not built, never shown as included. Re-check before raising a template version.
// Prices are final (Tovernet is VAT-exempt, art. 113). Every amount is configurable per offer.

import type { OfferTemplate, ServiceOfferDefinition } from '../types';

const definition: ServiceOfferDefinition = {
  engine: 'service-v1',
  id: 'zwiazki',
  version: 1,
  validUntil: '',
  currency: 'PLN',
  customer: { name: '', shortName: '', greeting: 'Szanowni Państwo,', audience: 'Zarząd' },
  hero: {
    kicker: 'Tovernet Związki',
    title: 'Biuro związku bez papierów, bez przepisywania i bez dopytywania o wpłaty',
    lead: 'Rejestry, dokumenty, hodowcy i płatności w jednym miejscu. My konfigurujemy system pod zasady Związku, przenosimy uzgodnione dane i uczymy zespół. Państwo nie budują ani nie utrzymują własnego oprogramowania.',
    outcomes: [
      'Mniej pracy biura: hodowca sam sprawdza swoje zwierzęta, składa wnioski i płaci online.',
      'Mniej ręcznego przepisywania: dokumenty powstają z danych w rejestrze, z numeracją Związku.',
      'Jedno źródło informacji: hodowcy, zwierzęta, mioty, opłaty i historia zmian w jednym systemie.',
      'Przewidywalne koszty: jedna cena wdrożenia i stały abonament, bez opłat za liczbę logowań.',
    ],
  },
  packages: [
    {
      key: 'wdrozenie',
      name: 'Profesjonalne wdrożenie',
      headline: 'Uruchamiamy system za Państwa: konfiguracja, dane, wzory dokumentów, szkolenie i 90 dni wsparcia',
      priceMinor: 700000,
      recommended: true,
      benefits: [
        { title: 'Pełna konfiguracja Związku', text: 'Numeracja dokumentów, cennik opłat, rok składkowy i ustawienia biura według zasad Związku.', status: 'implementation' },
        { title: 'Wygląd i dane organizacji', text: 'Logo, kolory, nazwa i adres panelu Związku, także dla hodowców.', status: 'existing' },
        { title: 'Role i uprawnienia', text: 'Konta biura i zarządu z uprawnieniami, które Państwo ustalą. Każda zmiana zapisuje się w historii.', status: 'existing' },
        { title: 'Cyfrowy rejestr hodowców i zwierząt', text: 'Hodowcy, członkowie, hodowle, zwierzęta, mioty i składki w jednym rejestrze.', status: 'existing' },
        { title: 'Przeniesienie uzgodnionych danych', text: 'Przenosimy dane, które wspólnie wskażemy (np. arkusze hodowców i zwierząt). Zakres zapisujemy w umowie.', status: 'implementation' },
        { title: 'Wzory dokumentów i obieg wniosków', text: 'Dokumenty w układzie Związku, tworzone z danych w rejestrze, oraz wnioski hodowców z akceptacją biura.', status: 'implementation' },
        { title: 'Panel hodowcy', text: 'Hodowca loguje się przez internet, widzi swoje zwierzęta i opłaty, składa wnioski.', status: 'existing' },
        { title: 'Płatności online przez KsięgaI Pay', text: 'BLIK i karta. Wpłata od razu zmienia status opłaty. Pieniądze trafiają na konto Związku. Podłączamy konto płatności razem z Państwem.', status: 'existing' },
        { title: 'Szkolenie administracji', text: 'Szkolenie online dla biura i zarządu oraz krótka instrukcja.', status: 'implementation' },
        { title: 'Pomoc przy uruchomieniu', text: 'Jesteśmy z Państwem w dniu startu i w pierwszych tygodniach pracy na prawdziwych danych.', status: 'implementation' },
        { title: '90 dni wsparcia wdrożeniowego', text: 'Pytania, poprawki konfiguracji i drobne zmiany ustawień przez 90 dni od uruchomienia.', status: 'implementation' },
        { title: 'Pierwsze 3 miesiące działania w cenie', text: 'Abonament zaczyna się dopiero 3 miesiące po uruchomieniu produkcyjnym.', status: 'implementation' },
      ],
    },
    {
      key: 'samodzielnie',
      name: 'Samodzielny start',
      headline: 'Konfigurują Państwo system sami, z instrukcją i pomocą e-mail',
      priceMinor: 0,
      benefits: [
        { title: 'Ten sam system', text: 'Rejestry, panel hodowcy i płatności online jak przy wdrożeniu.', status: 'existing' },
        { title: 'Konfiguracja po Państwa stronie', text: 'Ustawienia, dane i wzory dokumentów wprowadzają Państwo sami.', status: 'existing' },
      ],
    },
  ],
  services: [
    { key: 'szablon', name: 'Dodatkowy wzór dokumentu', description: 'Kolejny dokument w układzie Związku, ponad wzory uzgodnione we wdrożeniu.', unitMinor: 20000, maxQuantity: 10, status: 'implementation' },
    { key: 'szkolenie', name: 'Dodatkowe szkolenie online', description: 'Na przykład dla nowej osoby w biurze albo dla hodowców.', unitMinor: null, maxQuantity: 1, status: 'implementation' },
    { key: 'rozwoj', name: 'Nowa funkcja na zamówienie', description: 'Funkcje spoza obecnego zakresu systemu. Wyceniamy po ustaleniu wymagań, osobnym aneksem.', unitMinor: null, maxQuantity: 1, status: 'roadmap' },
  ],
  arrangements: [
    { key: 'jednorazowo', name: 'Jednorazowo', tagline: 'Całość przy podpisaniu umowy.', upfront: { percent: 100 }, instalments: 0, upfrontWhen: 'przy podpisaniu umowy' },
    { key: 'etapowo', name: 'Etapowo', tagline: 'Wpłata na start i 5 rat miesięcznych.', upfront: { minor: 200000 }, instalments: 5, upfrontWhen: 'przy podpisaniu umowy' },
    { key: 'elastycznie', name: 'Elastycznie', tagline: 'Najniższa wpłata na start i 8 rat miesięcznych.', upfront: { percent: 20 }, instalments: 8, upfrontWhen: 'przy podpisaniu umowy' },
  ],
  recommendedArrangement: 'etapowo',
  subscription: {
    plans: [
      {
        key: 'platforma',
        name: 'Abonament platformy',
        monthlyMinor: 9900,
        from: true,
        points: ['Hosting w Unii Europejskiej', 'Kopie zapasowe', 'Bezpieczeństwo i aktualizacje platformy', 'Nowe funkcje udostępniane wszystkim związkom'],
        recommended: true,
      },
    ],
    freeMonths: 3,
    startsAt: 'production_activation',
    included: ['Hosting, kopie zapasowe, bezpieczeństwo i standardowe aktualizacje według wybranego pakietu.'],
    separate: [
      'Prowizje za płatności online (operator płatności i KsięgaI Pay), według cennika przekazanego przed włączeniem płatności.',
      'Nowe funkcje i prace na zamówienie, wyceniane osobno.',
    ],
  },
  trial: {
    days: null,
    limits: { animals: 100, breeders: 10 },
    limitLabels: { animals: 'zwierząt', breeders: 'hodowców' },
    automaticCharges: false,
    points: [
      'Bez limitu czasu i bez karty płatniczej.',
      'Do 100 zwierząt i 10 hodowców: wystarczy, żeby sprawdzić codzienną pracę biura i panel hodowcy.',
      'Środowisko testowe jest wyraźnie oznaczone i oddzielone od pracy produkcyjnej.',
      'Nic nie pobieramy automatycznie. Przejście na wersję produkcyjną następuje dopiero po akceptacji warunków handlowych, także gdy limit zostanie przekroczony.',
    ],
  },
  stages: [
    { title: 'Środowisko testowe', text: 'Sprawdzają Państwo system na własnych przykładach, bez opłat i bez limitu czasu.', when: 'od dziś' },
    { title: 'Akceptacja oferty', text: 'Wybierają Państwo sposób płatności. Przygotowujemy umowę do zatwierdzenia przez Zarząd. Akceptacja niczego nie pobiera.', when: 'gdy Zarząd zdecyduje' },
    { title: 'Konfiguracja i dane', text: 'Ustawiamy zasady Związku, wzory dokumentów i role, przenosimy uzgodnione dane.', when: 'po podpisaniu umowy' },
    { title: 'Szkolenie', text: 'Biuro i zarząd uczą się na własnych danych, zanim system zastąpi dotychczasową pracę.' },
    { title: 'Uruchomienie produkcyjne', text: 'Biuro pracuje w systemie, hodowcy dostają dostęp do panelu i płatności online.' },
    { title: '90 dni wsparcia i 3 miesiące w cenie', text: 'Pomagamy na co dzień. Abonament zaczyna się 3 miesiące po uruchomieniu.' },
  ],
  demo: null,
  roadmap: [],
  risk: [
    'Zanim cokolwiek Państwo zapłacą, mogą Państwo sprawdzić system w środowisku testowym.',
    'Akceptacja oferty nie pobiera opłat. Wiążąca jest dopiero umowa zatwierdzona przez Zarząd.',
    'Raty bez odsetek i bez dopłat. Każdy wariant płatności to razem dokładnie ta sama kwota.',
    'Dane Związku należą do Związku. Rejestr można wyeksportować do pliku.',
    'Przetwarzanie danych osobowych na podstawie umowy powierzenia (RODO).',
  ],
  faq: [
    { q: 'Czy musimy kupić wdrożenie?', a: 'Nie. System można skonfigurować samodzielnie. Wdrożenie oszczędza czas biura: konfigurację, przeniesienie danych i szkolenie robimy za Państwa.' },
    { q: 'Co, jeśli przekroczymy limit w wersji testowej?', a: 'Nic nie zostanie pobrane ani włączone automatycznie. Zaproponujemy przejście na wersję produkcyjną, a decyzja należy do Państwa.' },
    { q: 'Kiedy zaczyna się abonament?', a: 'Trzy miesiące po uruchomieniu produkcyjnym, nie od dnia założenia konta testowego.' },
    { q: 'Czy raty kosztują więcej?', a: 'Nie. Jednorazowo, etapowo i elastycznie to zawsze ta sama łączna kwota wdrożenia.' },
    { q: 'Co z funkcjami, których jeszcze nie ma?', a: 'Rozdzielamy to jasno: co działa dziś, co ustawiamy we wdrożeniu i co jest w planie rozwoju. Funkcje z planu rozwoju nie są częścią tej oferty, chyba że zamówią je Państwo osobno.' },
  ],
  terms: [
    'Podane ceny są cenami końcowymi. Sprzedawca korzysta ze zwolnienia z VAT (art. 113 ust. 1 ustawy o VAT).',
    'Akceptacja oferty jest prośbą o przygotowanie umowy. Wiążące warunki określa umowa zatwierdzona przez Zarząd.',
    'Raty wdrożenia są bez odsetek i dodatkowych opłat. Przy rezygnacji przed końcem rat pozostała część wdrożenia jest płatna zgodnie z umową.',
    'Abonament jest fakturowany osobno, co miesiąc, od końca okresu bez opłat.',
    'Wysokość abonamentu zależy od wielkości Związku (liczba hodowców, zwierząt i dokumentów). Pakiet potwierdzamy przed końcem okresu bez opłat.',
  ],
  priceNote: 'Ceny końcowe, bez VAT (zwolnienie podmiotowe).',
};

export const zwiazkiV1: OfferTemplate = {
  key: 'zwiazki',
  version: 1,
  productLine: 'zwiazki',
  engine: 'service-v1',
  title: 'Tovernet Związki: system dla związku hodowców',
  description: 'Środowisko testowe bez opłat, profesjonalne wdrożenie 7 000 zł w trzech wariantach płatności, abonament od 99 zł po 3 miesiącach.',
  defaults: definition,
  required: ['validUntil', 'customer.name', 'customer.shortName'],
};
