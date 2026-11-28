// Presentation layer of a personal offer. The pricing definition (pricing.ts, QuoteDefinition) is
// what the server re-prices and stores in tovernet.quotes; this file only describes how the offer
// page tells the story. Nothing here changes a price, so it never needs a server deploy.
//
//   QuoteDefinition  prices, scope, rounds, plans (server-validated, versioned)
//   OfferContent     customer-specific story: greeting, what they asked for, who each package is for
//   copy.ts          reusable Tovernet copy (design process, guarantee, rounds, plans, payments)
//   verticals/*      reusable copy per kind of customer (breeders today; businesses, software later)
//
// Like the definition, content is public (unlisted page): no e-mail, phone or address here.

import type { QuoteDefinition } from './pricing';

/** Form of address. Each voice needs its own copy in copy.ts (Polish verbs follow the gender). */
export type OfferVoice = 'pani';

export type PackageStory = {
  /** One or two sentences: who this package is for, in the customer's terms. */
  forWhom: string;
  /** Individually designed pages. Pages generated from the panel (dogs, litters, posts) never count. */
  designedPages: number;
  /** Visual directions we propose at the start, before the first preview. */
  designDirections: number;
  languages: string;
};

export type PanelAbility = {
  title: string;
  text: string;
  /** Feature key that brings this ability; none = part of every package. */
  feature?: string;
};

export type PanelStory = {
  title: string;
  intro: string;
  abilities: PanelAbility[];
  /** Illustrative mock-up, clearly labelled as sample data. */
  demo: { kennel: string; rows: { name: string; meta: string; status: string }[] };
  note: string;
};

export type PortfolioItem = { name: string; image: string; width: number; height: number; href: string; caption: string };

export type OfferContent = {
  voice: OfferVoice;
  hero: { kicker: string; title: string; greeting: string; paragraphs: string[] };
  /** The customer's enquiry, point by point, and the package that covers it without extras. */
  request: { title: string; items: { asked: string; answer: string }[]; verdict: string };
  packages: Record<string, PackageStory>;
  panel?: PanelStory;
  portfolio?: { title: string; intro: string; items: PortfolioItem[] };
  /** Examples of designed pages, for the "what counts as a page" explanation. */
  pageExamples: string;
  /** Pages built from data that never count towards the designed-page allowance. */
  generatedPages: string;
};

export type Offer = { def: QuoteDefinition; content?: OfferContent };
