// Copy shared by every breeder offer (voice: pani). Customer-specific text stays in the offer file.
// The panel is described as what we build with the site, never as a product the customer can
// already log into: each ability names the feature that brings it, so the page only promises
// what the chosen package includes.

import type { PanelStory, PortfolioItem } from '../offer';

export function breederPanel(kennel: string): PanelStory {
  return {
    title: 'Panel, w którym prowadzi Pani stronę sama',
    intro: 'Razem ze stroną przygotujemy panel hodowli. Zmiany robi w nim Pani sama, także z telefonu, bez pisania do nas i bez czekania.',
    abilities: [
      { title: 'Psy', text: 'Dodaje Pani psa w kilka minut: zdjęcia, imię z przydomkiem, data urodzenia, umaszczenie, wyniki badań. Profil od razu pojawia się na stronie.', feature: 'dogs' },
      { title: 'Zdjęcia i galerie', text: 'Wgrywa Pani zdjęcia prosto z telefonu i układa je w albumy psów, miotów i wystaw.', feature: 'gallery' },
      { title: 'Rodowody i dokumenty psów', text: 'Do profilu psa dołącza Pani posiadany rodowód w formie PDF lub zdjęcia. Nie trzeba przepisywać dokumentu ani tworzyć go od nowa.', feature: 'pedigrees' },
      { title: 'Mioty i szczenięta', text: 'Zapowiada Pani miot, dodaje szczenięta i jednym kliknięciem zmienia ich status: dostępne, zarezerwowane, ma już dom.', feature: 'litters' },
      { title: 'Wystawy i tytuły', text: 'Po każdej wystawie dopisuje Pani wynik, a on pojawia się przy psie.', feature: 'achievements' },
      { title: 'Lista chętnych', text: 'Widzi Pani zapisy na szczenięta z planowanych miotów, w jednym miejscu.', feature: 'plans' },
      { title: 'Aktualności', text: 'Krótkie wpisy o tym, co dzieje się w hodowli, publikowane jednym przyciskiem.', feature: 'news' },
      { title: 'Teksty na stronie', text: 'Opis hodowli czy dane kontaktowe poprawia Pani sama, bez pisania do nas.' },
    ],
    demo: {
      kennel,
      rows: [
        { name: 'Suczka przykładowa', meta: 'ur. 2023 · badania: komplet', status: 'Na stronie' },
        { name: 'Pies przykładowy', meta: 'ur. 2021 · Champion Polski', status: 'Na stronie' },
        { name: 'Miot A', meta: '4 szczenięta', status: '2 dostępne' },
      ],
    },
    note: 'To uproszczony podgląd z przykładowymi danymi. Panel przygotujemy razem ze stroną, w zakresie wybranej wersji. Pokażemy go Pani na pierwszym podglądzie i wyjaśnimy, jak z niego korzystać.',
  };
}

/** Public client work, also shown on tovernet.online/pl/projekty/. */
export const BREEDER_PORTFOLIO: PortfolioItem[] = [
  {
    name: 'Gryfin York',
    image: '/screenshots/clients/gryfin-york-960.webp',
    width: 960,
    height: 600,
    href: 'https://hodowlagryfinyork.pl',
    caption: 'Domowa hodowla Yorkshire Terrierów. Strona z panelem, w którym hodowczyni sama prowadzi psy, mioty i galerię.',
  },
  {
    name: 'Kolorowa Pasja',
    image: '/screenshots/clients/kolorowa-pasja-960.webp',
    width: 960,
    height: 600,
    href: 'https://kolorowapasja.pl',
    caption: 'Hodowla Yorkshire Terrierów i Szpiców. Elegancka strona wizytówkowa w ciemnej, złotej kolorystyce.',
  },
];

export const BREEDER_PAGE_EXAMPLES = 'strona główna, O hodowli, Nasze psy, Szczenięta, Galeria, Kontakt albo strona o rasie';
export const BREEDER_GENERATED_PAGES = 'Profile psów, strony miotów i wpisy aktualności';
