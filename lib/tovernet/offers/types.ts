// Reusable commercial offers: templates per product line, customer offers that inherit them.
// Architecture: docs/offers/README.md (this repo) and ksiegai docs/plans/tovernet/31-offer-templates.md.
//
//   OfferTemplate   versioned defaults for one product line (packages, prices, payment options,
//                   wording, stages, optional services). A published template version never changes;
//                   a change is a new version.
//   OfferInstance   one customer's offer: template key + the template version it was created from +
//                   overrides. Resolving it (resolve.ts) gives the definition the customer sees.
//   Snapshot        the resolved definition is stored on the offer when it is published
//                   (tovernet.quotes.definition), so a later template version never changes an offer
//                   that was already issued. Acceptance stores its own immutable snapshot on top.
//
// Two pricing engines, chosen by the template:
//   quote-v1    websites with packages, features, extras, revision rounds and monthly plans
//               (lib/tovernet/quotes/pricing.ts, unchanged, re-priced by the server at checkout).
//               Tovernet Breeders and Tovernet Websites. Fortuna per Bella runs on it.
//   service-v1  implementation packages + optional services + payment arrangements + a recurring
//               subscription that starts after free months + an optional free testing environment
//               (service.ts). Tovernet Związki and custom offers. Acceptance never charges.
//
// No runtime imports here; everything is plain data so `node --test` loads it with type stripping.

import type { OfferContent } from '../quotes/offer';
import type { QuoteDefinition } from '../quotes/pricing';

export type ProductLine = 'breeders' | 'zwiazki' | 'websites' | 'custom';
export type OfferEngine = 'quote-v1' | 'service-v1';

/** Whether a promised item exists today, is set up for this customer, or is planned. Shown to the
 *  customer only as wording; staff see the label in the admin preview. Never promise 'roadmap' as included. */
export type DeliveryStatus = 'existing' | 'implementation' | 'roadmap';

export type ServiceBenefit = { title: string; text: string; status: DeliveryStatus };

export type ServicePackage = {
  key: string;
  name: string;
  headline: string;
  /** One-off price, integer grosze. 0 = self-service (no paid implementation). */
  priceMinor: number;
  benefits: ServiceBenefit[];
  recommended?: boolean;
};

export type OptionalService = {
  key: string;
  name: string;
  description: string;
  /** Integer grosze per unit; null = priced individually (shown, never added to a total). */
  unitMinor: number | null;
  unit?: string;
  maxQuantity: number;
  status: DeliveryStatus;
};

/** How the one-off total is paid. Never changes the total: upfront + instalments = total, to the grosz. */
export type PaymentArrangement = {
  key: string;
  name: string;
  tagline: string;
  /** Upfront payment: a fixed amount or a percentage of the total (rounded up to whole złoty). */
  upfront: { minor: number } | { percent: number };
  /** Equal monthly instalments after the upfront payment (whole złoty, remainder on the last). */
  instalments: number;
  /** When the upfront payment is due, in customer words. */
  upfrontWhen: string;
};

export type SubscriptionPlan = {
  key: string;
  name: string;
  monthlyMinor: number;
  /** Price shown as "od …" (tiers depend on size). */
  from?: boolean;
  points: string[];
  recommended?: boolean;
  /** Plan allowances for the comparison table (template v2+). null = agreed individually. */
  limits?: { animals: number | null; breeders: number | null; storageGb: number | null };
  /** false = shown in the comparison only (testing environment), never chosen at acceptance. */
  selectable?: boolean;
};

export type Subscription = {
  plans: SubscriptionPlan[];
  /** Months without a subscription fee, counted from `startsAt`. */
  freeMonths: number;
  startsAt: 'production_activation' | 'acceptance';
  included: string[];
  /** Costs communicated separately (payment fees, custom development). */
  separate: string[];
};

export type TrialEnvironment = {
  /** null = no time limit. */
  days: number | null;
  /** Resource -> maximum while testing. Exceeding one makes commercial activation available, never automatic. */
  limits: Record<string, number>;
  limitLabels: Record<string, string>;
  automaticCharges: false;
  points: string[];
};

export type Stage = { title: string; text: string; when?: string };

/** A button to the live product (demo account, test payment, product page). Template v2+. */
export type OfferAction = { key: string; label: string; url: string; note?: string };

/** Online payments section (KsięgaI Pay), template v2+. Fee rules are data that must match
 *  ksiegai pay.fee_schedules and the processor's price list; every number is overridable per offer. */
export type PaymentFeeRule = {
  key: string;
  label: string;
  /** Basis points of the payment amount (80 = 0.8 %). */
  bps: number;
  fixedMinor: number;
  /** No fee below this amount (platform rule). */
  freeBelowMinor?: number;
  minMinor?: number;
  maxMinor?: number;
};

export type PaymentsSection = {
  kicker: string;
  title: string;
  lead: string;
  benefits: ServiceBenefit[];
  /** Who does what in the payment flow. */
  parties: { name: string; role: string }[];
  /** Tovernet / KsięgaI Pay fee (one rule). */
  platformFee: PaymentFeeRule;
  /** Processor fees by payment method, charged by the processor directly (source in `feeSource`). */
  processorFees: PaymentFeeRule[];
  feeSource: string;
  /** Other possible costs (disputes, refunds, currency), in customer words. */
  otherFees: string[];
  settlement: { title: string; text: string; items: string[]; status: DeliveryStatus };
  /** Accounting and VAT wording. Must match the verified configuration. */
  accounting: { title: string; text: string; points: string[] };
  notes: string[];
  actions: OfferAction[];
};

/** Plain-language species module (e.g. dogs and cats), template v2+. */
export type FeatureBlock = { kicker: string; title: string; lead: string; items: ServiceBenefit[]; note?: string };

export type FaqItem = { q: string; a: string };

export type ServiceOfferDefinition = {
  engine: 'service-v1';
  /** Offer id (also analytics offer_id); unique per customer offer. */
  id: string;
  /** Bump on any price or scope change; acceptance records it. */
  version: number;
  validUntil: string; // YYYY-MM-DD
  currency: 'PLN';
  /** Shown on an unlisted public page: no e-mail, phone or address. */
  customer: { name: string; shortName: string; greeting: string; audience: string };
  hero: { kicker: string; title: string; lead: string; outcomes: string[] };
  packages: ServicePackage[];
  services: OptionalService[];
  arrangements: PaymentArrangement[];
  recommendedArrangement: string;
  subscription: Subscription | null;
  trial: TrialEnvironment | null;
  stages: Stage[];
  demo: { url: string; label: string; note: string } | null;
  /** Template v2+: hero and demo buttons. */
  actions?: OfferAction[];
  /** Template v2+: personal demo account section. */
  demoAccount?: { title: string; lead: string; points: string[]; action: OfferAction | null; note?: string } | null;
  /** Template v2+: dedicated scope block (e.g. dogs and cats in one system). */
  feature?: FeatureBlock | null;
  /** Template v2+: online payments section. */
  payments?: PaymentsSection | null;
  /** Template v2+: planning assumptions for the cost schedule. */
  timeline?: { signMonth: string; activationDate: string; costMonths: number; note: string };
  /** Planned, not built, not part of the offer. Shown so nobody mistakes it for a promise. */
  roadmap: { title: string; text: string }[];
  risk: string[];
  faq: FaqItem[];
  terms: string[];
  priceNote: string;
};

export type QuoteOfferDefinition = { engine: 'quote-v1'; definition: QuoteDefinition; content?: OfferContent };

export type OfferDefinition = ServiceOfferDefinition | QuoteOfferDefinition;

export type OfferTemplate = {
  key: string;
  version: number;
  productLine: ProductLine;
  engine: OfferEngine;
  title: string;
  description: string;
  defaults: OfferDefinition;
  /** Paths (dot notation) every customer offer must override, e.g. 'customer.name'. */
  required: string[];
};

/** A customer's offer before resolution: what staff configure in admin (stored on tovernet.quotes). */
export type OfferInstance = {
  offerId: string;
  templateKey: string;
  templateVersion: number;
  overrides: Record<string, unknown>;
};

export type ResolvedOffer = {
  offerId: string;
  templateKey: string;
  templateVersion: number;
  productLine: ProductLine;
  engine: OfferEngine;
  definition: OfferDefinition;
};
