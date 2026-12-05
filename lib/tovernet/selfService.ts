// Self-service website purchase (ksiegai docs/plans/tovernet/32-self-service-purchase.md).
// Industry pages (strony-dla-*) and /cennik/ sell from the catalogue (tovernet.catalog_entries)
// without a prepared offer. Prices always come from the server: the catalogue for display, the
// order function for the amount charged. Nothing here holds a price.
import { publicAction, type DemoPackage, type PublicDemo, type VariantKey } from './api';

export type EntryPoint = 'industry_page' | 'pricing_page';

export type Catalog = {
  niche_key: string;
  variant: string;
  packages: DemoPackage[];
  instalments?: PublicDemo['instalments'];
  /** Server switch TOVERNET_SELF_SERVICE_ENABLED: false shows "Zapytaj o wycenę" only. */
  selfService: boolean;
};

/** Company from tovernetStart.lookup: the register's data, never typed by hand. */
export type BuyerCompany = {
  query: string;
  kind: 'krs' | 'other';
  name: string;
  city: string | null;
  krs: string | null;
  nip: string | null;
};

/** Site switch: the shop only renders where the build enables it (server switch decides payment). */
export const SELF_SERVICE_SITE = process.env.NEXT_PUBLIC_TOVERNET_SELF_SERVICE === 'true';

export function fetchCatalog(variant: VariantKey | string): Promise<Catalog> {
  return publicAction<Catalog>('tovernetCatalog.list', { variant });
}

/** Companies outside KRS buy as sole traders: art. 7aa UPK protection applies (Checkout reads legal_form). */
export const SOLE_TRADER_FORM = 'CEIDG';

/**
 * The catalogue in the shape every offer component reads (PublicDemo), so the industry page uses the
 * same package, plan, add-on, summary and checkout components as a personal offer.
 */
export function catalogDemo(
  catalog: Catalog,
  company: BuyerCompany | null,
  sample: { display_name: string; legal_name: string; city: string },
): PublicDemo {
  return {
    public_id: '',
    niche_key: catalog.niche_key,
    template_version: 1,
    config: {
      variant: catalog.variant as VariantKey,
      company: company
        ? { legal_name: company.name, display_name: company.name, city: company.city, krs: company.krs,
            legal_form: company.kind === 'krs' ? null : SOLE_TRADER_FORM }
        : { legal_name: sample.legal_name, display_name: sample.display_name, city: sample.city, krs: null },
    },
    packages: catalog.packages,
    attribution: null,
    instalments: catalog.instalments ?? [],
  };
}

/** The address typed twice must match (owner brief 2026-12-05: no confirmation e-mail before payment). */
export function emailsMatch(a: string, b: string): boolean {
  const x = a.trim().toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x) && x === b.trim().toLowerCase();
}

/** 10 digits after removing spaces and dashes: NIP or KRS (the server tells which). */
export const cleanQuery = (raw: string) => raw.replace(/\D/g, '');

/** schema.org offers for an industry page, from the catalogue (packages only: plans start later). */
export function catalogOffers(catalog: Catalog | null, url: string) {
  if (!catalog) return [];
  return catalog.packages
    .filter((p) => p.kind === 'package')
    .map((p) => ({
      '@type': 'Offer',
      name: p.name,
      price: (p.gross_minor / 100).toFixed(2),
      priceCurrency: p.currency || 'PLN',
      availability: 'https://schema.org/InStock',
      url: `${url}#cennik`,
      seller: { '@type': 'Organization', name: 'Tovernet sp. z o.o.' },
    }));
}

/** Build-time catalogue for structured data. Static export: a failure only drops the offers. */
export async function buildCatalog(variant: string): Promise<Catalog | null> {
  if (!SELF_SERVICE_SITE) return null;
  try {
    const gateway = process.env.NEXT_PUBLIC_API_GATEWAY_URL ?? 'https://api.ksiegai.pl';
    const res = await fetch(`${gateway}/v1/public`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'tovernetCatalog.list', variant }),
      signal: AbortSignal.timeout(5000),
    });
    const body = await res.json();
    return res.ok && body?.data?.packages ? (body.data as Catalog) : null;
  } catch {
    return null;
  }
}
