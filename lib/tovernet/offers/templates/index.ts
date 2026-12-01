// Every template version ever published. Never edit a published version in place: add a new
// version next to it (e.g. zwiazkiV2) and keep the old one, because offers created from it resolve
// against it. The database mirrors this list (tovernet.offer_templates, immutable rows).

import type { OfferTemplate } from '../types';
import { breedersV1 } from './breeders';
import { customV1 } from './custom';
import { websitesV1 } from './websites';
import { zwiazkiV1 } from './zwiazki';
import { zwiazkiV2 } from './zwiazki-v2';

import { zwiazkiV3 } from './zwiazki-v3';

import { zwiazkiV4 } from './zwiazki-v4';

export const TEMPLATES: OfferTemplate[] = [breedersV1, zwiazkiV1, zwiazkiV2, zwiazkiV3, zwiazkiV4, websitesV1, customV1];
