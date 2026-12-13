export const KENNEL_CLUB_PATH = { pl: '/zwiazki-kynologiczne/', en: '/kennel-club-software/' } as const;
export const KENNEL_CLUB_NL_PATH = '/nl/stamboek-software/';

export function kennelClubHref(locale: string) {
  const lang = locale === 'en' ? 'en' : 'pl';
  return `/${lang}${KENNEL_CLUB_PATH[lang]}`;
}

export function associationBrand(locale: string) {
  return locale === 'pl' ? 'Tovernet Związki' : 'Tovernet Associations';
}
