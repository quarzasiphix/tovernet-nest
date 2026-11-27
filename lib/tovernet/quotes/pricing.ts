// Personal offers (oferty indywidualne): declarative definition + pure pricing.
// Plan: ksiegai docs/plans/tovernet/30-custom-offers.md. Amounts are integer grosze.
//
// Four separate commercial objects, never merged into one number:
//   1. the website price (one-off, fixed total),
//   2. how that total is paid (full, 50/50, or 10 payments; never changes the total),
//   3. the monthly plan (recurring, from publication, separate),
//   4. revision rounds (an entitlement count on the project).
//
// This file has no runtime imports so `node --test` can load it directly (type stripping).

export type BuyerType = 'business' | 'consumer';
export type PaymentOption = 'full' | 'split' | 'instalments';

export type QuoteFeature = {
  key: string;
  name: string;
  description: string;
  /** Price to add it to a package that does not include it; null = only in packages. */
  addonMinor: number | null;
};

export type QuotePackage = {
  key: string;
  name: string;
  headline: string;
  priceMinor: number;
  revisionRounds: number;
  /** Plain-language facts shown on the card (pages, dog limit). */
  facts: string[];
  /** Feature keys included in the price. */
  includes: string[];
  recommended?: boolean;
};

export type QuoteExtra = {
  key: string;
  name: string;
  description: string;
  unitMinor: number;
  maxQuantity: number;
  unit?: string;
};

export type QuotePlan = {
  key: string;
  name: string;
  monthlyMinor: number;
  tagline: string;
  points: string[];
  recommended?: boolean;
};

export type QuoteDefinition = {
  /** Stable id, also the acceptance source tag. */
  id: string;
  /** Bump on any price or scope change; acceptance records it. */
  version: number;
  validUntil: string; // YYYY-MM-DD
  /** Shown on a public (unlisted) page: no e-mail, phone or address here. */
  customer: { kennel: string; breed: string; greetingName: string };
  intro: string[];
  packages: QuotePackage[];
  features: QuoteFeature[];
  extras: QuoteExtra[];
  roundPriceMinor: number;
  maxExtraRounds: number;
  /** Included in every package, never sold separately. */
  alwaysIncluded: string[];
  plans: QuotePlan[];
  instalments: { count: number; consumerFirstMinor: number };
};

export type QuoteSelection = {
  packageKey: string;
  addedFeatures: string[];
  extras: Record<string, number>;
  extraRounds: number;
  buyerType: BuyerType;
  payment: PaymentOption;
  planKey: string;
};

export type PriceLine = { key: string; label: string; amountMinor: number; kind: 'package' | 'feature' | 'extra' | 'round' };
export type Payment = { seq: number; amountMinor: number; when: string };

export type QuotePrice = {
  lines: PriceLine[];
  totalMinor: number;
  revisionRounds: number;
  features: string[];
  payments: Payment[];
  plan: QuotePlan;
};

const ZL = 100;

export function findPackage(def: QuoteDefinition, key: string): QuotePackage {
  const pkg = def.packages.find((p) => p.key === key);
  if (!pkg) throw new Error(`unknown package ${key}`);
  return pkg;
}

/** Ten payments. Business: equal whole-złoty payments. Consumer: a larger first payment, the rest equal.
 *  The remainder always goes on the last payment, so the sum equals the total to the grosz. */
export function instalmentAmounts(totalMinor: number, buyerType: BuyerType, count: number, consumerFirstMinor: number): number[] {
  if (!Number.isInteger(totalMinor) || totalMinor <= 0) throw new Error('total must be a positive integer');
  if (!Number.isInteger(count) || count < 2) throw new Error('count must be at least 2');
  const first = buyerType === 'consumer' ? Math.min(consumerFirstMinor, totalMinor) : null;
  const rest = first === null ? totalMinor : totalMinor - first;
  const n = first === null ? count : count - 1;
  const each = Math.floor(rest / n / ZL) * ZL;
  const tail = Array.from({ length: n }, (_, i) => (i === n - 1 ? rest - each * (n - 1) : each));
  return first === null ? tail : [first, ...tail];
}

export function schedule(totalMinor: number, sel: Pick<QuoteSelection, 'buyerType' | 'payment'>, def: Pick<QuoteDefinition, 'instalments'>): Payment[] {
  if (sel.payment === 'full') return [{ seq: 1, amountMinor: totalMinor, when: 'przy zamówieniu' }];
  if (sel.payment === 'split') {
    const first = Math.ceil(totalMinor / 2 / ZL) * ZL;
    return [
      { seq: 1, amountMinor: first, when: 'przy zamówieniu' },
      { seq: 2, amountMinor: totalMinor - first, when: 'po akceptacji strony, przed publikacją' },
    ];
  }
  const amounts = instalmentAmounts(totalMinor, sel.buyerType, def.instalments.count, def.instalments.consumerFirstMinor);
  return amounts.map((amountMinor, i) => ({
    seq: i + 1,
    amountMinor,
    when: i === 0 ? 'przy zamówieniu' : i === 1 ? 'miesiąc po akceptacji strony' : `${i} mies. po akceptacji strony`,
  }));
}

export function priceQuote(def: QuoteDefinition, sel: QuoteSelection): QuotePrice {
  const pkg = findPackage(def, sel.packageKey);
  const lines: PriceLine[] = [{ key: pkg.key, label: pkg.name, amountMinor: pkg.priceMinor, kind: 'package' }];
  const features = new Set(pkg.includes);

  for (const key of sel.addedFeatures) {
    if (features.has(key)) continue; // already in the package: never charged twice
    const f = def.features.find((x) => x.key === key);
    if (!f || f.addonMinor === null) throw new Error(`feature ${key} cannot be added`);
    features.add(key);
    lines.push({ key, label: f.name, amountMinor: f.addonMinor, kind: 'feature' });
  }

  for (const [key, qty] of Object.entries(sel.extras)) {
    if (!qty) continue;
    const e = def.extras.find((x) => x.key === key);
    if (!e) throw new Error(`unknown extra ${key}`);
    if (!Number.isInteger(qty) || qty < 0 || qty > e.maxQuantity) throw new Error(`bad quantity for ${key}`);
    lines.push({ key, label: qty > 1 ? `${e.name} × ${qty}` : e.name, amountMinor: e.unitMinor * qty, kind: 'extra' });
  }

  if (!Number.isInteger(sel.extraRounds) || sel.extraRounds < 0 || sel.extraRounds > def.maxExtraRounds) throw new Error('bad extra rounds');
  if (sel.extraRounds > 0) {
    lines.push({ key: 'rounds', label: `Dodatkowe rundy poprawek × ${sel.extraRounds}`, amountMinor: def.roundPriceMinor * sel.extraRounds, kind: 'round' });
  }

  const plan = def.plans.find((p) => p.key === sel.planKey);
  if (!plan) throw new Error(`unknown plan ${sel.planKey}`);

  const totalMinor = lines.reduce((s, l) => s + l.amountMinor, 0);
  return {
    lines,
    totalMinor,
    revisionRounds: pkg.revisionRounds + sel.extraRounds,
    features: Array.from(features),
    payments: schedule(totalMinor, sel, def),
    plan,
  };
}

/** Plain-text summary for the acceptance message (staff reads it in admin → Inquiries). */
export function describeQuote(def: QuoteDefinition, sel: QuoteSelection, price: QuotePrice, fmt: (minor: number) => string): string {
  const names = new Map(def.features.map((f) => [f.key, f.name]));
  const pay = { full: 'całość przy zamówieniu', split: '50% teraz, 50% po akceptacji', instalments: `${price.payments.length} płatności` }[sel.payment];
  return [
    `Oferta ${def.id} v${def.version}`,
    ...price.lines.map((l) => `- ${l.label}: ${fmt(l.amountMinor)}`),
    `Razem za stronę: ${fmt(price.totalMinor)}`,
    `Funkcje: ${price.features.map((k) => names.get(k) ?? k).join(', ')}`,
    `Rundy poprawek: ${price.revisionRounds}`,
    `Płatność: ${pay} (${sel.buyerType === 'consumer' ? 'osoba prywatna' : 'firma'})`,
    ...price.payments.map((p) => `  ${p.seq}. ${fmt(p.amountMinor)}, ${p.when}`),
    `Plan po publikacji: ${price.plan.name}, ${fmt(price.plan.monthlyMinor)}/mies.`,
  ].join('\n');
}
