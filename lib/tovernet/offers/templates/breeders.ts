// Tovernet Breeders, template v1: a kennel website with a breeder panel, priced like the Fortuna per
// Bella offer v2 (engine quote-v1, so checkout and server re-pricing are the existing ones).
// A customer offer overrides at least the kennel, greeting and the "what you asked for" story.
// Voice: only "Pani" copy exists today (lib/tovernet/quotes/copy.ts); a "Pan" voice is a copy task.

import type { OfferContent } from '../../quotes/offer';
import type { QuoteDefinition } from '../../quotes/pricing';
import { BREEDER_GENERATED_PAGES, BREEDER_PAGE_EXAMPLES, BREEDER_PORTFOLIO, breederPanel } from '../../quotes/verticals/breeder';
import { fortunaPerBellaV2, fortunaPerBellaV2Content } from '../../quotes/fortuna-per-bella-v2';
import type { OfferTemplate } from '../types';

const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v)) as T;

// The Fortuna v2 scope, packages, add-ons, plans and instalment rule are the template defaults.
// Fortuna's own file stays as it is (its customer link and checkout depend on it).
const definition: QuoteDefinition = {
  ...clone(fortunaPerBellaV2),
  id: 'breeders',
  version: 1,
  validUntil: '',
  customer: { kennel: '', breed: '', greetingName: '' },
  extras: clone(fortunaPerBellaV2.extras).map((e) =>
    e.key === 'email' ? { ...e, description: 'Na przykład kontakt@nazwahodowli.pl, skonfigurowana u wybranego dostawcy poczty.' } : e),
};

const content: OfferContent = {
  ...clone({ ...fortunaPerBellaV2Content, panel: undefined }),
  hero: { kicker: '', title: '', greeting: '', paragraphs: [] },
  request: { title: 'O co Pani prosiła', items: [], verdict: '' },
  panel: breederPanel('Twoja hodowla'),
  portfolio: { title: 'Strony hodowli, które już zaprojektowaliśmy', intro: 'Dwie z naszych realizacji. Obie są dostępne w internecie, można je swobodnie obejrzeć.', items: BREEDER_PORTFOLIO },
  pageExamples: BREEDER_PAGE_EXAMPLES,
  generatedPages: BREEDER_GENERATED_PAGES,
};

export const breedersV1: OfferTemplate = {
  key: 'breeders',
  version: 1,
  productLine: 'breeders',
  engine: 'quote-v1',
  title: 'Tovernet Breeders: strona hodowli z panelem',
  description: 'Strona hodowli projektowana od podstaw, panel psów i miotów, rundy poprawek, plan opieki, 10 płatności.',
  defaults: { engine: 'quote-v1', definition, content },
  required: [
    'definition.validUntil',
    'definition.customer.kennel',
    'definition.customer.greetingName',
    'content.hero.title',
    'content.hero.greeting',
    'content.request.verdict',
  ],
};
