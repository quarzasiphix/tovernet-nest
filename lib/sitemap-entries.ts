import type { MetadataRoute } from 'next';
import { locales } from '@/i18n';
import { getArticlesForLocale, getOtherLocaleSlug } from '@/lib/poradnik';
import { auditGuides, getOtherLocaleGuideSlug, PROVIDER_AUDIT_MAIN_PATH, PROVIDER_AUDIT_HUB_PATH } from '@/lib/provider-audit';
import { SITE_URL } from '@/lib/seo';
import { FUNERAL_PATH } from '@/lib/funeral-solution';
import { KENNEL_CLUB_PATH, KENNEL_CLUB_NL_PATH } from '@/lib/kennel-club-paths';
import { NICHES } from '@/lib/tovernet/niches';
import { SELF_SERVICE_SITE } from '@/lib/tovernet/selfService';

type StaticRoute = { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] };

const STATIC_ROUTES: StaticRoute[] = [
  { path: '', priority: 1, changeFrequency: 'weekly' },
  { path: '/hodowcy', priority: 0.9, changeFrequency: 'weekly' },
  { path: '/projekty', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/projekty/gryfin-york', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/projekty/anemalo', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/projekty/kolorowa-pasja', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/projekty/pokiu', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/projekty/klepsydra', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/projekty/nekrolog-lodz', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/projekty/servis-kamienica', priority: 0.6, changeFrequency: 'monthly' },
  { path: '/poradnik', priority: 0.7, changeFrequency: 'monthly' },
  { path: '/polityka-prywatnosci', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/regulamin', priority: 0.3, changeFrequency: 'yearly' },
  { path: '/umowa-powierzenia', priority: 0.2, changeFrequency: 'yearly' },
];

/** Redesigned pages that exist in Polish only (app/[locale]/…, generateStaticParams = pl). */
export const PL_ONLY_ROUTES = [
  '/uslugi/', '/modernizacja-strony-internetowej/', '/przejecie-obslugi-strony/', '/oprogramowanie-na-zamowienie/',
  '/integracje/', '/produkty/', '/dla-deweloperow/', '/o-nas/', '/kontakt/',
];

function alternatesFor(pathByLocale: Record<'pl' | 'en', string>) {
  return {
    languages: {
      pl: `${SITE_URL}/pl${pathByLocale.pl}`,
      en: `${SITE_URL}/en${pathByLocale.en}`,
    },
  };
}

export function generateSitemapEntries(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  // Redesign 2026-12-23: Polish-only pages (EN counterparts pending) and moved product pages.
  for (const path of PL_ONLY_ROUTES) {
    entries.push({ url: `${SITE_URL}/pl${path}`, lastModified: new Date(), changeFrequency: 'monthly', priority: path === '/uslugi/' || path === '/produkty/' ? 0.8 : 0.7 });
  }
  for (const slug of ['ksiegai', 'dalvo']) {
    const alternates = { languages: { pl: `${SITE_URL}/pl/produkty/${slug}/`, en: `${SITE_URL}/en/projekty/${slug}` } };
    entries.push({ url: `${SITE_URL}/pl/produkty/${slug}/`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8, alternates });
    entries.push({ url: `${SITE_URL}/en/projekty/${slug}`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7, alternates });
  }

  // Polish-only niche landing pages, outside the locale tree.
  entries.push({ url: `${SITE_URL}/strony-dla/`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 });
  for (const niche of NICHES) {
    entries.push({ url: `${SITE_URL}${niche.path}`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 });
  }

  // English offer for companies outside Poland (no Polish counterpart in the locale tree).
  if (SELF_SERVICE_SITE) entries.push({ url: `${SITE_URL}/cennik/`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.9 });
  entries.push({ url: `${SITE_URL}/en/websites-for-companies/`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 });

  entries.push({ url: `${SITE_URL}/en/association-management-software/`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 });

  // Free invoice generator showcases (market-specific localized slugs).
  const generatorPaths = { pl: '/darmowy-generator-faktur/', en: '/free-invoice-generator/' };
  for (const locale of locales) {
    entries.push({
      url: `${SITE_URL}/${locale}${generatorPaths[locale]}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
      alternates: alternatesFor(generatorPaths),
    });
  }

  for (const locale of locales) {
    entries.push({
      url: `${SITE_URL}/${locale}${FUNERAL_PATH[locale]}`,
      lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8,
      alternates: alternatesFor(FUNERAL_PATH),
    });
  }

  for (const route of STATIC_ROUTES) {
    for (const locale of locales) {
      entries.push({
        url: `${SITE_URL}/${locale}${route.path}`,
        lastModified: new Date(),
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates: route.path === '/hodowcy' ? { languages: { ...alternatesFor({ pl: route.path, en: route.path }).languages, 'nl-NL': `${SITE_URL}/nl/websites-voor-fokkers/` } } : alternatesFor({ pl: route.path, en: route.path }),
      });
    }
  }

  const kennelAlternates = { languages: { ...alternatesFor(KENNEL_CLUB_PATH).languages, 'nl-NL': `${SITE_URL}${KENNEL_CLUB_NL_PATH}` } };
  for (const locale of locales) {
    entries.push({ url: `${SITE_URL}/${locale}${KENNEL_CLUB_PATH[locale]}`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8, alternates: kennelAlternates });
  }
  entries.push({ url: `${SITE_URL}${KENNEL_CLUB_NL_PATH}`, changeFrequency: 'monthly', priority: 0.8, alternates: kennelAlternates });
  entries.push({ url: `${SITE_URL}/nl/websites-voor-fokkers/`, changeFrequency: 'monthly', priority: 0.9, alternates: { languages: { pl: `${SITE_URL}/pl/hodowcy`, en: `${SITE_URL}/en/hodowcy`, 'nl-NL': `${SITE_URL}/nl/websites-voor-fokkers/` } } });
  // Provider-audit main service page + SEO hub — per-locale-distinct paths,
  // same pattern as poradnik articles below.
  entries.push({
    url: `${SITE_URL}/pl${PROVIDER_AUDIT_MAIN_PATH.pl}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.8,
    alternates: alternatesFor({ pl: PROVIDER_AUDIT_MAIN_PATH.pl, en: PROVIDER_AUDIT_MAIN_PATH.en }),
  });
  entries.push({
    url: `${SITE_URL}/en${PROVIDER_AUDIT_MAIN_PATH.en}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.8,
    alternates: alternatesFor({ pl: PROVIDER_AUDIT_MAIN_PATH.pl, en: PROVIDER_AUDIT_MAIN_PATH.en }),
  });
  entries.push({
    url: `${SITE_URL}/pl${PROVIDER_AUDIT_HUB_PATH.pl}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.7,
    alternates: alternatesFor({ pl: PROVIDER_AUDIT_HUB_PATH.pl, en: PROVIDER_AUDIT_HUB_PATH.en }),
  });
  entries.push({
    url: `${SITE_URL}/en${PROVIDER_AUDIT_HUB_PATH.en}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.7,
    alternates: alternatesFor({ pl: PROVIDER_AUDIT_HUB_PATH.pl, en: PROVIDER_AUDIT_HUB_PATH.en }),
  });

  for (const guide of auditGuides) {
    const otherSlug = getOtherLocaleGuideSlug(guide.locale, guide.key);
    const pathByLocale =
      guide.locale === 'pl'
        ? { pl: `/${guide.slug}`, en: otherSlug ? `/${otherSlug}` : `/${guide.slug}` }
        : { pl: otherSlug ? `/${otherSlug}` : `/${guide.slug}`, en: `/${guide.slug}` };

    entries.push({
      url: `${SITE_URL}/${guide.locale}/${guide.slug}`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
      alternates: alternatesFor(pathByLocale),
    });
  }

  for (const locale of locales) {
    for (const article of getArticlesForLocale(locale)) {
      const otherSlug = getOtherLocaleSlug(locale, article.key) ?? article.slug;
      const pathByLocale =
        locale === 'pl'
          ? { pl: `/poradnik/${article.slug}`, en: `/poradnik/${otherSlug}` }
          : { pl: `/poradnik/${otherSlug}`, en: `/poradnik/${article.slug}` };

      entries.push({
        url: `${SITE_URL}/${locale}/poradnik/${article.slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.6,
        alternates: alternatesFor(pathByLocale),
      });
    }
  }

  return entries;
}
