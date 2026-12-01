// WZHZ (Wielkopolski Związek Hodowców Zwierząt): first offer on the Tovernet Związki template.
// Only what differs from the template is here. Owner decisions still open are listed in
// ksiegai docs/plans/tovernet/31-offer-templates.md (§ 9); nothing here is sent until published.
//
// Platform facts behind the wording (pok-platform, checked 2026-12-01):
//   - dogs and cats (species) are built and tested but not deployed: listed as implementation;
//   - "wycofany z hodowli", the automatic block on unpaid fees and fee reminders are not built:
//     listed under roadmap, never as included;
//   - document layouts in the WZHZ format do not exist yet: part of the implementation.

import type { OfferInstance } from '../types';

export const wzhzOffer: OfferInstance = {
  offerId: 'wzhz-zwiazki-2026-12',
  templateKey: 'zwiazki',
  templateVersion: 1,
  overrides: {
    validUntil: '2026-12-31',
    customer: {
      name: 'Wielkopolski Związek Hodowców Zwierząt',
      shortName: 'WZHZ',
      greeting: 'Szanowni Państwo,',
      audience: 'Zarząd WZHZ',
    },
    hero: {
      kicker: 'Tovernet Związki dla WZHZ',
    },
    packages: [
      { key: 'samodzielnie', _remove: true },
      {
        key: 'wdrozenie',
        benefits: [
          { title: 'Pełna konfiguracja Związku', text: 'Numeracja dokumentów WZHZ, cennik opłat, rok składkowy i ustawienia biura według zasad Związku.', status: 'implementation' },
          { title: 'Wygląd i dane organizacji', text: 'Logo, kolory i nazwa WZHZ w panelu biura i w panelu hodowcy.', status: 'existing' },
          { title: 'Role i uprawnienia', text: 'Konta biura i zarządu z uprawnieniami, które Państwo ustalą. Każda zmiana zapisuje się w historii.', status: 'existing' },
          { title: 'Cyfrowy rejestr hodowców i zwierząt', text: 'Hodowcy, członkowie, hodowle, zwierzęta, mioty i składki w jednym rejestrze.', status: 'existing' },
          { title: 'Psy i koty w jednym systemie', text: 'Rejestr obu gatunków z właściwym słownictwem (np. kocur, kotka, kocięta). Funkcja jest gotowa, włączamy ją dla WZHZ w ramach wdrożenia.', status: 'implementation' },
          { title: 'Przeniesienie uzgodnionych danych', text: 'Przenosimy dane, które wspólnie wskażemy (np. arkusze hodowców i zwierząt). Zakres zapisujemy w umowie.', status: 'implementation' },
          { title: 'Wzory dokumentów i obieg wniosków', text: 'Rodowód i metryka w układzie WZHZ, tworzone z danych w rejestrze, oraz wnioski hodowców z akceptacją biura.', status: 'implementation' },
          { title: 'Panel hodowcy', text: 'Hodowca loguje się przez internet, widzi swoje zwierzęta i opłaty, składa wnioski.', status: 'existing' },
          { title: 'Płatności online przez KsięgaI Pay', text: 'BLIK i karta. Wpłata od razu zmienia status opłaty. Pieniądze trafiają na konto Związku. Podłączamy konto płatności razem z Państwem.', status: 'existing' },
          { title: 'Szkolenie administracji', text: 'Szkolenie online dla biura i zarządu oraz krótka instrukcja.', status: 'implementation' },
          { title: 'Pomoc przy uruchomieniu', text: 'Jesteśmy z Państwem w dniu startu i w pierwszych tygodniach pracy na prawdziwych danych.', status: 'implementation' },
          { title: '90 dni wsparcia wdrożeniowego', text: 'Pytania, poprawki konfiguracji i drobne zmiany ustawień przez 90 dni od uruchomienia.', status: 'implementation' },
          { title: 'Pierwsze 3 miesiące działania w cenie', text: 'Abonament zaczyna się dopiero 3 miesiące po uruchomieniu produkcyjnym.', status: 'implementation' },
        ],
      },
    ],
    roadmap: [
      { title: 'Status „wycofany z hodowli”', text: 'Oznaczenie zwierzęcia z powodem i historią zmian.' },
      { title: 'Automatyczna blokada zgłoszeń', text: 'Przy nieopłaconej składce albo zwierzęciu wycofanym z hodowli.' },
      { title: 'Przypomnienia e-mail o opłatach', text: 'Automatyczne przypomnienia dla hodowców przed terminem i po nim.' },
    ],
  },
};
