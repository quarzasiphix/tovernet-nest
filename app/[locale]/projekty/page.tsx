import type { Metadata } from 'next';
import { unstable_setRequestLocale } from 'next-intl/server';
import { ArrowUpRight } from 'lucide-react';
import Shell from '@/components/site/Shell';
import { Section, SectHead, Shot, Crumbs, crumbsJsonLd, JsonLd, StatusLabel, LinkArrow, Btn, Cta } from '@/components/site/ui';
import { buildMetadata } from '@/lib/seo';
import { PRODUCTS, statusText } from '@/lib/site/status';
import {
  PROJECTS, isPublishable, localize, evidenceHref,
  STATUS_LABEL, STATUS_LABEL_EN, type PortfolioProject, type Locale,
} from '@/lib/tovernet/portfolio';

/**
 * Work index. Content comes only from lib/tovernet/portfolio.ts (verified entries) plus
 * Servis Kamienica, which was already published on this page. No outcomes or figures.
 */

// Live site did not answer on 2026-12-23. Its case study stays reachable; recheck before listing.
const HIDDEN_UNTIL_RECHECK = new Set(['kolorowa-pasja']);
const CHECKED = '23.12.2026';

const COPY = {
  pl: {
    title: 'Realizacje: strony i systemy dla firm | Tovernet',
    desc: 'Strony internetowe i systemy, które Tovernet zbudował i utrzymuje dla klientów, oraz nasze produkty. Przy każdej realizacji: co powstało i gdzie to sprawdzić.',
    crumb: 'Realizacje',
    h1: 'Realizacje',
    lead: 'Strony i systemy, które zbudowaliśmy dla klientów, oraz produkty, które sami rozwijamy. Przy każdej pozycji piszemy, co powstało i gdzie można to sprawdzić.',
    sitesH: 'Strony internetowe dla klientów',
    sitesLead: 'Projekt, teksty, wdrożenie i stała opieka. Strony działają pod adresami klientów.',
    systemsH: 'Systemy i narzędzia dla klientów',
    systemsLead: 'Oprogramowanie zamówione przez klientów: panele, rejestry i narzędzia online. Każdy system należy do klienta i działa niezależnie od naszych produktów.',
    productsH: 'Nasze produkty',
    productsLead: 'Oprogramowanie, które sami projektujemy, rozwijamy i utrzymujemy.',
    allProducts: 'Wszystkie produkty',
    caseStudy: 'Opis realizacji',
    testData: 'zrzut na danych testowych',
    private: 'System wewnętrzny klienta, bez publicznego adresu',
    verifyH: 'Jak to sprawdzić',
    verify: `Strony klientów mają w stopce odnośnik do Tovernet, a nasze produkty podają Tovernet jako operatora. Adresy i stopki sprawdziliśmy ${CHECKED}. Nie publikujemy wyników klientów bez ich zgody.`,
    ctaH: 'Chcesz podobną stronę albo system?',
    ctaLead: 'Opisz firmę i to, czego potrzebujesz. Zaproponujemy zakres i cenę.',
    ctaBtn: 'Porozmawiajmy',
    ctaAlt: 'Zobacz cennik',
    servis: { name: 'Servis Kamienica', category: 'Firma budowlana i obsługa nieruchomości', summary: 'Strona dla firmy wykonującej prace alpinistyczne i obsługę nieruchomości: katalog usług, oferta dla zarządców i kontakt w sprawie wyceny.' },
  },
  en: {
    title: 'Our work: websites and systems for businesses | Tovernet',
    desc: 'Websites and systems Tovernet built and maintains for clients, and our own products. For each project: what was built and where to check it.',
    crumb: 'Work',
    h1: 'Our work',
    lead: 'Websites and systems we built for clients, and products we develop ourselves. For each entry we say what was built and where you can check it.',
    sitesH: 'Client websites',
    sitesLead: 'Design, copy, launch and ongoing care. The sites run at the clients’ own addresses.',
    systemsH: 'Client systems and tools',
    systemsLead: 'Software commissioned by clients: panels, registries and online tools. Each system belongs to the client and runs independently of our products.',
    productsH: 'Our products',
    productsLead: 'Software we design, develop and maintain ourselves.',
    allProducts: 'All products',
    caseStudy: 'Case study',
    testData: 'screenshot with test data',
    private: 'Client’s internal system, no public address',
    verifyH: 'How to check',
    verify: `Client sites link to Tovernet in their footer, and our products name Tovernet as the operator. Addresses and footers checked on ${CHECKED}. We do not publish client results without their consent.`,
    ctaH: 'Want a similar website or system?',
    ctaLead: 'Tell us about your business and what you need. We will propose a scope and price.',
    ctaBtn: 'Get in touch',
    ctaAlt: 'See pricing',
    servis: { name: 'Servis Kamienica', category: 'Construction and property services', summary: 'A website for a rope-access and property maintenance company: service catalogue, offer for property managers and quotation enquiries.' },
  },
} as const;

export async function generateMetadata({ params: { locale } }: { params: { locale: Locale } }): Promise<Metadata> {
  const c = COPY[locale === 'en' ? 'en' : 'pl'];
  return buildMetadata({
    locale, path: '/projekty', title: c.title, description: c.desc,
    keywords: locale === 'en'
      ? ['Tovernet portfolio', 'client websites', 'custom business software']
      : ['realizacje Tovernet', 'portfolio stron internetowych', 'strony dla firm przykłady', 'oprogramowanie na zamówienie'],
  });
}

const host = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '').replace(/^www\./, '');
const listed = (kind: PortfolioProject['kind']) =>
  PROJECTS.filter((p) => p.kind === kind && isPublishable(p) && p.shots.length > 0 && !HIDDEN_UNTIL_RECHECK.has(p.slug))
    .sort((a, b) => (a.siteRank ?? 99) - (b.siteRank ?? 99));

function WorkCard({ p, locale }: { p: PortfolioProject; locale: Locale }) {
  const c = COPY[locale];
  const t = localize(p, locale);
  const shot = p.shots[0];
  const credit = t.evidence.find((e) => e.kind === 'site_credit' || e.kind === 'operator');
  const status = (locale === 'en' ? STATUS_LABEL_EN : STATUS_LABEL)[p.status];
  return (
    <article className="tn-case tn-work">
      <Shot src={shot.src} alt={t.alt(shot)} width={shot.width} height={shot.height} url={p.url ? host(p.url) : undefined} crop />
      <div className="tn-case__body tn-stack-2">
        <p className="tn-meta">{t.category}{shot.note ? ` · ${c.testData}` : ''}</p>
        <h3 className="tn-h3">{p.name}</h3>
        <p className="tn-muted">{t.summary}</p>
      </div>
      <ul className="tn-case__facts">
        {t.built.slice(0, 4).map((b) => <li key={b}>{b}</li>)}
      </ul>
      <div className="tn-work__foot">
        <StatusLabel status={p.status === 'live' ? 'live' : 'early'}>{status}</StatusLabel>
        {credit?.url
          ? <a className="tn-small tn-muted" href={credit.url} rel="noopener">{credit.label}</a>
          : !p.url && <span className="tn-small tn-muted">{c.private}</span>}
      </div>
      <div className="tn-actions" style={{ alignItems: 'center' }}>
        {p.caseStudy && <LinkArrow href={evidenceHref(p.caseStudy, locale)}>{c.caseStudy}</LinkArrow>}
        {p.url && <a className="tn-link-arrow" href={p.url} rel="noopener">{host(p.url)}<ArrowUpRight aria-hidden="true" /></a>}
      </div>
    </article>
  );
}

export default function ProjectsPage({ params: { locale: raw } }: { params: { locale: string } }) {
  unstable_setRequestLocale(raw);
  const locale: Locale = raw === 'en' ? 'en' : 'pl';
  const c = COPY[locale];
  const base = `/${locale}/`;
  const sites = listed('client_site');
  const systems = listed('client_system');
  const crumbs = [{ href: base, label: 'Tovernet' }, { href: `${base}projekty/`, label: c.crumb }];
  const caseStudies = [...sites, ...systems].filter((p) => p.caseStudy);
  const itemList = {
    '@context': 'https://schema.org', '@type': 'ItemList', name: c.h1,
    itemListElement: [
      ...caseStudies.map((p) => ({ name: p.name, url: `https://tovernet.online${evidenceHref(p.caseStudy!, locale)}/` })),
      { name: c.servis.name, url: `https://tovernet.online/${locale}/projekty/servis-kamienica/` },
    ].map((x, i) => ({ '@type': 'ListItem', position: i + 1, ...x })),
  };

  return (
    <Shell locale={locale} current="work" altHref={locale === 'pl' ? '/en/projekty/' : '/pl/projekty/'}>
      <JsonLd data={crumbsJsonLd(crumbs)} />
      <JsonLd data={itemList} />
      <div className="tn-container"><Crumbs items={[crumbs[0], { label: c.crumb }]} /></div>

      <section className="tn-section" aria-labelledby="h" style={{ paddingBottom: 'var(--tn-space-8)' }}>
        <div className="tn-container"><div className="tn-stack-5" style={{ maxWidth: '48rem' }}>
          <h1 id="h" className="tn-h1">{c.h1}</h1>
          <p className="tn-lead">{c.lead}</p>
        </div></div>
      </section>

      <Section labelledBy="sites-h">
        <SectHead id="sites-h" title={c.sitesH} lead={c.sitesLead} />
        <div className="tn-cases">
          {sites.map((p) => <WorkCard key={p.slug} p={p} locale={locale} />)}
          <article className="tn-case tn-work tn-work--text">
            <div className="tn-case__body tn-stack-2">
              <p className="tn-meta">{c.servis.category}</p>
              <h3 className="tn-h3">{c.servis.name}</h3>
              <p className="tn-muted">{c.servis.summary}</p>
            </div>
            <div className="tn-actions" style={{ alignItems: 'center' }}>
              <LinkArrow href={`/${locale}/projekty/servis-kamienica/`}>{c.caseStudy}</LinkArrow>
              <a className="tn-link-arrow" href="https://serviskamienica.com" rel="noopener">serviskamienica.com<ArrowUpRight aria-hidden="true" /></a>
            </div>
          </article>
        </div>
      </Section>

      <Section tone="subtle" labelledBy="systems-h">
        <SectHead id="systems-h" title={c.systemsH} lead={c.systemsLead} />
        <div className="tn-cases tn-cases--two">
          {systems.map((p) => <WorkCard key={p.slug} p={p} locale={locale} />)}
        </div>
      </Section>

      <Section labelledBy="products-h">
        <SectHead id="products-h" title={c.productsH} lead={c.productsLead} />
        <ul className="tn-plain tn-rows">
          {PRODUCTS.map((p) => (
            <li key={p.key} className="tn-prow">
              <div className="tn-stack-1">
                <h3 className="tn-h4"><a href={p.href[locale]}>{p.name}</a></h3>
                <p className="tn-muted tn-small">{p.summary[locale]}</p>
              </div>
              <StatusLabel status={p.status}>{statusText(p.status, locale, p.statusText)}</StatusLabel>
            </li>
          ))}
        </ul>
        {locale === 'pl' && <div style={{ marginTop: 'var(--tn-space-5)' }}><LinkArrow href="/pl/produkty/">{c.allProducts}</LinkArrow></div>}
        <div className="tn-stack-2" style={{ maxWidth: '44rem', marginTop: 'var(--tn-space-8)' }}>
          <h3 className="tn-h4">{c.verifyH}</h3>
          <p className="tn-muted tn-small">{c.verify}</p>
        </div>
      </Section>

      <Section tone="subtle" labelledBy="cta-h">
        <Cta title={<span id="cta-h">{c.ctaH}</span>} lead={c.ctaLead}>
          <Btn href={locale === 'pl' ? '/pl/kontakt/' : '/en/#contact'}>{c.ctaBtn}</Btn>
          <Btn href={locale === 'pl' ? '/cennik/' : '/en/websites-for-companies/'} kind="secondary">{c.ctaAlt}</Btn>
        </Cta>
      </Section>
    </Shell>
  );
}
