// Template v2 helpers for the customer page: payment fee calculator and the month-by-month cost
// schedule (implementation payments + subscription after free months). Display only: acceptance is
// still re-priced on the server by service.ts, which this file does not change. Integer grosze only.
// Pure and dependency-free (node --test loads it with type stripping).

import type { PaymentFeeRule } from './types';
import type { ServicePrice } from './service';

/** One fee rule applied to one payment. Same rounding as ksiegai pay.platform_fee_for
 *  (round half away from zero on a positive amount, then clamp to [min, max]). */
export function feeFor(rule: PaymentFeeRule, amountMinor: number): number {
  if (!Number.isInteger(amountMinor) || amountMinor < 0) throw new Error('amount must be integer grosze >= 0');
  if (amountMinor === 0 || (rule.freeBelowMinor !== undefined && amountMinor < rule.freeBelowMinor)) return 0;
  let fee = Math.round((amountMinor * rule.bps) / 10000) + rule.fixedMinor;
  if (rule.minMinor !== undefined) fee = Math.max(rule.minMinor, fee);
  if (rule.maxMinor !== undefined) fee = Math.min(rule.maxMinor, fee);
  return Math.min(fee, amountMinor);
}

export type FeeBreakdown = { amountMinor: number; processorMinor: number; platformMinor: number; totalFeesMinor: number; netMinor: number };

export function paymentFees(platform: PaymentFeeRule, processor: PaymentFeeRule, amountMinor: number): FeeBreakdown {
  const processorMinor = feeFor(processor, amountMinor);
  const platformMinor = feeFor(platform, amountMinor);
  const totalFeesMinor = Math.min(amountMinor, processorMinor + platformMinor);
  return { amountMinor, processorMinor, platformMinor, totalFeesMinor, netMinor: amountMinor - totalFeesMinor };
}

/** Złoty text from the calculator input ("120", "120,50", "1 200.5") to grosze; null if invalid. */
export function parseZl(text: string): number | null {
  const t = text.replace(/[\s ]/g, '').replace(',', '.');
  if (!/^\d{1,7}(\.\d{1,2})?$/.test(t)) return null;
  const [zl, gr = ''] = t.split('.');
  return Number(zl) * 100 + Number(gr.padEnd(2, '0'));
}

export type CostRow = {
  /** YYYY-MM */
  month: string;
  implementationMinor: number;
  /** Implementation still to pay after this month. */
  remainingMinor: number;
  subscriptionMinor: number;
  /** true in the free months after production activation. */
  free: boolean;
  production: boolean;
  totalMinor: number;
};

export type CostPlan = {
  rows: CostRow[];
  /** First month with a subscription invoice (YYYY-MM), null without a subscription. */
  subscriptionFrom: string | null;
  /** Implementation + subscription over `costMonths` months of production. */
  totalMinor: number;
  subscriptionTotalMinor: number;
};

const ym = (s: string) => {
  const m = /^(\d{4})-(\d{2})/.exec(s);
  if (!m) throw new Error('month must be YYYY-MM');
  return Number(m[1]) * 12 + Number(m[2]) - 1;
};
const label = (n: number) => `${Math.floor(n / 12)}-${String((n % 12) + 1).padStart(2, '0')}`;

/** Month-by-month costs from contract signing (implementation payment month offsets count from
 *  `signMonth`) to the end of `costMonths` months of production. The subscription is invoiced
 *  from the month `freeMonths` after activation (activation on the 1st assumed for the plan). */
export function costPlan(price: ServicePrice, t: { signMonth: string; activationDate: string; costMonths: number }): CostPlan {
  if (!Number.isInteger(t.costMonths) || t.costMonths < 1) throw new Error('costMonths must be >= 1');
  const sign = ym(t.signMonth);
  const act = ym(t.activationDate);
  if (act < sign) throw new Error('activation before signing');
  const sub = price.subscription;
  const freeMonths = sub?.freeMonths ?? 0;
  const monthly = sub?.monthlyMinor ?? 0;
  const lastPayment = sign + Math.max(0, ...price.payments.map((p) => p.monthOffset));
  const end = Math.max(lastPayment, act + t.costMonths - 1);
  let remaining = price.totalMinor;
  const rows: CostRow[] = [];
  for (let m = sign; m <= end; m++) {
    const implementationMinor = price.payments.filter((p) => sign + p.monthOffset === m).reduce((s, p) => s + p.amountMinor, 0);
    remaining -= implementationMinor;
    const production = m >= act;
    const free = production && m < act + freeMonths;
    const billed = sub !== null && production && !free && m < act + t.costMonths;
    const subscriptionMinor = billed ? monthly : 0;
    rows.push({ month: label(m), implementationMinor, remainingMinor: remaining, subscriptionMinor, free, production, totalMinor: implementationMinor + subscriptionMinor });
  }
  const subscriptionTotalMinor = rows.reduce((s, r) => s + r.subscriptionMinor, 0);
  return {
    rows,
    subscriptionFrom: sub && monthly > 0 ? label(act + freeMonths) : null,
    totalMinor: price.totalMinor + subscriptionTotalMinor,
    subscriptionTotalMinor,
  };
}

const MONTHS = ['styczeń', 'luty', 'marzec', 'kwiecień', 'maj', 'czerwiec', 'lipiec', 'sierpień', 'wrzesień', 'październik', 'listopad', 'grudzień'];
export function monthName(month: string): string {
  const n = ym(month);
  return `${MONTHS[n % 12]} ${Math.floor(n / 12)}`;
}
