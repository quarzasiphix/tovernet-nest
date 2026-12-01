// One analytics vocabulary for every offer template. Events go to Tovernet's PostHog through
// lib/tovernet/analytics.ts (prefixed tovernet_). Server-side milestones (contract signed, first
// payment, production activation) are sent by ksiegai with the same names and properties.
//
// Every event carries offer_id, template_id, template_version, product_line. No personal data:
// no names, e-mails, phones, NIP, addresses or free text from the customer.

export const OFFER_EVENTS = {
  opened: 'offer_opened',
  demoOpened: 'offer_demo_opened',
  packageViewed: 'offer_package_viewed',
  packageSelected: 'offer_package_selected',
  arrangementSelected: 'offer_payment_arrangement_selected',
  plansCompared: 'offer_plans_compared',
  planSelected: 'offer_plan_selected',
  actionClicked: 'offer_action_clicked',
  feeCalculatorUsed: 'offer_fee_calculator_used',
  accepted: 'offer_accepted',
  contractSigned: 'offer_contract_signed',
  firstPaymentCompleted: 'offer_first_payment_completed',
  productionActivated: 'offer_production_activated',
} as const;

export type OfferEventName = (typeof OFFER_EVENTS)[keyof typeof OFFER_EVENTS];

export type OfferRef = { offerId: string; templateKey: string; templateVersion: number; productLine: string };

const PERSONAL = /(e-?mail|phone|tel|name|nazw|imie|imię|nip|pesel|address|adres|street|city|postal|message|note|comment)/i;

/** Event properties: the offer reference plus safe extras. Keys that look personal are dropped,
 *  string values are cut to 80 characters. */
export function offerEventProps(ref: OfferRef, extra: Record<string, unknown> = {}): Record<string, unknown> {
  const out: Record<string, unknown> = {
    offer_id: ref.offerId,
    template_id: ref.templateKey,
    template_version: ref.templateVersion,
    product_line: ref.productLine,
  };
  for (const [k, v] of Object.entries(extra)) {
    if (PERSONAL.test(k) || k in out) continue;
    if (typeof v === 'string') out[k] = v.slice(0, 80);
    else if (typeof v === 'number' || typeof v === 'boolean' || v === null) out[k] = v;
  }
  return out;
}
