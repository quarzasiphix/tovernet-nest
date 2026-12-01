import type { OfferContent } from './offer';
import type { QuoteDefinition } from './pricing';
import { BREEDER_GENERATED_PAGES, BREEDER_PAGE_EXAMPLES, BREEDER_PORTFOLIO, breederPanel } from './verticals/breeder';

// Fortuna per Bella, version 2 (owner brief 2026-11-28): new package names, designed-page
// allowances (5 / 8 / 12) instead of dog limits, design directions, plans renamed, Pani voice.
// Prices, add-on prices, rounds and the instalment rule are unchanged from v1, so every amount the
// customer may already have seen still holds. Plan: ksiegai docs/plans/tovernet/30-custom-offers.md § 6c.
// Served on the owner's test link only until the owner approves it (see registry.ts).
export const fortunaPerBellaV2: QuoteDefinition = {
  id: 'fortuna-per-bella',
  version: 2,
  validUntil: '2026-12-18',
  customer: {
    kennel: 'Fortuna per Bella',
    breed: 'West Highland White Terrier',
    greetingName: 'Pani Joanno',
  },
  intro: [],
  packages: [
    {
      key: 'wizytowka',
      name: 'Wizytówka hodowli',
      headline: 'Elegancka strona, która przedstawia hodowlę i psy',
      priceMinor: 299000,
      revisionRounds: 2,
      facts: ['5 zaprojektowanych podstron', 'Wersja polska', 'Profile psów bez limitu'],
      includes: ['panel', 'dogs', 'pedigrees', 'gallery', 'contact'],
    },
    {
      key: 'kompletna',
      name: 'Kompletna strona hodowli',
      headline: 'Wszystko, o co Pani prosiła, po polsku i po angielsku',
      priceMinor: 449000,
      revisionRounds: 3,
      facts: ['8 zaprojektowanych podstron', 'Wersja polska i angielska', 'Profile psów bez limitu'],
      includes: ['panel', 'dogs', 'pedigrees', 'gallery', 'contact', 'english', 'litters', 'achievements'],
      recommended: true,
    },
    {
      key: 'bez-kompromisow',
      name: 'Hodowla bez kompromisów',
      headline: 'Pełna strona dla hodowli, która planuje mioty z wyprzedzeniem',
      priceMinor: 649000,
      revisionRounds: 4,
      facts: ['12 zaprojektowanych podstron', 'Wersja polska i angielska', 'Profile psów bez limitu'],
      includes: ['panel', 'dogs', 'pedigrees', 'gallery', 'contact', 'english', 'litters', 'achievements', 'plans', 'tree', 'news'],
    },
  ],
  features: [
    { key: 'panel', name: 'Panel hodowli', description: 'Psy, zdjęcia, mioty i teksty zmienia Pani sama, także z telefonu.', addonMinor: null },
    { key: 'dogs', name: 'Profile psów bez limitu', description: 'Każdy pies ma własną stronę: zdjęcia, imię z przydomkiem, data urodzenia, umaszczenie, badania.', addonMinor: null },
    { key: 'pedigrees', name: 'Rodowody i dokumenty psów', description: 'Do profilu psa może Pani dołączyć posiadany rodowód w formie PDF lub zdjęcia, dostępny do obejrzenia lub pobrania na stronie. Dane rodziców i dziadków można uzupełnić opcjonalnie.', addonMinor: null },
    { key: 'gallery', name: 'Galerie zdjęć', description: 'Albumy psów, miotów i wystaw, wygodne do oglądania na telefonie.', addonMinor: null },
    { key: 'contact', name: 'Formularz zapytań', description: 'Pytania o szczenięta trafiają prosto na Pani e-mail.', addonMinor: null },
    { key: 'english', name: 'Wersja angielska', description: 'Cała strona po angielsku, dla kupujących z zagranicy. Teksty podstron tłumaczymy my, opisy psów dodawane później wpisuje Pani w panelu w obu językach.', addonMinor: 99000 },
    { key: 'litters', name: 'Mioty i szczenięta', description: 'Planowane i urodzone mioty, a przy każdym szczenięciu status: dostępne, zarezerwowane, ma już dom.', addonMinor: 69000 },
    { key: 'achievements', name: 'Wystawy i tytuły', description: 'Tytuły, oceny i wyniki wystaw przy każdym psie. Od razu widać, że to hodowla, która pracuje na wynikach.', addonMinor: 39000 },
    { key: 'plans', name: 'Plany hodowlane i lista chętnych', description: 'Zapowiedzi skojarzeń i formularz zapisu na szczenię z planowanego miotu.', addonMinor: 59000 },
    { key: 'tree', name: 'Interaktywne drzewo przodków', description: 'Opcjonalna prezentacja trzech pokoleń przodków na stronie psa, na podstawie danych wpisanych w panelu. Nie jest potrzebna do publikowania skanu rodowodu.', addonMinor: 89000 },
    { key: 'news', name: 'Aktualności', description: 'Krótkie wpisy o tym, co dzieje się w hodowli.', addonMinor: 19000 },
  ],
  extras: [
    { key: 'page', name: 'Dodatkowa podstrona', description: 'Na przykład o rasie albo poradnik dla nowych właścicieli.', unitMinor: 19000, maxQuantity: 5 },
    { key: 'import', name: 'Przeniesienie danych psów', description: 'Uzupełniamy profile psów, dodajemy zdjęcia i załączamy posiadane rodowody z przekazanych plików lub skanów.', unitMinor: 19000, maxQuantity: 5, unit: 'za każde 10 psów' },
    { key: 'email', name: 'Poczta w domenie hodowli', description: 'Na przykład kontakt@fortunaperbella.pl, skonfigurowana u wybranego dostawcy poczty.', unitMinor: 29000, maxQuantity: 1 },
  ],
  roundPriceMinor: 29000,
  maxExtraRounds: 3,
  alwaysIncluded: [
    'Projekt od podstaw dla Pani hodowli, bez gotowego szablonu',
    'Strona szybka i wygodna na telefonie',
    'Podstawowe SEO: opisy dla Google, mapa strony, szybkie ładowanie',
    'Domena zarejestrowana na Panią i certyfikat SSL',
    'Podgląd przed publikacją i gwarancja zadowolenia',
  ],
  plans: [
    {
      key: 'strona-online',
      name: 'Strona online',
      monthlyMinor: 4900,
      tagline: 'Gdy zmiany robi Pani sama w panelu i chce mieć pewność, że strona po prostu działa.',
      points: ['Strona i panel dostępne przez całą dobę', 'Serwer i certyfikat SSL', 'Codzienna kopia zapasowa', 'Aktualizacje bezpieczeństwa', 'Odnowienie domeny w cenie'],
    },
    {
      key: 'spokojna-glowa',
      name: 'Spokojna głowa',
      monthlyMinor: 9900,
      tagline: 'Gdy chce Pani mieć kogoś, kto czuwa nad stroną i pomoże, kiedy czegoś Pani nie wie.',
      points: ['Wszystko ze Strony online', 'Do 30 minut zmian co miesiąc, robimy je za Panią', 'Pomoc, gdy czegoś Pani nie wie', 'Co miesiąc krótkie podsumowanie odwiedzin'],
      recommended: true,
    },
    {
      key: 'wieksza-widocznosc',
      name: 'Większa widoczność',
      monthlyMinor: 39900,
      tagline: 'Gdy chce Pani, żeby przyszli właściciele częściej trafiali na hodowlę w Google.',
      points: ['Wszystko ze Spokojnej głowy', 'Co miesiąc nowa podstrona albo artykuł', 'Prowadzenie wizytówki hodowli w Google', 'Co miesiąc raport z wyników w Google'],
    },
  ],
  instalments: { count: 10, consumerFirstMinor: 70000 },
};

export const fortunaPerBellaV2Content: OfferContent = {
  voice: 'pani',
  hero: {
    kicker: 'Oferta dla hodowli Fortuna per Bella (FCI)',
    title: 'Profesjonalna hodowla zasługuje na profesjonalną stronę.',
    greeting: 'Dzień dobry, Pani Joanno,',
    paragraphs: [
      'dziękujemy za zapytanie. Tę ofertę przygotowaliśmy specjalnie dla Fortuna per Bella, na podstawie tego, o co Pani prosiła.',
      'Własna strona internetowa, prezentacja psów i miotów oraz wygodny panel do zarządzania hodowlą — w jednym miejscu. Zaprojektujemy stronę od podstaw, w Pani kolorach i stylu. Zanim cokolwiek opublikujemy, zobaczy Pani gotową stronę. O tym, kiedy jest gotowa, decyduje Pani.',
    ],
  },
  request: {
    title: 'O co Pani prosiła',
    items: [
      { asked: 'Nowa strona hodowli', answer: 'Projektujemy ją od podstaw, dla Fortuna per Bella i Pani Westie.' },
      { asked: 'Wersja polska i angielska', answer: 'Cała strona w obu językach, z przełącznikiem w menu.' },
      { asked: 'Panel administracyjny', answer: 'Psy, zdjęcia, mioty i teksty zmienia Pani sama.' },
      { asked: 'Galeria zdjęć', answer: 'Albumy psów, miotów i wystaw.' },
      { asked: 'Rodowody i dokumenty', answer: 'Do profilu każdego psa może Pani samodzielnie dodać skan lub PDF posiadanego rodowodu. Nie trzeba przepisywać jego treści.' },
      { asked: '1–5 psów', answer: 'Bez limitu, żeby strona rosła razem z hodowlą.' },
    ],
    verdict: 'Wszystko to zawiera Kompletna strona hodowli, bez dopłat. Dlatego ją polecamy.',
  },
  packages: {
    wizytowka: {
      forWhom: 'Dla hodowli, która chce pięknie przedstawić się po polsku i sama aktualizować psy. Mioty i wersję angielską można dodać.',
      designedPages: 5,
      designDirections: 1,
      languages: 'polski',
    },
    kompletna: {
      forWhom: 'Dokładnie to, o co Pani prosiła: dwa języki, panel, załączniki z rodowodami i galerie, a do tego mioty i wystawy. Dla hodowli, która chce trafiać także do kupujących z zagranicy.',
      designedPages: 8,
      designDirections: 2,
      languages: 'polski i angielski',
    },
    'bez-kompromisow': {
      forWhom: 'Dla hodowli, która planuje skojarzenia z wyprzedzeniem i chce prowadzić listę chętnych na szczenięta. Najwięcej podstron, interaktywne drzewo przodków i aktualności.',
      designedPages: 12,
      designDirections: 3,
      languages: 'polski i angielski',
    },
  },
  panel: breederPanel('Fortuna per Bella'),
  portfolio: {
    title: 'Strony hodowli, które już zaprojektowaliśmy',
    intro: 'Dwie z naszych realizacji. Obie są dostępne w internecie, można je swobodnie obejrzeć.',
    items: BREEDER_PORTFOLIO,
  },
  pageExamples: BREEDER_PAGE_EXAMPLES,
  generatedPages: BREEDER_GENERATED_PAGES,
};
