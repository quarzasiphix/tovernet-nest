import { buildMetadata, type Locale } from '@/lib/seo';

export const FUNERAL_PATH = { pl: '/system-dla-zakladow-pogrzebowych', en: '/funeral-home-software' } as const;

export function funeralHref(locale: string) {
  const lang = locale === 'pl' ? 'pl' : 'en';
  return `/${lang}${FUNERAL_PATH[lang]}`;
}

export function funeralMetadata(locale: Locale) {
  return buildMetadata({
    locale, path: FUNERAL_PATH[locale], otherLocalePath: FUNERAL_PATH[locale === 'pl' ? 'en' : 'pl'],
    title: locale === 'pl' ? 'System dla zakładów pogrzebowych – KsięgaI | Tovernet' : 'Funeral home management software | Tovernet',
    description: locale === 'pl' ? 'Tovernet rozwija moduł KsięgaI dla zakładów pogrzebowych we współpracy z Nekrolog Łódź: zlecenia, ceremonie, klepsydry, faktury i rozliczenia.' : 'Explore the funeral home workflow built by Tovernet with Nekrolog Łódź: case management, ceremony planning, printable notices, invoicing and reconciliation.',
    keywords: locale === 'pl' ? ['system dla zakładów pogrzebowych', 'program dla zakładu pogrzebowego', 'generator klepsydr', 'zarządzanie zleceniami pogrzebowymi'] : ['funeral home management software', 'funeral case management', 'funeral notice software'],
    ogImage: '/screenshots/clients/nekrolog-lodz.png',
  });
}
