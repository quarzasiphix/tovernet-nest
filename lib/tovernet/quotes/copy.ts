// Reusable Tovernet copy for personal offers: design process, guarantee, revision rounds, monthly
// care, payments, terms. Customer-specific text lives in the offer's content (offer.ts), and copy
// for a kind of customer in verticals/*. One object per form of address (OfferVoice): Polish
// verbs follow the gender, so a new voice ('pan', 'wy') is a full copy, checked by the type.
//
// Commercial rules stated here must match the definition and the plan
// (ksiegai docs/plans/tovernet/30-custom-offers.md § 4, 5, 6c, 7). Rules marked "D…" in that plan
// are owner decisions: change the text only together with the decision.

import type { OfferVoice } from './offer';

export const fmtDate = (ymd: string) =>
  new Date(`${ymd}T12:00:00`).toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' });

/** Polish plural: 1 runda, 2–4 rundy, 5+ rund (12–14 rund). */
export function plural(n: number, one: string, few: string, many: string) {
  if (n === 1) return one;
  const d = n % 10;
  const t = n % 100;
  return d >= 2 && d <= 4 && (t < 12 || t > 14) ? few : many;
}
export const rounds = (n: number) => `${n} ${plural(n, 'runda', 'rundy', 'rund')} poprawek`;
export const roundsAcc = (n: number) => `${n} ${plural(n, 'rundę', 'rundy', 'rund')} poprawek`;
export const pages = (n: number) => `${n} ${plural(n, 'podstrona', 'podstrony', 'podstron')}`;
export const directions = (n: number) => (n === 1 ? '1 propozycja wyglądu' : `${n} ${plural(n, 'propozycja', 'propozycje', 'propozycji')} wyglądu`);

const pani = {
  reassurance: [
    'Projekt tylko dla Pani hodowli, bez gotowych szablonów',
    'Najpierw podgląd, publikacja dopiero po Pani akceptacji',
    'Gwarancja zadowolenia ze zwrotem wpłat',
    'Płatność w 10 częściach, bez odsetek',
  ],

  nav: { validUntil: (d: string) => `Oferta ważna do ${d}` },

  request: { kicker: 'Pani zapytanie' },

  design: {
    kicker: 'Projekt',
    title: 'Zaprojektujemy stronę tylko dla Pani hodowli',
    intro: 'Nie sprzedajemy gotowych szablonów. Każdą stronę projektujemy od początku, dla konkretnej hodowli i jej psów, tak żeby od pierwszego spojrzenia było widać, czyja to hodowla.',
    steps: [
      { title: 'Pani kolory i styl', text: 'Zaczynamy od rozmowy: jakie kolory i nastrój są Pani bliskie, jakie strony innych hodowli się Pani podobają, czy ma Pani logo. Na tej podstawie projektujemy.' },
      { title: 'Propozycje wyglądu', text: (dirs: number) => `Na start pokazujemy ${directions(dirs)} strony głównej. Wybiera Pani kierunek, a my projektujemy w nim całą stronę.` },
      { title: 'Prawdziwa strona, nie obrazek', text: 'Podgląd to działająca strona pod roboczym adresem. Można ją obejrzeć na telefonie i komputerze, pokazać bliskim, kliknąć w każde miejsce.' },
      { title: 'Decyzja należy do Pani', text: 'Publikujemy stronę dopiero wtedy, gdy ją Pani zaakceptuje.' },
    ],
    portfolioNote: (kennel: string) => `Każda z tych stron wygląda inaczej, bo każdą zaprojektowaliśmy dla innej hodowli. Strona ${kennel} też będzie wyglądać po swojemu.`,
  },

  guarantee: {
    title: 'Gwarantujemy, że strona będzie się Pani podobać.',
    lead: 'Zanim cokolwiek opublikujemy, zobaczy Pani gotową stronę z Pani psami i zdjęciami. Zmiany zgłasza Pani w rundach poprawek, a my wprowadzamy je i pokazujemy nową wersję.',
    refund: (n: number) => `Jeśli po wykorzystaniu ${n === 1 ? 'rundy poprawek' : `${n} rund poprawek`} strona nadal nie będzie się Pani podobać, może Pani zrezygnować przed publikacją. Zwrócimy wtedy wszystkie wpłaty za stronę w ciągu 14 dni.`,
    termsTitle: 'Warunki gwarancji',
    terms: [
      'Gwarancja obowiązuje do chwili, gdy zaakceptuje Pani stronę do publikacji.',
      'Najpierw wykorzystujemy rundy poprawek z wybranej wersji. Dzięki temu mamy uczciwą szansę dopasować stronę do Pani oczekiwań.',
      'Zwracamy wszystkie wpłaty za stronę z tego zamówienia, także za dodatki i dokupione rundy.',
      'Nie zwracamy kosztów, które za Pani zgodą ponieśliśmy u innych firm, na przykład rejestracji domeny na Pani nazwisko. Domena zostaje Pani.',
      'Nie zwracamy nowych funkcji zamówionych osobno w trakcie projektu i już wykonanych.',
      'Po zwrocie nie publikujemy strony, a jej projekt zostaje u nas. Pani zdjęcia i materiały oddajemy albo usuwamy, tak jak Pani zdecyduje.',
      'Z gwarancji można skorzystać raz. Nie ogranicza ona Pani praw wynikających z przepisów, w tym prawa do odstąpienia od umowy.',
    ],
  },

  process: {
    kicker: 'Współpraca',
    title: 'Jak będziemy pracować',
    steps: [
      { title: 'Rozmowa i materiały', text: 'Ustalamy kolory, styl i treści. Zdjęcia i informacje o psach przesyła Pani w panelu klienta. Jeśli czegoś brakuje, pomożemy.' },
      { title: 'Propozycje wyglądu', text: 'Pokazujemy propozycje strony głównej, a Pani wybiera kierunek.' },
      { title: 'Pierwszy podgląd', text: 'Działająca strona pod roboczym adresem, z Pani psami i zdjęciami.' },
      { title: 'Rundy poprawek', text: 'Zbiera Pani uwagi w jedną listę, my je wprowadzamy i pokazujemy nową wersję.' },
      { title: 'Akceptacja i publikacja', text: 'Gdy strona się Pani podoba, akceptuje ją Pani, a my publikujemy ją pod Pani domeną.' },
    ],
  },

  rounds: {
    title: 'Czym jest runda poprawek',
    lead: 'Runda poprawek to cała lista zmian zebrana naraz, a nie pojedyncza poprawka.',
    example: 'Przykład: ogląda Pani podgląd i zapisuje wszystko, co chce zmienić: inny kolor przycisków, większe zdjęcie na początku, krótszy opis hodowli, inną kolejność psów. Wysyła Pani tę listę jednym zgłoszeniem, a my wprowadzamy wszystkie zmiany i pokazujemy nową wersję. To jedna runda.',
    kinds: {
      ours: { title: 'Nasz błąd', text: 'Coś działa albo wygląda inaczej, niż ustaliliśmy. Poprawiamy bezpłatnie i nie liczymy tego jako rundy.' },
      round: { title: 'Runda poprawek', text: (price: string) => `Zmiany w ustalonym zakresie: kolory, układ, teksty, zdjęcia, kolejność. Liczba rund zależy od wersji strony, a kolejną można dokupić za ${price}.` },
      feature: { title: 'Nowa funkcja', text: 'Coś spoza ustalonego zakresu, na przykład sklep albo rezerwacje online. Najpierw podajemy cenę, a robimy to dopiero po Pani zgodzie.' },
    },
    pause: 'Nie musi się Pani spieszyć. Jeśli przez 14 dni nie dostaniemy uwag, przypomnimy się i wstrzymamy harmonogram projektu do Pani odpowiedzi. Runda nie przepada.',
  },

  packages: {
    kicker: 'Wersje strony',
    title: 'Trzy wersje strony',
    intro: 'Różnią się liczbą zaprojektowanych podstron, funkcjami i liczbą rund poprawek. Każdą można dopasować, a cena zmienia się od razu.',
    recommended: 'Polecamy',
    designedPages: (n: number) => `${pages(n)} zaprojektowanych od podstaw`,
    directions: (n: number) => directions(n),
    languages: (l: string) => `Język: ${l}`,
    rounds: (n: number) => rounds(n),
    unlimited: 'Profile psów bez limitu',
    instalmentLine: {
      consumer: (first: string, each: string, exact: boolean) => `albo ${first} na start i 9 płatności po ${exact ? '' : 'ok. '}${each}`,
      business: (each: string, exact: boolean) => (exact ? `albo 10 płatności po ${each}` : `albo 10 płatności po ok. ${each}`),
    },
    instalmentNote: { consumer: 'Raty liczymy dla zakupu prywatnego.', business: 'Raty liczymy dla zakupu na firmę.' },
    choose: 'Wybieram',
    chosen: 'Wybrana',
    included: 'W tej wersji',
    pagesTitle: 'Co liczy się jako podstrona?',
  },

  customise: {
    title: 'Chce Pani coś dodać?',
    intro: 'Wszystko, co jest w wybranej wersji, ma Pani w cenie. Poniżej to, co można dołożyć.',
    open: 'Pokaż dodatki',
    inPrice: 'w cenie',
    features: 'Funkcje',
    extras: 'Dodatki',
    extraRounds: 'Dodatkowe rundy poprawek',
    extraRoundsText: (inPkg: number, price: string) => `W wybranej wersji ma Pani ${roundsAcc(inPkg)}. Każda kolejna kosztuje ${price}. Można ją też dokupić później, w trakcie projektu.`,
    less: (label: string) => `${label}: mniej`,
    more: (label: string) => `${label}: więcej`,
  },

  plans: {
    kicker: 'Po publikacji',
    title: 'Opieka nad stroną',
    intro: 'Stronę kupuje Pani raz. Żeby działała w internecie, potrzebuje jeszcze miejsca na serwerze i opieki. To osobna, miesięczna usługa, która zaczyna się w dniu publikacji, nie wcześniej.',
    minimum: 'Żeby strona była dostępna w internecie, potrzebny jest co najmniej plan Strona online.',
    month: '/mies.',
    recommended: 'Polecamy',
    independence: 'Opieka jest niezależna od płatności za stronę. Plan może Pani zmienić albo zawiesić od kolejnego okresu rozliczeniowego, zgodnie z regulaminem usług. Płatności za stronę biegną wtedy bez zmian.',
    pause: {
      title: 'Przerwa',
      price: '0 zł/mies.',
      lead: 'Na czas przerwy w hodowli albo dłuższego wyjazdu. Plan można zawiesić bez opłat, po publikacji strony.',
      points: [
        'Strona jest wyłączona. W jej miejscu pokazujemy krótką informację o przerwie.',
        'Dane, zdjęcia i panel przechowujemy do 12 miesięcy. Panel działa w tym czasie tylko do odczytu.',
        'Domena zostaje Pani. Jeśli w czasie przerwy przypada jej odnowienie, opłaca je Pani po cenie rejestratora.',
        'Wznowienie jest bez opłat, w cenie wybranego planu. Strona wraca w ciągu 1 dnia roboczego.',
        'Przerwa nie wstrzymuje płatności za stronę.',
      ],
    },
  },

  payments: {
    kicker: 'Płatność',
    title: 'Jak zapłacić za stronę',
    intro: 'Cena strony jest taka sama przy każdej formie płatności. Bez odsetek, prowizji i dodatkowych opłat.',
    buyer: 'Kupuję jako',
    buyerTypes: { consumer: 'osoba prywatna', business: 'firma' },
    options: {
      instalments: {
        label: 'W 10 płatnościach',
        consumer: (first: string, each: string, last: string | null) => `${first} przy zamówieniu, potem 9 płatności po ${each}${last ? ` (ostatnia ${last})` : ''}`,
        business: (each: string, last: string | null) => `10 płatności po ${each}${last ? ` (ostatnia ${last})` : ''}`,
      },
      split: { label: 'Połowa teraz, połowa po akceptacji', hint: (a: string, b: string) => `${a} przy zamówieniu, ${b} gdy zaakceptuje Pani stronę` },
      full: { label: 'Całość przy zamówieniu', hint: (t: string) => `${t} jednorazowo` },
    },
    timeline: {
      today: 'Przy zamówieniu',
      afterApproval: 'Po akceptacji strony',
      monthly: (n: number, each: string) => `${n} × ${each}, co miesiąc`,
      once: (a: string) => a,
      total: 'Razem za stronę',
      plan: 'Od publikacji, osobno',
    },
    facts: {
      instalments: [
        'Kolejne płatności zaczynają się miesiąc po tym, jak zaakceptuje Pani gotową stronę.',
        'Po 10. płatności strona jest w całości opłacona i płatności za nią się kończą.',
        'Resztę może Pani spłacić w każdej chwili, bez opłat.',
      ],
      consumerFirst: (first: string) => `${first} na start to część ceny strony, nie dodatkowa opłata.`,
      split: ['Drugą połowę płaci Pani dopiero wtedy, gdy strona się Pani podoba i ją Pani zaakceptuje.'],
      full: ['Jedna płatność i strona jest opłacona.'],
      plan: (plan: string, price: string) => `Opieka nad stroną (${plan}, ${price}/mies.) to osobna opłata, od dnia publikacji.`,
    },
    schedule: { show: (n: number) => `Pokaż wszystkie ${n} płatności`, hide: 'Zwiń harmonogram' },
  },

  summary: {
    title: 'Pani wybór',
    website: 'Strona',
    total: 'Razem za stronę',
    totalNote: 'Cena końcowa. Nie doliczamy VAT (zwolnienie podmiotowe).',
    today: 'Przy zamówieniu',
    later: (n: number, each: string) => (n === 1 ? `Potem ${each} po akceptacji strony.` : `Potem ${n} płatności po ok. ${each}, co miesiąc od miesiąca po akceptacji strony.`),
    plan: 'Opieka po publikacji',
    planNote: 'Osobno, od dnia publikacji.',
    toggleToday: 'Na start',
    toggleTotal: 'Strona',
  },

  next: {
    kicker: 'Następny krok',
    signedIn: {
      title: 'Zamówienie',
      text: (first: string) => `Na następnym ekranie poda Pani dane do umowy i wybierze, jak zapłacić pierwszą płatność (${first}). Zamówienie staje się wiążące dopiero po kliknięciu przycisku płatności.`,
      cta: 'Przejdź do zamówienia',
    },
    anonymous: {
      title: 'Chcę tę wersję',
      text: 'Może Pani wysłać nam swój wybór i pytania. To nie jest zamówienie ani płatność. Odpiszemy w ciągu 1 dnia roboczego z linkiem do zamówienia.',
      linkFailed: 'Ten osobisty link wygasł albo oferta jest już opłacona. Może Pani wysłać nam swój wybór, a odezwiemy się z nowym linkiem.',
      name: 'Imię i nazwisko',
      email: 'E-mail',
      phone: 'Telefon',
      optional: '(opcjonalnie)',
      message: 'Wiadomość',
      messagePlaceholder: 'Na przykład termin, na którym Pani zależy, albo pytanie',
      consent: 'Proszę o kontakt w sprawie wybranej wersji. Dane przetwarzamy wyłącznie, żeby odpowiedzieć na to zgłoszenie',
      privacy: 'polityka prywatności',
      submit: 'Wysyłam wybór, bez zobowiązań',
      sending: 'Wysyłam…',
      sent: (email: string) => `Dziękujemy! Mamy Pani wybór. W ciągu 1 dnia roboczego odpiszemy na ${email}. Do tego czasu nic Pani nie płaci.`,
      error: 'Nie udało się wysłać. Proszę spróbować ponownie albo napisać na',
    },
  },

  terms: {
    title: 'Szczegóły i warunki',
    intro: 'Wszystko, co ważne, jest wyżej. Tutaj dokładne zasady, gdyby chciała Pani je sprawdzić.',
    always: 'Co jest zawsze w cenie',
    pages: 'Co liczy się jako podstrona',
    pagesText: (examples: string, generated: string, price: string) => [
      `Podstrona to osobno zaprojektowana strona, na przykład ${examples}.`,
      `${generated} tworzą się automatycznie z danych w panelu i nie liczą się do limitu.`,
      'Wersja angielska tych samych podstron nie liczy się osobno.',
      `Dodatkową podstronę można dodać za ${price}.`,
    ],
    guarantee: 'Warunki gwarancji',
    rounds: 'Rundy poprawek',
    payments: 'Płatności',
    paymentsText: [
      'Cena strony jest stała i nie zależy od formy płatności. Nie doliczamy odsetek, prowizji ani opłat za płatność w częściach.',
      'Płatności 2–10 zaczynają się miesiąc po akceptacji strony do publikacji, co miesiąc tego samego dnia.',
      'Pozostałą kwotę można spłacić w każdej chwili, bez opłat.',
      'Za każdą płatność dostaje Pani dokument sprzedaży e-mailem.',
    ],
    plans: 'Opieka i przerwa',
    withdrawal: 'Odstąpienie od umowy (zakup prywatny)',
    withdrawalText: 'Kupując jako osoba prywatna, może Pani odstąpić od umowy w ciągu 14 dni bez podania przyczyny. Bez Pani prośby zaczynamy pracę po tych 14 dniach. Jeśli poprosi Pani o wcześniejszy start, a potem odstąpi od umowy, zapłaci Pani tylko za wykonaną część.',
    validity: 'Ważność oferty',
    validityText: (d: string) => `Oferta i ceny są ważne do ${d}.`,
  },

  paid: {
    title: 'Dziękujemy, zaczynamy!',
    text: 'Pierwsza płatność jest opłacona. W ciągu 1 dnia roboczego odezwiemy się, żeby ustalić materiały i termin pierwszego podglądu.',
    contact: 'W razie pytań prosimy dzwonić:',
    or: 'albo pisać:',
  },
};

export type OfferCopy = typeof pani;
export const OFFER_COPY: Record<OfferVoice, OfferCopy> = { pani };

// ---------------------------------------------------------------------------------------------
// Checkout (QuoteCheckout.tsx). 'ty' is the voice of the first offers (definition v1, no content).

const checkoutTy = {
  errors: {
    quote_changed: 'Oferta została zaktualizowana. Odśwież stronę i sprawdź wybór.',
    price_changed: 'Cena się zmieniła. Odśwież stronę i sprawdź wybór.',
    quote_unavailable: 'Ta oferta jest niedostępna dla tego konta. Otwórz ją z linku w e-mailu od nas.',
    quote_already_paid: 'Ta oferta jest już opłacona. Dziękujemy!',
    invalid_nip: 'Sprawdź NIP i nazwę firmy.',
    invalid_buyer: 'Uzupełnij imię i nazwisko oraz pełny adres (kod pocztowy w formacie 00-000).',
    terms_not_accepted: 'Zaznacz akceptację warunków oferty.',
    invalid_selection: 'Coś jest nie tak z wybraną konfiguracją. Odśwież stronę.',
    rate_limited: 'Za dużo prób w krótkim czasie. Spróbuj za kilka minut.',
    checkout_disabled: 'Płatność BLIK i kartą jest chwilowo wyłączona. Wybierz przelew bankowy.',
    transfer_unavailable: 'Przelew jest chwilowo niedostępny. Wybierz BLIK albo kartę, albo napisz do nas.',
    order_cancelled: 'To zamówienie zostało zastąpione nowszym. Zacznij zamówienie jeszcze raz.',
    'Not authenticated': 'Sesja wygasła. Otwórz ofertę ponownie z linku w e-mailu.',
    fallback: 'Nie udało się przygotować płatności. Spróbuj ponownie albo napisz do nas.',
  } as Record<string, string>,
  back: 'Wróć do konfiguracji',
  backShort: 'Wróć',
  kicker: (kennel: string) => `Zamówienie · ${kennel}`,
  title: 'Ostatni krok: dane i pierwsza płatność',
  lead: 'Po płatności od razu zaczynamy. W ciągu 1 dnia roboczego odezwiemy się, żeby ustalić materiały i termin pierwszego podglądu.',
  buyerTypes: { consumer: 'Kupuję prywatnie', business: 'Kupuję jako firma' },
  buyerAria: 'Kupuję jako',
  instalmentNote: (business: boolean, first: string) => `${business ? 'Firma: 10 równych płatności.' : `Prywatnie: ${first} na start, potem 9 płatności.`} Pierwsza płatność obok się zaktualizowała.`,
  signedAs: 'Zamówienie dla konta',
  prefilled: 'Część danych uzupełniliśmy za Ciebie. Sprawdź, czy są aktualne.',
  fields: { company: 'Nazwa firmy', nip: 'NIP', nipBad: 'Ten NIP się nie zgadza.', name: 'Imię i nazwisko', phone: 'Telefon', optional: '(opcjonalnie)', street: 'Ulica i numer', postalCode: 'Kod pocztowy', city: 'Miejscowość' },
  consent: (total: string) => `Zamawiam stronę w wybranej konfiguracji i akceptuję zakres, cenę (${total}), harmonogram płatności oraz zasady Gwarancji zadowolenia z tej oferty.`,
  earlyStart: 'Proszę o rozpoczęcie prac od razu, przed upływem 14 dni na odstąpienie od umowy.',
  withdrawal: 'Kupując prywatnie, możesz odstąpić od umowy w ciągu 14 dni bez podania przyczyny. Jeśli poprosisz o wcześniejszy start i odstąpisz, zapłacisz tylko za wykonaną część. Bez zaznaczenia zaczynamy po 14 dniach.',
  methodTitle: (amount: string) => `Jak zapłacisz ${amount}?`,
  methodAria: 'Metoda płatności',
  methods: { stripe: ['BLIK albo karta', 'Od razu, w bezpiecznym oknie Stripe'], transfer: ['Przelew bankowy', 'Dostaniesz dane do przelewu, zaczynamy po wpływie'] } as Record<'stripe' | 'transfer', [string, string]>,
  preparing: 'Przygotowujemy…',
  submitTransfer: (amount: string) => `Zamawiam i płacę przelewem ${amount}`,
  submitStripe: (amount: string) => `Zapłać ${amount} i zaczynamy`,
  submitHintTransfer: 'Dane do przelewu zobaczysz w następnym kroku.',
  submitHintStripe: 'BLIK albo karta. Płatność obsługuje Stripe, nie widzimy danych Twojej karty.',
  summaryAria: 'Twoje zamówienie',
  summaryWebsite: 'Twoja strona',
  summaryTotal: 'Razem za stronę',
  summaryNow: 'Płacisz teraz',
  paymentOf: (n: number) => `Płatność 1 z ${n}`,
  summaryLater: (n: number, amount: string, when: string) => (n === 1 ? `Potem ${amount} ${when}.` : `Potem ${n} płatności po ok. ${amount}, co miesiąc od miesiąca po akceptacji strony.`),
  summaryAfter: 'Po publikacji',
  summaryPlan: (name: string) => `Plan ${name}`,
  summaryPlanNote: 'Osobno, od dnia publikacji. Nie płacisz go teraz.',
  summaryGuarantee: 'Nie spodoba się po rundach poprawek? Oddajemy wpłaty za stronę.',
  transfer: {
    title: 'Dane do przelewu',
    lead: (amount: string, total: string) => `Zrób przelew w swoim banku, a potem kliknij „Przelew wysłany”. Pierwsza płatność: ${amount} z ${total} za stronę.`,
    rows: { amount: 'Kwota', recipient: 'Odbiorca', account: 'Numer konta', reference: 'Tytuł przelewu', address: 'Adres odbiorcy' },
    copy: (label: string) => `Kopiuj: ${label}`,
    important: (ref: string) => `Ważne: wpisz tytuł ${ref}, żebyśmy od razu przypisali wpłatę do Twojego zamówienia.`,
    declare: 'Przelew wysłany',
    declaring: 'Zapisujemy…',
    doneTitle: 'Dziękujemy!',
    done: (email: string) => `Gdy przelew dotrze na nasze konto (zwykle w 1 dzień roboczy), potwierdzimy to e-mailem na ${email} i zaczynamy pracę nad Twoją stroną.`,
    faster: 'Chcesz przyspieszyć? Wyślij nam potwierdzenie przelewu z banku.',
    proof: 'Wyślij potwierdzenie przelewu',
    proofAlt: (ref: string) => `Albo prześlij je na contact@tovernet.online, w tytule: ${ref}.`,
  },
  modal: {
    future: (total: string) => `Razem za stronę ${total}. Kolejne płatności dopiero po akceptacji strony.`,
    note: 'BLIK albo karta. Bez odsetek i dodatkowych opłat.',
    pay: (amount: string) => `Zapłać ${amount}`,
    successTitle: 'Zaczynamy!',
    success: (email: string) => `Płatność przyjęta. W ciągu 1 dnia roboczego napiszemy na ${email}, żeby ustalić materiały i termin pierwszego podglądu. Dokument sprzedaży wyślemy e-mailem.`,
    done: 'Gotowe',
  },
};

export type CheckoutCopy = typeof checkoutTy;
export type CheckoutVoice = 'ty' | OfferVoice;

const checkoutPani: CheckoutCopy = {
  errors: {
    quote_changed: 'Oferta została zaktualizowana. Proszę odświeżyć stronę i sprawdzić wybór.',
    price_changed: 'Cena się zmieniła. Proszę odświeżyć stronę i sprawdzić wybór.',
    quote_unavailable: 'Ta oferta jest niedostępna dla tego konta. Proszę otworzyć ją z linku w e-mailu od nas.',
    quote_already_paid: 'Ta oferta jest już opłacona. Dziękujemy!',
    invalid_nip: 'Proszę sprawdzić NIP i nazwę firmy.',
    invalid_buyer: 'Proszę uzupełnić imię i nazwisko oraz pełny adres (kod pocztowy w formacie 00-000).',
    terms_not_accepted: 'Proszę zaznaczyć akceptację warunków oferty.',
    invalid_selection: 'Coś jest nie tak z wybraną konfiguracją. Proszę odświeżyć stronę.',
    rate_limited: 'Za dużo prób w krótkim czasie. Proszę spróbować za kilka minut.',
    checkout_disabled: 'Płatność BLIK i kartą jest chwilowo wyłączona. Proszę wybrać przelew bankowy.',
    transfer_unavailable: 'Przelew jest chwilowo niedostępny. Proszę wybrać BLIK albo kartę albo napisać do nas.',
    order_cancelled: 'To zamówienie zostało zastąpione nowszym. Proszę zacząć zamówienie jeszcze raz.',
    'Not authenticated': 'Sesja wygasła. Proszę otworzyć ofertę ponownie z linku w e-mailu.',
    fallback: 'Nie udało się przygotować płatności. Proszę spróbować ponownie albo napisać do nas.',
  },
  back: 'Wróć do oferty',
  backShort: 'Wróć',
  kicker: (kennel) => `Zamówienie · ${kennel}`,
  title: 'Dane do umowy i pierwsza płatność',
  lead: 'Po płatności od razu zaczynamy. W ciągu 1 dnia roboczego odezwiemy się, żeby ustalić materiały i termin pierwszego podglądu.',
  buyerTypes: { consumer: 'Kupuję prywatnie', business: 'Kupuję jako firma' },
  buyerAria: 'Kupuję jako',
  instalmentNote: (business, first) => `${business ? 'Firma: 10 równych płatności.' : `Prywatnie: ${first} na start, potem 9 płatności.`} Kwoty w podsumowaniu już się zaktualizowały.`,
  signedAs: 'Zamówienie dla konta',
  prefilled: 'Część danych uzupełniliśmy za Panią. Proszę sprawdzić, czy są aktualne.',
  fields: checkoutTy.fields,
  consent: (total) => `Zamawiam stronę w wybranej wersji i akceptuję jej zakres, cenę (${total}), harmonogram płatności oraz warunki gwarancji opisane w tej ofercie.`,
  earlyStart: 'Proszę o rozpoczęcie prac od razu, przed upływem 14 dni na odstąpienie od umowy.',
  withdrawal: 'Kupując prywatnie, może Pani odstąpić od umowy w ciągu 14 dni bez podania przyczyny. Bez zaznaczenia powyższej prośby zaczynamy pracę po 14 dniach. Jeśli poprosi Pani o wcześniejszy start, a potem odstąpi od umowy, zapłaci Pani tylko za wykonaną część.',
  methodTitle: (amount) => `Jak zapłaci Pani ${amount}?`,
  methodAria: 'Metoda płatności',
  methods: { stripe: ['BLIK albo karta', 'Od razu, w bezpiecznym oknie Stripe'], transfer: ['Przelew bankowy', 'Pokażemy dane do przelewu, zaczynamy po wpływie'] },
  preparing: 'Przygotowujemy…',
  submitTransfer: (amount) => `Zamawiam i płacę przelewem ${amount}`,
  submitStripe: (amount) => `Zamawiam i płacę ${amount}`,
  submitHintTransfer: 'Dane do przelewu pokażemy w następnym kroku.',
  submitHintStripe: 'BLIK albo karta. Płatność obsługuje Stripe, nie widzimy danych Pani karty.',
  summaryAria: 'Pani zamówienie',
  summaryWebsite: 'Strona',
  summaryTotal: 'Razem za stronę',
  summaryNow: 'Teraz',
  paymentOf: (n) => (n === 1 ? 'Całość' : `Płatność 1 z ${n}`),
  summaryLater: (n, amount, when) => (n === 1 ? `Potem ${amount} ${when}.` : `Potem ${n} płatności po ok. ${amount}, co miesiąc od miesiąca po akceptacji strony.`),
  summaryAfter: 'Po publikacji',
  summaryPlan: (name) => name,
  summaryPlanNote: 'Osobno, od dnia publikacji. Teraz go Pani nie płaci.',
  summaryGuarantee: 'Gwarancja: jeśli po rundach poprawek strona nie będzie się Pani podobać, zwrócimy wpłaty za stronę.',
  transfer: {
    title: 'Dane do przelewu',
    lead: (amount, total) => `Prosimy zrobić przelew w swoim banku, a potem kliknąć „Przelew wysłany”. Pierwsza płatność: ${amount} z ${total} za stronę.`,
    rows: checkoutTy.transfer.rows,
    copy: checkoutTy.transfer.copy,
    important: (ref) => `Ważne: proszę wpisać tytuł ${ref}, żebyśmy od razu przypisali wpłatę do Pani zamówienia.`,
    declare: 'Przelew wysłany',
    declaring: 'Zapisujemy…',
    doneTitle: 'Dziękujemy!',
    done: (email) => `Gdy przelew dotrze na nasze konto (zwykle w 1 dzień roboczy), potwierdzimy to e-mailem na ${email} i zaczniemy pracę nad Pani stroną.`,
    faster: 'Jeśli chce Pani przyspieszyć, może nam Pani wysłać potwierdzenie przelewu z banku.',
    proof: 'Wyślij potwierdzenie przelewu',
    proofAlt: (ref) => `Można je też przesłać na contact@tovernet.online, w tytule: ${ref}.`,
  },
  modal: {
    future: checkoutTy.modal.future,
    note: checkoutTy.modal.note,
    pay: checkoutTy.modal.pay,
    successTitle: 'Zaczynamy!',
    success: (email) => `Płatność przyjęta. W ciągu 1 dnia roboczego napiszemy na ${email}, żeby ustalić materiały i termin pierwszego podglądu. Dokument sprzedaży wyślemy e-mailem.`,
    done: 'Gotowe',
  },
};

export const CHECKOUT_COPY: Record<CheckoutVoice, CheckoutCopy> = { ty: checkoutTy, pani: checkoutPani };
