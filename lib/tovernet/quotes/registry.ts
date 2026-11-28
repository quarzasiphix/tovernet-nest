import type { Offer } from './offer';
import { fortunaPerBella } from './fortuna-per-bella';
import { fortunaPerBellaV2, fortunaPerBellaV2Content } from './fortuna-per-bella-v2';

// Every personal offer page: slug -> pricing definition (+ content for the current page design).
// The server prices each slug from its own row in tovernet.quotes, so the definition here and that
// row's `definition` must be the same version (checkout refuses `quote_changed` otherwise).
// Offers without content render the first page design (QuotePage, voice "ty").
export const QUOTES: Record<string, Offer> = {
  // Customer link (unguessable slug: public but unlisted, noindex, not in the sitemap).
  // Stays on v1 until the owner approves v2 on the test link; switch together with the DB row.
  'fortuna-per-bella-w7k3qx': { def: fortunaPerBella },
  // Owner's preview (recipient test@wiktor.vip in tovernet.quotes). Remove after review.
  'fortuna-per-bella-test-2a617510': { def: fortunaPerBellaV2, content: fortunaPerBellaV2Content },
};
