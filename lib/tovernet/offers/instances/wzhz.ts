// WZHZ (Wielkopolski Związek Hodowców Zwierząt). Only what differs from the template is here.
// v1 offer (template zwiazki v1) was never published; this instance uses template zwiazki v2.
// Owner decisions still open: ksiegai docs/plans/tovernet/31-offer-templates.md (§ 9).
//
// Platform facts behind the wording (pok-platform `platforma` + Tovernet project, checked 2026-12-01):
//   - species module (species, org_species, cat vocabulary, cat breeds, species on animals and
//     litters) is deployed; cats are not yet switched on for WZHZ or testowa WZHZ;
//   - WZHZ document layouts (pedigree, registration card) and cat documents do not exist yet;
//   - "wycofany z hodowli", automatic blocking and fee reminder e-mails are not built: roadmap only.
//   - demo account info@wzhz.pl (admin of testowa WZHZ only) signs in with an e-mail code (pok `emailCodeLogin`);
//   - testowa WZHZ (is_test, prefix TEST) has KsięgaI Pay active in sandbox mode; a 200 zł test card
//     payment on 2026-12-01 marked the fee as paid automatically.

import type { OfferInstance } from '../types';

const APP = 'https://app.zwiazki.tovernet.online/';

export const wzhzOffer: OfferInstance = {
  offerId: 'wzhz-zwiazki-2026-12',
  templateKey: 'zwiazki',
  templateVersion: 2,
  overrides: {
    validUntil: '2026-12-31',
    customer: {
      name: 'Wielkopolski Związek Hodowców Zwierząt',
      shortName: 'WZHZ',
      greeting: 'Szanowni Państwo,',
      audience: 'Zarząd WZHZ',
    },
    hero: { kicker: 'Tovernet Związki dla WZHZ' },
    actions: [
      { key: 'demo', label: 'Zobacz system w praktyce', url: '#demo' },
      { key: 'test', label: 'Przetestuj system', url: '#test' },
      { key: 'arrangement', label: 'Wybierz sposób płatności', url: '#platnosc' },
      { key: 'accept', label: 'Przejdź do wdrożenia', url: '#akceptacja' },
    ],
    demoAccount: {
      title: 'Nie muszą Państwo kupować systemu w ciemno.',
      lead: 'Przygotowaliśmy indywidualne konto demonstracyjne, dzięki któremu mogą Państwo samodzielnie sprawdzić działanie systemu przed podjęciem decyzji o wdrożeniu.',
      points: [
        'Konto w testowej organizacji WZHZ z uprawnieniami administratora biura.',
        'Przykładowi hodowcy, hodowle, zwierzęta i mioty: można je dodawać, zmieniać i usuwać.',
        'Wystawianie dokumentów (oznaczonych jako testowe).',
        'Płatności KsięgaI Pay w trybie testowym: żadne prawdziwe pieniądze nie są pobierane.',
        'Bez limitu czasu, w granicach środowiska testowego. Oddzielone od danych produkcyjnych i innych związków.',
      ],
      action: { key: 'demo_account', label: 'Przejdź do swojego konta demonstracyjnego', url: APP, note: 'Wpisują Państwo adres e-mail, na który otrzymali tę ofertę, i kod z wiadomości. Bez hasła i bez zakładania konta.' },
    },
    feature: {
      kicker: 'W cenie wdrożenia',
      title: 'Jeden system dla kynologii i felinologii',
      lead: 'W ramach wdrożenia dostosujemy istniejący system kynologiczny do obsługi zarówno psów, jak i kotów, uwzględniając specyfikę działalności Państwa związku. Rozbudowa systemu jest zawarta w cenie wdrożenia i nie wymaga dodatkowych opłat w uzgodnionym zakresie.',
      items: [
        { title: 'Osobne rejestry psów i kotów', text: 'Gatunek przy każdym zwierzęciu i miocie, filtr i kolumna gatunku w rejestrze.', status: 'existing' },
        { title: 'Katalogi ras dla każdego gatunku', text: 'Rasy psów i kotów w kreatorze zwierzęcia, także dla przodków.', status: 'existing' },
        { title: 'Słownictwo kynologiczne i felinologiczne', text: 'Pies, suka, szczenięta albo kocur, kotka, kocięta, zależnie od gatunku.', status: 'existing' },
        { title: 'Rejestracja miotów psów i kotów', text: 'Mioty z gatunkiem i właściwym słownictwem.', status: 'existing' },
        { title: 'Wspólna baza hodowców, członkostwa i płatności', text: 'Jeden hodowca, jedna składka i jedno konto płatności dla obu gatunków.', status: 'existing' },
        { title: 'Rodowody i drzewa genealogiczne kotów', text: 'Rodowód i metryka dla obu gatunków w układzie WZHZ.', status: 'implementation' },
        { title: 'Wzory dokumentów dla każdego gatunku', text: 'Osobne wzory dokumentów dla psów i kotów, uzgodnione z Państwem.', status: 'implementation' },
        { title: 'Hodowle psów i kotów', text: 'Hodowle (przydomki) z gatunkiem, z którym pracują, i właściwą nazwą w dokumentach.', status: 'implementation' },
        { title: 'Zasady rejestracji i numeracji', text: 'Numeracja dokumentów WZHZ, z możliwością osobnych serii dla gatunków.', status: 'implementation' },
        { title: 'Procedury administracyjne dla gatunków', text: 'Wymagania wniosków i dokumentów zależne od gatunku, według regulaminów WZHZ.', status: 'implementation' },
      ],
      note: 'To jeden wspólny system, nie osobna aplikacja dla kotów. Szczegółowe wymagania felinologiczne WZHZ potwierdzamy przed podpisaniem umowy i zapisujemy w zakresie wdrożenia. „Działa dziś” oznacza funkcje gotowe w systemie; włączamy je dla WZHZ w ramach wdrożenia.',
    },
    payments: {
      actions: [
        { key: 'demo_pay', label: 'Sprawdź płatności na koncie demonstracyjnym', url: '#demo' },
        { key: 'pay_product', label: 'KsięgaI Pay', url: 'https://www.ksiegai.pl/platnosci-online/', note: 'strona produktu' },
      ],
    },
    roadmap: [
      { title: 'Status „wycofany z hodowli”', text: 'Oznaczenie zwierzęcia z powodem i historią zmian.' },
      { title: 'Automatyczna blokada zgłoszeń', text: 'Przy nieopłaconej składce albo zwierzęciu wycofanym z hodowli.' },
      { title: 'Przypomnienia e-mail o opłatach', text: 'Automatyczne przypomnienia dla hodowców przed terminem i po nim.' },
      { title: 'Miesięczne zestawienie rozliczeń od Tovernet', text: 'Jedno zestawienie transakcji, opłat i faktury za miesiąc. Dziś te dane są w raporcie opłat i w panelu konta płatności.' },
    ],
  },
};
