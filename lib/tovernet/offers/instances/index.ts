// Offers kept in code as reviewed examples and for the development preview
// (/oferta-indywidualna/?podglad=<name>). Production offers live in tovernet.quotes; publishing
// one from admin stores the same instance (template key + version + overrides) and its snapshot.

import type { OfferInstance } from '../types';
import { fortunaPerBellaOffer } from './fortuna-per-bella';
import { wzhzOffer } from './wzhz';

export const INSTANCES: Record<string, OfferInstance> = {
  wzhz: { ...wzhzOffer, templateVersion: 4 },
  'wzhz-v3': { ...wzhzOffer, templateVersion: 3 },
  'wzhz-v2': wzhzOffer,
  'fortuna-per-bella': fortunaPerBellaOffer,
};
