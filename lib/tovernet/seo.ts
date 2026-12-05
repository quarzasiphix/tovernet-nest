import type { Niche } from './niches';
import { catalogOffers, SELF_SERVICE_SITE, type Catalog } from './selfService';

// Structured data for a niche landing page: the service and its FAQ, and with the self-service shop
// on, its packages as offers with the catalogue prices read at build time (buildCatalog).
export function nicheJsonLd(niche: Niche, catalog: Catalog | null = null) {
  const offers = SELF_SERVICE_SITE ? catalogOffers(catalog, `https://tovernet.online${niche.path}`) : [];
  const url = `https://tovernet.online${niche.path}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${url}#service`,
        name: niche.title.replace(/ \| Tovernet$/, ''),
        description: niche.description,
        serviceType: 'Projektowanie stron internetowych',
        areaServed: { '@type': 'Country', name: 'Polska' },
        provider: { '@type': 'Organization', name: 'Tovernet sp. z o.o.', url: 'https://tovernet.online' },
        url,
        ...(offers.length ? { offers } : {}),
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: niche.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  };
}
