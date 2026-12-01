// Fortuna per Bella expressed as a Tovernet Breeders offer: template breeders v1 + these overrides
// resolve to exactly the live v2 definition and content (offers.test.mjs checks it). The live page
// and checkout still read lib/tovernet/quotes/fortuna-per-bella-v2.ts and its tovernet.quotes row;
// this file proves the template can produce the same offer without code, nothing reads it at runtime.

import { fortunaPerBellaV2, fortunaPerBellaV2Content } from '../../quotes/fortuna-per-bella-v2';
import type { OfferInstance } from '../types';

export const fortunaPerBellaOffer: OfferInstance = {
  offerId: 'fortuna-per-bella',
  templateKey: 'breeders',
  templateVersion: 1,
  overrides: {
    definition: {
      version: 2,
      validUntil: fortunaPerBellaV2.validUntil,
      customer: fortunaPerBellaV2.customer,
      extras: [{ key: 'email', description: fortunaPerBellaV2.extras.find((e) => e.key === 'email')!.description }],
    },
    content: {
      hero: fortunaPerBellaV2Content.hero,
      request: fortunaPerBellaV2Content.request,
      panel: { demo: { kennel: 'Fortuna per Bella' } },
    },
  },
};
