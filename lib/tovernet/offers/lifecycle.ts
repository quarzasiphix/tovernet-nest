// Offer lifecycle (all product lines). The server enforces the same table
// (ksiegai migration *_tovernet_offer_templates.sql, tovernet.offer_transition_allowed).
//
// draft → published → viewed → package_selected → accepted → contract_preparation
//       → payment_arrangement → implementation → production_active
// Side exits: withdrawn (by Tovernet, before acceptance), archived (any time, read-only), expired.
//
// Engagement events (view, select) only move an offer forward; they never move it back.
// Acceptance never charges and never activates a paid service: it opens contract preparation.
// Revising a published offer creates a new draft offer (duplicate) and withdraws the old one,
// so what a customer saw stays exactly as it was.

export const OFFER_STATES = [
  'draft', 'published', 'viewed', 'package_selected', 'accepted', 'contract_preparation',
  'payment_arrangement', 'implementation', 'production_active', 'withdrawn', 'archived', 'expired',
] as const;
export type OfferState = (typeof OFFER_STATES)[number];

export type OfferAction =
  | 'publish' | 'view' | 'select_package' | 'accept' | 'prepare_contract' | 'sign_contract'
  | 'complete_first_payment' | 'activate_production' | 'withdraw' | 'archive' | 'expire';

const ORDER: OfferState[] = ['draft', 'published', 'viewed', 'package_selected', 'accepted', 'contract_preparation', 'payment_arrangement', 'implementation', 'production_active'];
const rank = (s: OfferState) => ORDER.indexOf(s);

const TARGET: Record<OfferAction, OfferState> = {
  publish: 'published',
  view: 'viewed',
  select_package: 'package_selected',
  accept: 'accepted',
  prepare_contract: 'contract_preparation',
  sign_contract: 'payment_arrangement',
  complete_first_payment: 'implementation',
  activate_production: 'production_active',
  withdraw: 'withdrawn',
  archive: 'archived',
  expire: 'expired',
};

/** Where an action may start from. */
const FROM: Record<OfferAction, OfferState[]> = {
  publish: ['draft'],
  view: ['published', 'viewed', 'package_selected'],
  select_package: ['published', 'viewed', 'package_selected'],
  accept: ['published', 'viewed', 'package_selected'],
  prepare_contract: ['accepted'],
  sign_contract: ['contract_preparation'],
  complete_first_payment: ['payment_arrangement'],
  activate_production: ['implementation', 'payment_arrangement'],
  withdraw: ['draft', 'published', 'viewed', 'package_selected'],
  archive: OFFER_STATES.filter((s) => s !== 'archived'),
  expire: ['published', 'viewed', 'package_selected'],
};

export type Transition = { ok: true; state: OfferState; changed: boolean } | { ok: false; reason: string };

export function transition(state: OfferState, action: OfferAction): Transition {
  const target = TARGET[action];
  // Engagement after the offer moved on (a board member opens an accepted offer again): recorded
  // as an event elsewhere, the state stays.
  if ((action === 'view' || action === 'select_package') && rank(state) >= rank(target) && rank(state) >= 0) {
    return { ok: true, state, changed: false };
  }
  if (!FROM[action].includes(state)) return { ok: false, reason: `${action} not allowed from ${state}` };
  return { ok: true, state: target, changed: target !== state };
}

/** Customer may accept: offer open, not expired (Europe/Warsaw date), signed in as the recipient. */
export function canAccept(input: { state: OfferState; validUntil: string; today: string; sessionEmail: string | null; recipientEmail: string }): { ok: true } | { ok: false; reason: string } {
  if (!['published', 'viewed', 'package_selected'].includes(input.state)) return { ok: false, reason: 'offer_not_open' };
  if (input.today > input.validUntil) return { ok: false, reason: 'offer_expired' };
  if (!input.sessionEmail) return { ok: false, reason: 'sign_in_required' };
  if (input.sessionEmail.trim().toLowerCase() !== input.recipientEmail.trim().toLowerCase()) return { ok: false, reason: 'not_recipient' };
  return { ok: true };
}

/** Who may do what. Staff = KsięgaI superadmin (admin-api). Customers only view, select and accept
 *  their own offer; later steps are staff or system (contract signature, payment webhook). */
export function actorMay(actor: 'staff' | 'customer' | 'system', action: OfferAction): boolean {
  if (actor === 'staff') return true;
  if (actor === 'customer') return action === 'view' || action === 'select_package' || action === 'accept';
  return action === 'complete_first_payment' || action === 'expire' || action === 'sign_contract' || action === 'view';
}
