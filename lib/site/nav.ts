// Primary navigation (docs/redesign/INFORMATION_ARCHITECTURE.md § 1, approved 2026-12-23):
// six top items. Baza wiedzy, O nas and Kontakt live in the footer, the mobile sheet and menus.
import { PRODUCTS, statusText, type Status } from './status';
import { SELF_SERVICE_SITE } from '@/lib/tovernet/selfService';

export type Locale = 'pl' | 'en';
export type MenuLink = { href: string; label: string; note?: string; status?: Status; statusText?: string };
export type MenuGroup = { title?: string; links: MenuLink[] };
export type NavItem = { key: string; label: string; href?: string; groups?: MenuGroup[] };

const pricing = SELF_SERVICE_SITE ? '/cennik/' : '/pl/kontakt/';

export function primaryNav(locale: Locale): NavItem[] {
  if (locale === 'en') {
    return [
      { key: 'services', label: 'Services', groups: [{ links: [
        { href: '/en/websites-for-companies/', label: 'Websites for companies', note: 'Fixed packages, built in Poland' },
        { href: '/en/digital-provider-audit/', label: 'Digital provider audit', note: 'Independent review of an existing vendor' },
        { href: '/en/regain-digital-control/', label: 'Regain digital control', note: 'Domains, hosting and access' },
      ] }] },
      { key: 'products', label: 'Products', groups: [{ links: productLinks('en') }] },
      { key: 'industries', label: 'Industries', groups: [{ links: [
        { href: '/en/association-management-software/', label: 'Associations and clubs' },
        { href: '/en/funeral-home-software/', label: 'Funeral homes' },
        { href: '/en/hodowcy/', label: 'Breeders' },
      ] }] },
      { key: 'work', label: 'Work', href: '/en/projekty/' },
      { key: 'dev', label: 'Developers', href: '/pl/dla-deweloperow/' },
      { key: 'pricing', label: 'Pricing', href: '/en/websites-for-companies/' },
    ];
  }
  return [
    { key: 'services', label: 'Usługi', groups: [
      { title: 'Strony', links: [
        { href: '/strony-dla-firm/', label: 'Strony internetowe dla firm', note: 'Pakiety Start, Firma i Pro' },
        { href: '/pl/modernizacja-strony-internetowej/', label: 'Modernizacja strony', note: 'Odświeżenie, przebudowa, nowy wygląd' },
        { href: '/pl/przejecie-obslugi-strony/', label: 'Przejęcie obsługi i migracja', note: 'Hosting, domena, dostęp do kodu' },
      ] },
      { title: 'Systemy', links: [
        { href: '/pl/oprogramowanie-na-zamowienie/', label: 'Oprogramowanie na zamówienie', note: 'Panele, procesy, automatyzacja' },
        { href: '/pl/integracje/', label: 'Integracje z istniejącą stroną', note: 'Rezerwacje, płatności, faktury' },
        { href: '/pl/uslugi/', label: 'Wszystkie usługi' },
      ] },
    ] },
    { key: 'products', label: 'Produkty', groups: [{ links: [...productLinks('pl'), { href: '/pl/produkty/', label: 'Wszystkie produkty' }] }] },
    { key: 'industries', label: 'Branże', groups: [{ links: [
      { href: '/strony-dla-salonow-kosmetycznych/', label: 'Salony kosmetyczne i beauty' },
      { href: '/pl/system-dla-zakladow-pogrzebowych/', label: 'Zakłady pogrzebowe' },
      { href: '/pl/zwiazki-kynologiczne/', label: 'Związki i stowarzyszenia' },
      { href: '/pl/hodowcy/', label: 'Hodowcy' },
      { href: '/cennik/#branze', label: 'Wszystkie branże' },
    ] }] },
    { key: 'work', label: 'Realizacje', href: '/pl/projekty/' },
    { key: 'dev', label: 'Dla deweloperów', href: '/pl/dla-deweloperow/' },
    { key: 'pricing', label: 'Cennik', href: pricing },
  ];
}

function productLinks(locale: Locale): MenuLink[] {
  return PRODUCTS.map((p) => ({ href: p.href[locale], label: p.name, note: p.summary[locale], status: p.status, statusText: statusText(p.status, locale, p.statusText) }));
}

/** Secondary links: footer, mobile sheet. */
export function secondaryNav(locale: Locale): MenuLink[] {
  return locale === 'en'
    ? [{ href: '/en/poradnik/', label: 'Knowledge base' }, { href: '/pl/o-nas/', label: 'About' }, { href: '/pl/kontakt/', label: 'Contact' }]
    : [{ href: '/pl/poradnik/', label: 'Baza wiedzy' }, { href: '/pl/o-nas/', label: 'O nas' }, { href: '/pl/kontakt/', label: 'Kontakt' }];
}

export const CONTACT_HREF: Record<Locale, string> = { pl: '/pl/kontakt/', en: '/pl/kontakt/' };
