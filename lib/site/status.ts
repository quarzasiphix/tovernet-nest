// Product and capability status labels (docs/redesign/POSITIONING.md § 3). One source for
// every page that names a product. Verify against production before changing a status.
export type Status = 'live' | 'early' | 'preview' | 'plan';

export const STATUS_LABEL: Record<'pl' | 'en', Record<Status, string>> = {
  pl: { live: 'Dostępny', early: 'Wczesny dostęp', preview: 'Podgląd', plan: 'W planach' },
  en: { live: 'Available', early: 'Early access', preview: 'Preview', plan: 'Planned' },
};

export type Product = {
  key: 'ksiegai' | 'ksiegai-pay' | 'dalvo' | 'zwiazki';
  name: string;
  status: Status;
  /** Overrides the generic label where the plain one would overstate availability. */
  statusText?: { pl: string; en: string };
  summary: { pl: string; en: string };
  href: { pl: string; en: string };
  /** Checked against production on this date. */
  verified: string;
};

// Verified 2026-12-23:
// - KsięgaI: www.ksiegai.pl serves the product (self-service sign-up).
// - KsięgaI Pay: payments inside Tovernet products since 2026-11-20; not sold on its own.
// - Dalvo: dalvo.work live, early access.
// - Tovernet Związki: landing + pricing + demo live, sales-led ("Omów wdrożenie"), first customer
//   in onboarding. Not labelled "Dostępny" until a customer runs on it (founder decision 2026-12-23).
export const PRODUCTS: Product[] = [
  {
    key: 'ksiegai', name: 'KsięgaI', status: 'live',
    summary: { pl: 'Faktury, KSeF, księga przychodów, profil firmy i rezerwacje online dla małych firm.', en: 'Invoicing, KSeF, bookkeeping records, business profile and online booking for small firms.' },
    href: { pl: '/pl/produkty/ksiegai/', en: '/en/projekty/ksiegai/' }, verified: '2026-12-23',
  },
  {
    key: 'ksiegai-pay', name: 'KsięgaI Pay', status: 'live',
    statusText: { pl: 'Dostępny w produktach Tovernet', en: 'Available inside Tovernet products' },
    summary: { pl: 'Płatności online w naszych produktach. Operatorem płatności jest Stripe.', en: 'Online payments inside our products. Stripe processes the payments.' },
    href: { pl: '/pl/produkty/#ksiegai-pay', en: '/en/projekty/ksiegai/' }, verified: '2026-12-23',
  },
  {
    key: 'dalvo', name: 'Dalvo', status: 'early',
    summary: { pl: 'Międzynarodowa marka KsięgaI na tej samej platformie, z tym samym kontem.', en: 'The international brand of KsięgaI: same platform, same account.' },
    href: { pl: '/pl/produkty/dalvo/', en: '/en/projekty/dalvo/' }, verified: '2026-12-23',
  },
  {
    key: 'zwiazki', name: 'Tovernet Związki', status: 'early',
    statusText: { pl: 'Pierwsze wdrożenia', en: 'First deployments' },
    summary: { pl: 'Członkowie, hodowle, rejestr, wnioski i składki dla związków i stowarzyszeń.', en: 'Members, kennels, registry, applications and fees for clubs and associations.' },
    href: { pl: '/pl/zwiazki-kynologiczne/', en: '/en/association-management-software/' }, verified: '2026-12-23',
  },
];

export function statusText(status: Status, locale: 'pl' | 'en', override?: { pl: string; en: string }) {
  return override ? override[locale] : STATUS_LABEL[locale][status];
}
