// Website packages and care plans for redesigned pages. Prices come from the live catalogue at
// build time (tovernetCatalog.list); the offer template (checked 2026-11-27) is the fallback so a
// gateway outage never breaks the build. Never type prices into page copy: use this module.
import { buildCatalog } from '@/lib/tovernet/selfService';
import { websitesV1 } from '@/lib/tovernet/offers/templates/websites';
import type { QuoteDefinition } from '@/lib/tovernet/quotes/pricing';

export type SitePackage = { key: 'start' | 'firma' | 'pro'; name: string; headline: string; priceMinor: number; facts: string[]; recommended: boolean };
export type SitePlan = { key: string; name: string; monthlyMinor: number; tagline: string; points: string[]; recommended: boolean };

const def = (websitesV1.defaults as { definition: QuoteDefinition }).definition;
const CATALOG_KEY: Record<string, string> = { start: 'tovernet.web.start', firma: 'tovernet.web.firma', pro: 'tovernet.web.pro', utrzymanie: 'tovernet.plan.hosting', opieka: 'tovernet.care.monthly', widocznosc: 'tovernet.plan.growth' };

const fmt = new Intl.NumberFormat('pl-PL', { style: 'currency', currency: 'PLN', maximumFractionDigits: 0, useGrouping: 'always' } as Intl.NumberFormatOptions);
export const zl = (minor: number) => fmt.format(minor / 100);

export async function sitePricing(): Promise<{ packages: SitePackage[]; plans: SitePlan[]; source: 'catalog' | 'template' }> {
  const catalog = await buildCatalog('business');
  const live = new Map((catalog?.packages ?? []).map((p) => [p.key, p.gross_minor]));
  const pick = (key: string, fallback: number) => live.get(CATALOG_KEY[key]) ?? fallback;
  const packages = def.packages.map((p) => ({
    key: p.key as SitePackage['key'], name: p.name, headline: p.headline, priceMinor: pick(p.key, p.priceMinor),
    facts: p.facts, recommended: Boolean(p.recommended),
  }));
  const plans = def.plans.map((p) => ({ key: p.key, name: p.name, monthlyMinor: pick(p.key, p.monthlyMinor), tagline: p.tagline, points: p.points, recommended: Boolean(p.recommended) }));
  return { packages, plans, source: live.size ? 'catalog' : 'template' };
}
