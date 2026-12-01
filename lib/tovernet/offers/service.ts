// service-v1 pricing: implementation package + optional services, paid by one of the payment
// arrangements, plus a recurring subscription that starts after free months. Integer grosze only.
//
// Separate commercial objects, never merged into one monthly number:
//   1. the one-off total (package + priced services),
//   2. how that total is paid (arrangement; never changes the total, no instalment charges),
//   3. the subscription (starts `freeMonths` after production activation, own invoices),
//   4. the testing environment (free, limited, never charges).
//
// Pure and dependency-free: the server keeps a byte-identical copy below its header line
// (ksiegai supabase/functions/_shared/domains/tovernet/offer-service.ts) and re-prices acceptance.

export type ServiceSelection = {
  packageKey: string;
  services: Record<string, number>;
  arrangementKey: string;
  planKey: string | null;
};

type Pkg = { key: string; name: string; priceMinor: number };
type Svc = { key: string; name: string; unitMinor: number | null; maxQuantity: number };
type Arr = { key: string; name: string; upfront: { minor: number } | { percent: number }; instalments: number; upfrontWhen: string };
type Plan = { key: string; name: string; monthlyMinor: number; from?: boolean };
type Def = {
  id: string;
  version: number;
  packages: Pkg[];
  services: Svc[];
  arrangements: Arr[];
  subscription: { plans: Plan[]; freeMonths: number; startsAt: 'production_activation' | 'acceptance' } | null;
};

export type ServiceLine = { key: string; label: string; amountMinor: number; kind: 'package' | 'service' };
export type ServicePayment = { seq: number; amountMinor: number; when: string; monthOffset: number };
export type ServicePrice = {
  lines: ServiceLine[];
  totalMinor: number;
  arrangementKey: string;
  payments: ServicePayment[];
  subscription: null | { planKey: string; planName: string; monthlyMinor: number; from: boolean; freeMonths: number; startsAt: string };
  /** Services priced individually: listed for the record, never in the total. */
  individuallyPriced: string[];
};

const ZL = 100;

/** Upfront + n equal whole-złoty instalments; the remainder goes on the last instalment, so the
 *  payments sum to the total exactly. Throws when the arrangement cannot fit the total. */
export function arrangementAmounts(totalMinor: number, a: Pick<Arr, 'upfront' | 'instalments'>): number[] {
  if (!Number.isInteger(totalMinor) || totalMinor < 0) throw new Error('total must be integer grosze >= 0');
  if (!Number.isInteger(a.instalments) || a.instalments < 0) throw new Error('bad instalment count');
  if (totalMinor === 0) return [0];
  const upfront = 'minor' in a.upfront ? a.upfront.minor : Math.min(totalMinor, Math.ceil((totalMinor * a.upfront.percent) / 100 / ZL) * ZL);
  if (!Number.isInteger(upfront) || upfront < 0 || upfront > totalMinor) throw new Error('upfront exceeds total');
  if (a.instalments === 0) {
    if (upfront !== totalMinor) throw new Error('single payment must equal the total');
    return [totalMinor];
  }
  const rest = totalMinor - upfront;
  if (rest === 0) throw new Error('instalments with nothing left to pay');
  const each = Math.floor(rest / a.instalments / ZL) * ZL;
  if (each <= 0) throw new Error('instalment below 1 zł');
  const tail = Array.from({ length: a.instalments }, (_, i) => (i === a.instalments - 1 ? rest - each * (a.instalments - 1) : each));
  return upfront > 0 ? [upfront, ...tail] : tail;
}

export function priceServiceOffer(def: Def, sel: ServiceSelection): ServicePrice {
  const pkg = def.packages.find((p) => p.key === sel.packageKey);
  if (!pkg) throw new Error(`unknown package ${sel.packageKey}`);
  const lines: ServiceLine[] = [{ key: pkg.key, label: pkg.name, amountMinor: pkg.priceMinor, kind: 'package' }];
  const individuallyPriced: string[] = [];

  for (const [key, qty] of Object.entries(sel.services)) {
    if (!qty) continue;
    const s = def.services.find((x) => x.key === key);
    if (!s) throw new Error(`unknown service ${key}`);
    if (!Number.isInteger(qty) || qty < 0 || qty > s.maxQuantity) throw new Error(`bad quantity for ${key}`);
    if (s.unitMinor === null) { individuallyPriced.push(key); continue; }
    lines.push({ key, label: qty > 1 ? `${s.name} × ${qty}` : s.name, amountMinor: s.unitMinor * qty, kind: 'service' });
  }

  const totalMinor = lines.reduce((sum, l) => sum + l.amountMinor, 0);
  const arr = def.arrangements.find((a) => a.key === sel.arrangementKey);
  if (!arr) throw new Error(`unknown arrangement ${sel.arrangementKey}`);
  const amounts = arrangementAmounts(totalMinor, arr);
  const hasUpfront = amounts.length > arr.instalments;
  const payments = amounts.map((amountMinor, i) => {
    const month = hasUpfront ? i : i + 1;
    return {
      seq: i + 1,
      amountMinor,
      monthOffset: month,
      when: month === 0 ? arr.upfrontWhen : month === 1 ? '1 miesiąc po podpisaniu umowy' : `${month} mies. po podpisaniu umowy`,
    };
  });

  let subscription: ServicePrice['subscription'] = null;
  if (def.subscription) {
    const plan = def.subscription.plans.find((p) => p.key === sel.planKey) ?? def.subscription.plans[0];
    if (sel.planKey !== null && !def.subscription.plans.some((p) => p.key === sel.planKey)) throw new Error(`unknown plan ${sel.planKey}`);
    subscription = {
      planKey: plan.key, planName: plan.name, monthlyMinor: plan.monthlyMinor, from: Boolean(plan.from),
      freeMonths: def.subscription.freeMonths, startsAt: def.subscription.startsAt,
    };
  }

  return { lines, totalMinor, arrangementKey: arr.key, payments, subscription, individuallyPriced };
}

/** First day the subscription is charged: activation date + free months (calendar months, the
 *  day clamped to the month's length). Dates are YYYY-MM-DD, computed in UTC. */
export function subscriptionStartDate(activationDate: string, freeMonths: number): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(activationDate);
  if (!m) throw new Error('date must be YYYY-MM-DD');
  if (!Number.isInteger(freeMonths) || freeMonths < 0) throw new Error('bad freeMonths');
  const [y, mo, d] = [Number(m[1]), Number(m[2]) - 1, Number(m[3])];
  const target = new Date(Date.UTC(y, mo + freeMonths, 1));
  const last = new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth() + 1, 0)).getUTCDate();
  target.setUTCDate(Math.min(d, last));
  return target.toISOString().slice(0, 10);
}

/** Testing environment: within limits, or which limits were exceeded. Exceeding a limit only makes
 *  commercial activation available (with accepted terms); it never charges or activates by itself. */
export function trialStatus(limits: Record<string, number>, usage: Record<string, number>) {
  const exceeded = Object.keys(limits).filter((k) => (usage[k] ?? 0) > limits[k]);
  return { withinLimits: exceeded.length === 0, exceeded, activationAvailable: exceeded.length > 0, automaticCharge: false as const };
}

/** Plain-text summary for staff (acceptance notification, admin). */
export function describeServiceOffer(def: Def, sel: ServiceSelection, price: ServicePrice, fmt: (minor: number) => string): string {
  const arr = def.arrangements.find((a) => a.key === price.arrangementKey);
  return [
    `Oferta ${def.id} v${def.version}`,
    ...price.lines.map((l) => `- ${l.label}: ${fmt(l.amountMinor)}`),
    ...price.individuallyPriced.map((k) => `- ${k}: wycena indywidualna`),
    `Razem jednorazowo: ${fmt(price.totalMinor)}`,
    `Płatność: ${arr?.name ?? price.arrangementKey}`,
    ...price.payments.map((p) => `  ${p.seq}. ${fmt(p.amountMinor)}, ${p.when}`),
    price.subscription
      ? `Abonament: ${price.subscription.planName}, ${price.subscription.from ? 'od ' : ''}${fmt(price.subscription.monthlyMinor)}/mies., pierwsze ${price.subscription.freeMonths} mies. bez opłat od ${price.subscription.startsAt === 'production_activation' ? 'uruchomienia produkcyjnego' : 'akceptacji'}`
      : 'Abonament: brak',
    `Wybór: ${JSON.stringify(sel)}`,
  ].join('\n');
}
