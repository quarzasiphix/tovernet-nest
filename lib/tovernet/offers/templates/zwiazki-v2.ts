// Tovernet Związki, template v2 (2026-12-01). Same engine and acceptance as v1 (service-v1); v1 stays
// for offers created from it. Changes: subscription catalogue with limits (Test/Start/Standard/Plus/
// Pro/Enterprise), month-by-month cost schedule, online payments section (KsięgaI Pay) with a fee
// calculator, a species block (one system for several species), demo account section and buttons.
//
// Facts behind the wording, checked 2026-12-01:
//   - Związki platform (pok-platform `platforma`, Tovernet project): registry, breeder panel, roles,
//     audit history, payment links (/zaplac), automatic "paid" status from KsięgaI Pay: existing.
//     Species module (species, org_species, cat vocabulary and breeds) is deployed; turning cats on
//     for an association and its cat documents are implementation work.
//   - KsięgaI Pay (ksiegai pay.fee_schedules, policy ksiegai_connect_v1, PLN): 0.8 %, min 1 zł,
//     max 8 zł, 0 below 20 zł. Direct charges on the association's own Stripe account (Accounts v2,
//     dashboard full, defaults.responsibilities.fees_collector = "stripe"): Stripe charges its own
//     fee to the association. Processor rates: stripe.com/pl/pricing read 2026-11-21.
//   - Monthly settlement statement from Tovernet is NOT built: shown as implementation wording only
//     where data already exists (Stripe dashboard), the statement itself is roadmap.
//   - Tovernet is VAT-exempt (art. 113 ust. 1), business profile in KsięgaI. KsięgaI's Stripe platform
//     account (receives the application fee) belongs to Tovernet sp. z o.o. (owner, 2026-12-01).
// Capacity of Plus/Pro/Enterprise is a commercial allowance, not a tested load: wording says so.
// Prices are configurable per offer (overrides) and per association (Związki org_entitlements).

import type { OfferTemplate, ServiceOfferDefinition } from '../types';
import { zwiazkiV1 } from './zwiazki';

const v1 = zwiazkiV1.defaults as ServiceOfferDefinition;

const CORE = ['Pełna funkcjonalność systemu', 'Hosting w UE, kopie zapasowe, bezpieczeństwo', 'Standardowe aktualizacje'];

const definition: ServiceOfferDefinition = {
  ...v1,
  version: 1,
  hero: {
    kicker: 'Tovernet Związki',
    title: 'Cały związek. Jeden system.',
    lead: 'Cyfrowa obsługa hodowców, zwierząt, dokumentacji i płatności — bez konieczności utrzymywania własnej infrastruktury informatycznej.',
    outcomes: [
      'Kompleksowe wdrożenie: 7 000 zł, także w ratach bez dopłat.',
      'Pierwsze 3 miesiące abonamentu gratis, liczone od uruchomienia systemu.',
      'Następnie od 99 zł miesięcznie.',
      'Bezpłatne środowisko testowe, bez limitu czasu.',
    ],
  },
  actions: [],
  demoAccount: null,
  feature: null,
  packages: [
    {
      key: 'wdrozenie',
      name: 'Kompleksowe wdrożenie',
      headline: 'Uruchamiamy system za Państwa: konfiguracja, dane, dokumenty, płatności, szkolenie i 90 dni opieki.',
      priceMinor: 700000,
      recommended: true,
      benefits: [
        { title: 'Dedykowana konfiguracja związku', text: 'Logo i barwy, ustawienia biura, role i uprawnienia administracji. Każda zmiana zapisuje się w historii.', status: 'implementation' },
        { title: 'Cyfrowa baza hodowców i zwierząt', text: 'Hodowcy, członkowie, hodowle, zwierzęta, mioty i składki w jednym rejestrze.', status: 'existing' },
        { title: 'Migracja danych', text: 'Przenosimy uzgodnione dotychczasowe rejestry (np. arkusze hodowców i zwierząt). Zakres zapisujemy w umowie.', status: 'implementation' },
        { title: 'Dokumentacja związku', text: 'Uzgodnione wzory dokumentów, rodowody i karty rejestracyjne w układzie Związku, tworzone z danych w rejestrze.', status: 'implementation' },
        { title: 'Automatyzacja obsługi administracyjnej', text: 'Wnioski hodowców z akceptacją biura, numeracja dokumentów, status opłat aktualizowany automatycznie po wpłacie online.', status: 'existing' },
        { title: 'Panel hodowcy', text: 'Hodowca loguje się przez przeglądarkę, widzi swoje zwierzęta, dokumenty i opłaty, składa wnioski.', status: 'existing' },
        { title: 'Płatności online', text: 'Konfiguracja KsięgaI Pay i podłączenie konta płatności Związku. BLIK i karta, wpłata od razu oznacza należność jako opłaconą.', status: 'existing' },
        { title: 'Szkolenie administracji', text: 'Szkolenie online dla biura i zarządu oraz pomoc w pierwszych tygodniach pracy.', status: 'implementation' },
        { title: 'Uruchomienie produkcyjne', text: 'Przejście na nowy system razem z Państwem, na prawdziwych danych.', status: 'implementation' },
        { title: '90 dni opieki wdrożeniowej', text: 'Pytania i poprawki w uzgodnionym zakresie wdrożenia przez 90 dni od uruchomienia.', status: 'implementation' },
        { title: '3 miesiące abonamentu gratis', text: 'Liczone od uruchomienia produkcyjnego, nie od założenia konta testowego ani podpisania umowy.', status: 'implementation' },
      ],
    },
  ],
  services: [
    { key: 'szablon', name: 'Dodatkowy wzór dokumentu', description: 'Kolejny dokument w układzie Związku, ponad wzory uzgodnione we wdrożeniu.', unitMinor: 20000, maxQuantity: 10, status: 'implementation' },
    { key: 'szkolenie', name: 'Dodatkowe szkolenie online', description: 'Na przykład dla nowej osoby w biurze albo dla hodowców.', unitMinor: null, maxQuantity: 1, status: 'implementation' },
    { key: 'rozwoj', name: 'Nowa funkcja na zamówienie', description: 'Rozwój poza uzgodnionym zakresem wdrożenia. Wyceniamy po ustaleniu wymagań, osobnym aneksem.', unitMinor: null, maxQuantity: 1, status: 'roadmap' },
  ],
  arrangements: [
    { key: 'jednorazowo', name: 'Jednorazowo', tagline: 'Całość przy podpisaniu umowy.', upfront: { percent: 100 }, instalments: 0, upfrontWhen: 'przy podpisaniu umowy' },
    { key: 'etapowo', name: 'Etapowo', tagline: 'Wpłata na start i 5 rat miesięcznych.', upfront: { minor: 200000 }, instalments: 5, upfrontWhen: 'przy podpisaniu umowy' },
    { key: 'elastycznie', name: 'Elastycznie', tagline: 'Najniższa wpłata na start i 8 rat miesięcznych.', upfront: { minor: 140000 }, instalments: 8, upfrontWhen: 'przy podpisaniu umowy' },
  ],
  recommendedArrangement: 'etapowo',
  subscription: {
    plans: [
      { key: 'test', name: 'Test', monthlyMinor: 0, selectable: false, limits: { animals: 100, breeders: 10, storageGb: 0.5 }, points: ['Środowisko testowe bez limitu czasu', 'Dokumenty oznaczone jako testowe', 'Płatności tylko w trybie testowym'] },
      { key: 'start', name: 'Start', monthlyMinor: 9900, recommended: true, limits: { animals: 10000, breeders: 100, storageGb: 5 }, points: CORE },
      { key: 'standard', name: 'Standard', monthlyMinor: 19900, limits: { animals: 50000, breeders: 500, storageGb: 15 }, points: CORE },
      { key: 'plus', name: 'Plus', monthlyMinor: 34900, limits: { animals: 250000, breeders: 2500, storageGb: 50 }, points: CORE },
      { key: 'pro', name: 'Pro', monthlyMinor: 59900, limits: { animals: 1000000, breeders: 10000, storageGb: 100 }, points: CORE },
      { key: 'enterprise', name: 'Enterprise', monthlyMinor: 99900, from: true, limits: { animals: null, breeders: null, storageGb: null }, points: [...CORE, 'Limity i warunki uzgadniane indywidualnie'] },
    ],
    freeMonths: 3,
    startsAt: 'production_activation',
    included: [
      'Każdy płatny pakiet obejmuje pełną funkcjonalność systemu, hosting, kopie zapasowe, bezpieczeństwo i standardowe aktualizacje.',
      'Bez limitu kont administracji i bez limitu generowanych dokumentów (w ramach uczciwego użytkowania).',
      'Pakiet różni się tylko pojemnością: liczbą zarejestrowanych zwierząt, aktywnych hodowców i miejscem na pliki.',
    ],
    separate: [
      'Opłaty za płatności online (operator płatności i KsięgaI Pay): patrz sekcja „Płatności”.',
      'Dodatkowe miejsce na pliki ponad pakiet, wyceniane przed włączeniem.',
      'Rozwój poza uzgodnionym zakresem wdrożenia, wyceniany osobno.',
    ],
  },
  trial: {
    days: null,
    limits: { animals: 100, breeders: 10, storageMb: 500 },
    limitLabels: { animals: 'zwierząt', breeders: 'hodowców', storageMb: 'MB plików' },
    automaticCharges: false,
    points: [
      'Bez limitu czasu i bez podawania danych płatniczych.',
      'Pełna podstawowa funkcjonalność: rejestr, panel hodowcy, dokumenty, płatności.',
      'Dokumenty testowe są wyraźnie oznaczone jako nieprodukcyjne.',
      'Płatności wyłącznie w trybie testowym: żadne prawdziwe pieniądze nie są pobierane.',
      'Po osiągnięciu limitu albo gdy zechcą Państwo pracować na prawdziwych danych, proponujemy uruchomienie produkcyjne. Nic nie pobieramy automatycznie.',
    ],
  },
  stages: [
    { title: 'Uzgodnienie zakresu i podpisanie umowy', text: 'Potwierdzamy zakres migracji, wzory dokumentów i sposób płatności.', when: 'grudzień 2026' },
    { title: 'Konfiguracja związku', text: 'Ustawienia, role, wygląd i płatności online.' },
    { title: 'Migracja danych i konfiguracja dokumentacji', text: 'Przenosimy uzgodnione rejestry i przygotowujemy wzory dokumentów.' },
    { title: 'Szkolenie oraz testy', text: 'Biuro i zarząd sprawdzają system na własnych danych, zanim zastąpi dotychczasową pracę.' },
    { title: 'Uruchomienie systemu', text: 'Biuro pracuje w systemie, hodowcy dostają dostęp do panelu i płatności online.', when: 'cel: 1 stycznia 2027' },
    { title: 'Opieka wdrożeniowa', text: '90 dni pomocy i poprawek. Abonament zaczyna się 3 miesiące po uruchomieniu.' },
  ],
  timeline: {
    signMonth: '2026-12',
    activationDate: '2027-01-01',
    costMonths: 12,
    note: 'Termin uruchomienia 1 stycznia 2027 jest celem: zależy od podpisania umowy, dostępności danych i gotowości do startu. Harmonogram przesuwa się razem z faktyczną datą uruchomienia.',
  },
  payments: {
    kicker: 'Płatności online',
    title: 'Płatności, które rozliczają się automatycznie.',
    lead: 'Hodowcy opłacają dokumenty, rodowody, składki i inne należności bezpośrednio w systemie związku. Dzięki KsięgaI Pay wpłata jest od razu przypisana do właściwej należności, bez ręcznego sprawdzania przelewów.',
    benefits: [
      { title: 'BLIK i karta', text: 'Najpopularniejsze metody płatności w Polsce.', status: 'existing' },
      { title: 'Indywidualne linki do płatności', text: 'Biuro wysyła hodowcy link do konkretnej należności.', status: 'existing' },
      { title: 'Automatyczne potwierdzenie', text: 'Po wpłacie należność zmienia status na „opłacone”, bez działania biura.', status: 'existing' },
      { title: 'Przypisanie do należności', text: 'Wpłata trafia do konkretnej opłaty hodowcy (np. rejestracja, składka).', status: 'existing' },
      { title: 'Historia transakcji', text: 'Każda płatność, zwrot i opłata widoczne w panelu konta płatności Związku.', status: 'existing' },
      { title: 'Wypłaty na rachunek Związku', text: 'Środki trafiają na konto płatności Związku i są wypłacane na jego rachunek bankowy.', status: 'existing' },
      { title: 'Konfiguracja w cenie wdrożenia', text: 'Podłączenie konta płatności i cennika opłat Związku robimy razem z Państwem.', status: 'implementation' },
    ],
    parties: [
      { name: 'Związek', role: 'Odbiorca płatności hodowców. Środki należą do Związku i są wypłacane na jego rachunek.' },
      { name: 'Stripe', role: 'Licencjonowany operator płatności. Przetwarza transakcje i prowadzi konto płatności Związku.' },
      { name: 'KsięgaI Pay', role: 'Infrastruktura płatności i rozliczeń: linki, potwierdzenia, przypisanie wpłat do należności.' },
      { name: 'Tovernet sp. z o.o.', role: 'Dostawca technologii i partner integracji. Nie przechowuje środków Związku i nie jest instytucją płatniczą.' },
    ],
    platformFee: { key: 'ksiegai', label: 'Opłata KsięgaI Pay', bps: 80, fixedMinor: 0, freeBelowMinor: 2000, minMinor: 100, maxMinor: 800 },
    processorFees: [
      { key: 'blik', label: 'BLIK', bps: 160, fixedMinor: 100 },
      { key: 'card', label: 'Karta (standardowa z EOG)', bps: 150, fixedMinor: 100 },
      { key: 'card_premium', label: 'Karta premium z EOG', bps: 190, fixedMinor: 100 },
    ],
    feeSource: 'Opłaty Stripe według cennika stripe.com/pl/pricing (stan na 21.11.2026). Stripe pobiera je bezpośrednio z płatności, na swoich warunkach.',
    otherFees: [
      'Zwrot płatności: opłata KsięgaI Pay wraca proporcjonalnie do zwróconej kwoty. Opłata operatora za pierwotną transakcję nie jest zwracana.',
      'Spór (chargeback) zgłoszony przez bank płacącego: opłata Stripe według jego cennika.',
      'Płatności w obcej walucie i karty spoza EOG: według cennika Stripe.',
      'Wypłaty na polski rachunek w PLN: bez dodatkowej opłaty KsięgaI Pay.',
    ],
    settlement: {
      title: 'Rozliczenie miesięczne',
      text: 'Dane do rozliczenia są dostępne od pierwszego dnia: raport opłat w systemie Związku oraz transakcje, zwroty, opłaty i wypłaty netto w panelu konta płatności.',
      items: ['Liczba zrealizowanych transakcji', 'Suma wpłat', 'Zwroty i korekty', 'Opłaty operatora płatności', 'Opłaty KsięgaI Pay', 'Środki wypłacone netto'],
      status: 'existing',
    },
    accounting: {
      title: 'Przejrzyste koszty, bez podwójnych opłat.',
      text: 'Opłata KsięgaI Pay jest pobierana automatycznie przy każdej płatności, więc nie wystawiamy za nią drugiego rachunku do zapłaty. Abonament i wdrożenie Tovernet fakturuje w Polsce, w złotych.',
      points: [
        'Opłata operatora płatności jest pobierana przez Stripe bezpośrednio od płatności, zgodnie z jego cennikiem.',
        'Opłata KsięgaI Pay jest potrącana automatycznie i widoczna przy każdej transakcji. Tovernet sp. z o.o. dokumentuje pobrane opłaty fakturą za miesiąc, bez dodatkowej płatności.',
        'Faktury Tovernet za wdrożenie i abonament: polska faktura, bez VAT (zwolnienie podmiotowe).',
      ],
    },
    notes: [
      'Trzy miesiące abonamentu gratis nie obejmują opłat za płatności online: te naliczane są od każdej transakcji.',
      'Opłaty za płatności są niezależne od ceny wdrożenia i abonamentu.',
    ],
    actions: [{ key: 'pay_product', label: 'KsięgaI Pay', url: 'https://www.ksiegai.pl/platnosci-online/', note: 'Strona produktu' }],
  },
  risk: [
    'Mogą Państwo sprawdzić system przed podpisaniem umowy, bez opłat.',
    'Akceptacja oferty nie pobiera opłat. Wiążąca jest dopiero umowa zatwierdzona przez Zarząd.',
    'Raty bez odsetek i bez dopłat. Każdy wariant płatności to łącznie 7 000 zł.',
    'Dane Związku należą do Związku. Rejestr można wyeksportować do pliku.',
    'Przetwarzanie danych osobowych na podstawie umowy powierzenia (RODO).',
  ],
  faq: [
    { q: 'Czy możemy przetestować system przed podpisaniem umowy?', a: 'Tak. Środowisko testowe jest bezpłatne i bez limitu czasu (do 100 zwierząt, 10 hodowców i 500 MB plików). Nie wymaga podania danych płatniczych.' },
    { q: 'Czy wdrożenie można opłacić w ratach?', a: 'Tak. Etapowo (2 000 zł i 5 × 1 000 zł) albo elastycznie (1 400 zł i 8 × 700 zł). Każdy wariant to łącznie 7 000 zł, bez odsetek i dopłat, z tym samym zakresem wdrożenia.' },
    { q: 'Co obejmuje abonament?', a: 'Pełną funkcjonalność systemu, hosting w UE, kopie zapasowe, bezpieczeństwo i standardowe aktualizacje. Pakiety różnią się tylko pojemnością.' },
    { q: 'Co się stanie po przekroczeniu limitu?', a: 'Nic nie zostanie usunięte ani ukryte. Wszystkie dotychczasowe rekordy pozostają dostępne. Zaproponujemy wyższy pakiet, a decyzja należy do Państwa. Niczego nie pobieramy automatycznie.' },
    { q: 'Czy można zmienić pakiet?', a: 'Tak, w każdej chwili, w górę lub w dół, od kolejnego okresu rozliczeniowego.' },
    { q: 'Czy dotychczasowe dane zostaną przeniesione?', a: 'Tak, w uzgodnionym zakresie. Przed podpisaniem umowy wspólnie ustalamy, które rejestry przenosimy.' },
    { q: 'Czy hodowcy muszą instalować dodatkowe oprogramowanie?', a: 'Nie. Panel hodowcy działa w przeglądarce, na telefonie i komputerze.' },
    { q: 'Jak działają płatności online?', a: 'Hodowca płaci BLIK-iem lub kartą przez link albo w panelu. Płatność przetwarza Stripe, środki trafiają na konto płatności Związku, a KsięgaI Pay automatycznie oznacza należność jako opłaconą. Opłaty za transakcje są podane w sekcji „Płatności”.' },
    { q: 'Co stanie się z naszymi danymi po zakończeniu współpracy?', a: 'Dane należą do Związku. Przekazujemy pełny eksport rejestru, a po jego potwierdzeniu usuwamy dane zgodnie z umową powierzenia.' },
  ],
  terms: [
    'Ceny są cenami końcowymi. Tovernet sp. z o.o. korzysta ze zwolnienia z VAT (art. 113 ust. 1 ustawy o VAT): faktury bez VAT.',
    'Akceptacja oferty jest prośbą o przygotowanie umowy. Wiążące warunki określa umowa zatwierdzona przez Zarząd.',
    'Raty wdrożenia są bez odsetek i dodatkowych opłat. Przy rezygnacji przed końcem rat pozostała część wdrożenia jest płatna zgodnie z umową.',
    'Abonament jest fakturowany co miesiąc, od końca 3 miesięcy bez opłat liczonych od uruchomienia produkcyjnego.',
    'Opłaty za płatności online są niezależne od wdrożenia i abonamentu i nie są objęte okresem bez opłat.',
    'Rozwój poza uzgodnionym zakresem wdrożenia jest wyceniany osobno, aneksem.',
    'Pojemność pakietów Plus, Pro i Enterprise potwierdzamy przed ich uruchomieniem dla danego Związku.',
  ],
  priceNote: 'Ceny końcowe, bez VAT (zwolnienie podmiotowe).',
};

export const zwiazkiV2: OfferTemplate = {
  key: 'zwiazki',
  version: 2,
  productLine: 'zwiazki',
  engine: 'service-v1',
  title: 'Tovernet Związki v2: system dla związku hodowców',
  description: 'Wdrożenie 7 000 zł w trzech wariantach płatności, 3 miesiące gratis od uruchomienia, abonament od 99 zł (Start–Enterprise), środowisko testowe, płatności KsięgaI Pay z kalkulatorem opłat.',
  defaults: definition,
  required: ['validUntil', 'customer.name', 'customer.shortName'],
};
