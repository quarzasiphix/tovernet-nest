import type { Metadata } from 'next';
import { unstable_setRequestLocale } from 'next-intl/server';
import { ArrowRight } from 'lucide-react';
import Shell from '@/components/site/Shell';
import { Section, SectHead, Shot, LinkArrow, JsonLd } from '@/components/site/ui';
import Cases from '@/components/site/Cases';
import EcosystemMap from '@/components/site/EcosystemMap';
import PricingTiers from '@/components/site/PricingTiers';
import LeadForm from '@/components/site/LeadForm';
import { buildMetadata, SITE_URL } from '@/lib/seo';
import { sitePricing, zl } from '@/lib/site/pricing';
import { SELLER } from '@/lib/seller';
import { INSTALMENTS_MARKETING } from '@/lib/tovernet/payments';
import { SELF_SERVICE_SITE } from '@/lib/tovernet/selfService';

type L = 'pl' | 'en';

export async function generateMetadata({ params: { locale } }: { params: { locale: L } }): Promise<Metadata> {
  const pl = locale === 'pl';
  return buildMetadata({
    locale,
    path: '',
    title: pl ? 'Tovernet: strony internetowe, oprogramowanie i integracje dla firm' : 'Tovernet: websites, software and integrations for businesses',
    description: pl
      ? 'Budujemy strony internetowe, własne produkty programistyczne, dedykowane systemy dla firm i integracje. Pakiety stron od 1 490 zł, systemy wyceniane indywidualnie.'
      : 'We build websites, our own software products, dedicated business systems and integrations. Website packages from PLN 1,490; systems quoted individually.',
    keywords: pl
      ? ['strony internetowe dla firm', 'oprogramowanie na zamówienie', 'modernizacja strony internetowej', 'integracje systemów', 'KsięgaI', 'software house Łódź']
      : ['business websites Poland', 'custom software', 'website modernisation', 'system integrations', 'KsięgaI'],
    ogImage: '/portfolio/nekrolog-lodz.webp',
  });
}

const COPY = {
  pl: {
    h1: 'Budujemy technologię dla biznesu.',
    lead: 'Projektujemy strony internetowe, rozwijamy własne produkty programistyczne, tworzymy dedykowane systemy dla firm i łączymy je z narzędziami, których już używasz. Jeden zespół od projektu po utrzymanie.',
    talk: 'Porozmawiajmy o projekcie', prices: 'Zobacz cennik',
    heroCap: 'Realizacja: strona Nekrolog Łódź. Produkt: KsięgaI na telefonie.',
    heroAlt: 'Strona główna nekrolog-lodz.com, zaprojektowana i utrzymywana przez Tovernet', phoneAlt: 'KsięgaI na telefonie: faktury i KSeF',
    pathsH: 'Od czego zaczynasz', pathsLead: 'Nie musisz wymieniać tego, co działa. Zakres dobieramy do sytuacji firmy.',
    paths: [
      { q: 'Nie mam strony albo mam tylko wizytówkę w Google', a: 'Nowa strona firmowa', meta: (from: string) => `od ${from}`, href: '/strony-dla-firm/' },
      { q: 'Mam stronę, ale przestała pasować do firmy', a: 'Modernizacja strony', meta: () => 'wycena po analizie', href: '/pl/modernizacja-strony-internetowej/' },
      { q: 'Chcę rezerwacje albo płatności na obecnej stronie', a: 'Integracje z istniejącą stroną', meta: () => 'zakres po rozmowie', href: '/pl/integracje/' },
      { q: 'Potrzebuję systemu do codziennej pracy firmy', a: 'Oprogramowanie na zamówienie', meta: () => 'wycena indywidualna', href: '/pl/oprogramowanie-na-zamowienie/' },
    ],
    ecoH: 'Usługi, produkty i platforma',
    ecoLead: 'Te same osoby budują strony klientów, rozwijają nasze produkty i utrzymują infrastrukturę, na której działają. Dlatego stronę, faktury, rezerwacje i płatności możemy połączyć bez pośredników.',
    ecoLinks: [['Wszystkie usługi', '/pl/uslugi/'], ['Nasze produkty', '/pl/produkty/'], ['Dla deweloperów', '/pl/dla-deweloperow/']],
    casesH: 'Realizacje, które można sprawdzić', casesLead: 'Każda realizacja ma ślad na stronie klienta albo opis na tovernet.online. Nie podajemy wyników, których nie możemy udowodnić.', allCases: 'Wszystkie realizacje',
    indH: 'Rozwiązania dla branż',
    ind: [
      ['Salony kosmetyczne i beauty', 'Strona, oferta usług, rezerwacje', '/strony-dla-salonow-kosmetycznych/'],
      ['Zakłady pogrzebowe', 'Strona, nekrologi, klepsydry', '/pl/system-dla-zakladow-pogrzebowych/'],
      ['Związki i stowarzyszenia', 'Członkowie, rejestry, opłaty', '/pl/zwiazki-kynologiczne/'],
      ['Wszystkie branże', 'Ponad 30 branż z gotowym zakresem strony', '/cennik/#branze'],
    ],
    priceH: 'Strony internetowe: cennik',
    priceLead: (inst: boolean) => `Ceny końcowe: sprzedawca korzysta ze zwolnienia podmiotowego z VAT (art. 113 ust. 1 ustawy o VAT).${inst ? ' Płatność jednorazowa albo w ratach.' : ''}`,
    priceMore: 'Większy projekt, modernizacja albo system? Wyceniamy indywidualnie.', fullPricing: 'Pełny cennik i zamówienie',
    care: (from: string) => `Opieka po publikacji od ${from} miesięcznie.`,
    devH: 'Dla deweloperów', devLead: 'Nasze produkty działają na interfejsach, które udostępniamy, gdy są gotowe. To, co dopiero powstaje, oznaczamy wprost.', devLink: 'Zasoby dla deweloperów',
    stepsH: 'Jak pracujemy',
    steps: [['Rozmowa i zakres', 'Ustalamy cel, zakres i cenę. Ofertę dostajesz na piśmie.'], ['Projekt do akceptacji', 'Widzisz projekt przed wdrożeniem i zgłaszasz poprawki.'], ['Wdrożenie', 'Publikujemy na Twojej domenie. Domena i treści należą do Ciebie.'], ['Utrzymanie', 'Aktualizacje, zmiany i rozwój w wybranym planie.']],
    ctaH: 'Porozmawiajmy o Twojej firmie', ctaLead: 'Opisz, czego potrzebujesz. Przygotujemy zakres i wycenę.', call: 'Zadzwoń',
  },
  en: {
    h1: 'We build technology for business.',
    lead: 'We design websites, develop our own software products, build dedicated business systems and connect them with the tools you already use. One team from design to maintenance.',
    talk: "Let's talk about your project", prices: 'See pricing',
    heroCap: 'Client work: Nekrolog Łódź website. Product: KsięgaI on a phone.',
    heroAlt: 'Homepage of nekrolog-lodz.com, designed and maintained by Tovernet', phoneAlt: 'KsięgaI on a phone: invoicing and KSeF',
    pathsH: 'Where you start', pathsLead: 'You do not have to replace what works. We fit the scope to your situation.',
    paths: [
      { q: 'I have no website, or only a Google listing', a: 'A new company website', meta: (from: string) => `from ${from}`, href: '/en/websites-for-companies/' },
      { q: 'My website no longer fits the business', a: 'Website modernisation', meta: () => 'quoted after review', href: '/pl/modernizacja-strony-internetowej/' },
      { q: 'I want booking or payments on my current site', a: 'Integrations with your site', meta: () => 'scope after a call', href: '/pl/integracje/' },
      { q: 'I need a system for daily operations', a: 'Custom software', meta: () => 'quoted individually', href: '/pl/oprogramowanie-na-zamowienie/' },
    ],
    ecoH: 'Services, products and platform',
    ecoLead: 'The same people build client websites, develop our products and run the infrastructure underneath. That is why we can connect a website, invoicing, booking and payments without middlemen.',
    ecoLinks: [['Products', '/pl/produkty/'], ['Developers', '/pl/dla-deweloperow/'], ['Work', '/en/projekty/']],
    casesH: 'Work you can check', casesLead: 'Every project has a credit on the client’s site or a write-up on tovernet.online. We do not quote results we cannot prove.', allCases: 'All work',
    indH: 'Industry solutions',
    ind: [
      ['Associations and clubs', 'Members, registries, fees', '/en/association-management-software/'],
      ['Funeral homes', 'Website, notices, software', '/en/funeral-home-software/'],
      ['Breeders', 'Kennel website with a litter panel', '/en/hodowcy/'],
      ['Company websites', 'Fixed packages for any business', '/en/websites-for-companies/'],
    ],
    priceH: 'Website pricing',
    priceLead: (inst: boolean) => `Final prices in PLN; the seller is VAT-exempt (Polish VAT Act art. 113(1)).${inst ? ' Pay once or in instalments.' : ''}`,
    priceMore: 'Larger project, modernisation or system? We quote individually.', fullPricing: 'Packages for companies',
    care: (from: string) => `Care after launch from ${from} a month.`,
    devH: 'For developers', devLead: 'Our products run on interfaces we open up when they are ready. What is still in progress is labelled as such.', devLink: 'Developer resources',
    stepsH: 'How we work',
    steps: [['Call and scope', 'We agree the goal, scope and price. You get the offer in writing.'], ['Design for approval', 'You see the design before launch and request changes.'], ['Launch', 'We publish on your domain. The domain and content are yours.'], ['Maintenance', 'Updates, changes and development in the plan you choose.']],
    ctaH: "Let's talk about your business", ctaLead: 'Describe what you need. We will prepare the scope and a quote.', call: 'Call',
  },
};

export default async function Home({ params: { locale } }: { params: { locale: L } }) {
  unstable_setRequestLocale(locale);
  const pl = locale === 'pl';
  const c = COPY[locale];
  const { packages, plans } = await sitePricing();
  const from = zl(Math.min(...packages.map((p) => p.priceMinor)));
  const careFrom = zl(Math.min(...plans.map((p) => p.monthlyMinor)));
  const pricingHref = pl ? (SELF_SERVICE_SITE ? '/cennik/' : '/pl/kontakt/') : '/en/websites-for-companies/';

  const org = {
    '@context': 'https://schema.org', '@type': 'Organization', name: 'Tovernet', legalName: SELLER.name, url: SITE_URL,
    logo: `${SITE_URL}/brand/tovernet-mark-flat.svg`, email: SELLER.email, telephone: SELLER.phone, taxID: SELLER.nip,
    address: { '@type': 'PostalAddress', streetAddress: SELLER.street.replace(/^ul\. /, ''), postalCode: SELLER.postal, addressLocality: SELLER.city, addressCountry: 'PL' },
    identifier: [{ '@type': 'PropertyValue', propertyID: 'KRS', value: SELLER.krs }, { '@type': 'PropertyValue', propertyID: 'REGON', value: SELLER.regon }],
  };

  const dev = pl
    ? [['Serwer MCP KsięgaI', 'preview', 'Podgląd', 'Asystenci AI pracują na danych firmy w KsięgaI po autoryzacji OAuth.'], ['KSeF w KsięgaI', 'live', 'Dostępny', 'Wysyłka i odbiór faktur w Krajowym Systemie e-Faktur z poziomu KsięgaI.'], ['Rezerwacje na stronie klienta', 'plan', 'W przygotowaniu', 'Osadzanie rezerwacji KsięgaI na innej stronie, także WordPress.']]
    : [['KsięgaI MCP server', 'preview', 'Preview', 'AI assistants work on company data in KsięgaI after OAuth authorisation.'], ['KSeF in KsięgaI', 'live', 'Available', 'Sending and receiving invoices in the Polish National e-Invoice System from KsięgaI.'], ['Booking on client sites', 'plan', 'In preparation', 'Embedding KsięgaI booking on another site, WordPress included.']];

  return (
    <Shell locale={locale}>
      <JsonLd data={org} />

      <section className="tn-section" aria-labelledby="hero-h">
        <div className="tn-container tn-split">
          <div className="tn-stack-6">
            <h1 id="hero-h" className="tn-display">{c.h1}</h1>
            <p className="tn-lead">{c.lead}</p>
            <div className="tn-actions">
              <a className="tn-btn tn-btn--primary" href="#contact">{c.talk}</a>
              <a className="tn-btn tn-btn--secondary" href={pricingHref}>{c.prices}</a>
            </div>
            <p className="tn-meta">{SELLER.name} · KRS {SELLER.krs} · {SELLER.city}</p>
          </div>
          <figure className="tn-hero-media" style={{ margin: 0 }}>
            <Shot src="/portfolio/nekrolog-lodz.webp" alt={c.heroAlt} url="nekrolog-lodz.com" width={1200} height={750} eager />
            <div className="tn-phone tn-hero-phone"><img src="/portfolio/ksiegai-phone.webp" alt={c.phoneAlt} width={390} height={844} loading="eager" /></div>
            <figcaption className="tn-figcap tn-meta tn-hero-cap">{c.heroCap}</figcaption>
          </figure>
        </div>
      </section>

      <Section id="solutions" tone="subtle" labelledBy="paths-h">
        <SectHead id="paths-h" title={c.pathsH} lead={c.pathsLead} />
        <ul className="tn-plain tn-paths tn-paths--4">
          {c.paths.map((p) => (
            <li key={p.a}><a className="tn-path" href={p.href}>
              <span className="tn-path__q">{p.q}</span>
              <span className="tn-path__a">{p.a}</span>
              <span className="tn-path__meta"><span>{p.meta(from)}</span><ArrowRight aria-hidden="true" /></span>
            </a></li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="eco-h">
        <div className="tn-split tn-split--top">
          <div className="tn-stack-5">
            <h2 id="eco-h" className="tn-h2">{c.ecoH}</h2>
            <p className="tn-lead">{c.ecoLead}</p>
            <ul className="tn-links">
              {c.ecoLinks.map(([label, href]) => <li key={href}><a href={href}>{label}<ArrowRight aria-hidden="true" /></a></li>)}
            </ul>
          </div>
          <EcosystemMap locale={locale} />
        </div>
      </Section>

      <Section tone="subtle" labelledBy="cases-h">
        <SectHead id="cases-h" title={c.casesH} lead={c.casesLead} />
        <Cases locale={locale} />
        <div style={{ marginTop: 'var(--tn-space-8)' }}><LinkArrow href={`/${locale}/projekty/`}>{c.allCases}</LinkArrow></div>
      </Section>

      <Section id="cennik" tone="subtle" labelledBy="price-h">
        <SectHead id="price-h" title={c.priceH} lead={c.priceLead(INSTALMENTS_MARKETING)} />
        <PricingTiers packages={packages} locale={locale} href={pricingHref} />
        <p className="tn-meta" style={{ marginTop: 'var(--tn-space-4)' }}>
          {c.care(careFrom)} {c.priceMore} <a href={pricingHref}>{c.fullPricing}</a>.
        </p>
      </Section>

      <Section labelledBy="ind-h">
        <SectHead id="ind-h" title={c.indH} />
        <nav className="tn-tiles" aria-labelledby="ind-h">
          {c.ind.map(([t, n, href]) => (
            <a key={href} href={href}><span><strong>{t}</strong><span>{n}</span></span><ArrowRight aria-hidden="true" /></a>
          ))}
        </nav>
      </Section>

      <Section tone="inverse" labelledBy="dev-h">
        <div className="tn-split">
          <div className="tn-stack-5">
            <h2 id="dev-h" className="tn-h2">{c.devH}</h2>
            <p className="tn-lead">{c.devLead}</p>
            <LinkArrow href="/pl/dla-deweloperow/">{c.devLink}</LinkArrow>
          </div>
          <ul className="tn-plain tn-dev-list">
            {dev.map(([name, status, label, note]) => (
              <li key={name} className="tn-stack-1">
                <p><strong>{name}</strong> <span className={`tn-status tn-status--${status}`}>{label}</span></p>
                <p className="tn-small tn-muted">{note}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section labelledBy="steps-h">
        <h2 id="steps-h" className="tn-h2" style={{ marginBottom: 'var(--tn-space-8)' }}>{c.stepsH}</h2>
        <ol className="tn-steps">
          {c.steps.map(([t, d]) => <li key={t} className="tn-stack-2"><h3 className="tn-h4">{t}</h3><p className="tn-small tn-muted">{d}</p></li>)}
        </ol>
      </Section>

      <Section id="contact" tone="subtle" labelledBy="contact-h">
        <span id="kontakt" />
        <div className="tn-split tn-split--top">
          <div className="tn-stack-4">
            <h2 id="contact-h" className="tn-h2">{c.ctaH}</h2>
            <p className="tn-lead">{c.ctaLead}</p>
            <p><a className="tn-btn tn-btn--secondary" href={SELLER.phoneHref}>{c.call} {SELLER.phone}</a></p>
            <p className="tn-meta"><a href={`mailto:${SELLER.email}`}>{SELLER.email}</a></p>
          </div>
          <LeadForm locale={locale} source="tovernet-nest:homepage-contact" />
        </div>
      </Section>
    </Shell>
  );
}
