import type { Metadata } from 'next';
import Shell from '@/components/site/Shell';
import { Section, SectHead, Crumbs, crumbsJsonLd, JsonLd, Btn, Cta, LinkArrow } from '@/components/site/ui';
import { NICHES, type Niche } from '@/lib/tovernet/niches';
import { familyOf, type NicheFamily } from '@/lib/tovernet/niches/index';
import { sitePricing, zl } from '@/lib/site/pricing';

/**
 * Hub of every website template: one card per niche landing page (lib/tovernet/niches.ts).
 * Thumbnails are captures of each page's fictional sample site (public/templates/<key>.webp,
 * regenerate with scripts/capture-templates.mjs after changing a template).
 */

const URL = 'https://tovernet.online/strony-dla/';
const title = 'Strony internetowe dla firm z każdej branży: szablony i przykłady | Tovernet';
const description = 'Wszystkie szablony stron Tovernet w jednym miejscu: budownictwo, uroda, gastronomia, transport, biura, nieruchomości, IT, energetyka, kancelarie i inne. Zobacz przykładową stronę dla swojej branży i ceny pakietów.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: URL },
  openGraph: { title, description, url: URL, locale: 'pl_PL', type: 'website' },
  robots: { index: true, follow: true },
};

type Group = 'construction' | 'beauty' | 'food' | 'local' | 'transport' | 'estate' | 'offices' | 'tech';
const GROUPS: [Group, string, string][] = [
  ['construction', 'Budownictwo i instalacje', 'Zakres prac, obszar działania i zapytanie o wycenę z telefonu.'],
  ['beauty', 'Uroda', 'Cennik zabiegów i rezerwacja tam, gdzie salon już przyjmuje wizyty.'],
  ['food', 'Gastronomia', 'Menu, godziny, dojazd i zamówienia.'],
  ['local', 'Usługi lokalne i motoryzacja', 'Usługi, okolica, flota i szybki kontakt.'],
  ['transport', 'Transport i logistyka', 'Zakres przewozów i zapytanie o transport.'],
  ['estate', 'Nieruchomości', 'Inwestycje, oferty, zarządzanie i zapytania klientów.'],
  ['offices', 'Biura, doradztwo i kancelarie', 'Zakres usług, sposób pracy i pierwszy kontakt.'],
  ['tech', 'Projektowanie, IT i energetyka', 'Projekty, produkty i informacje dla klientów lub mieszkańców.'],
];

const BY_FAMILY: Partial<Record<NicheFamily, Group>> = {
  beauty: 'beauty', food: 'food', local: 'local', rental: 'local', transport: 'transport',
  estate: 'estate', professional: 'offices', consulting: 'offices', law: 'offices',
  engineering: 'tech', tech: 'tech', energy: 'tech',
};
const ESTATE_PRO = new Set(['pro_realestate', 'pro_property']);

const groupOf = (n: Niche): Group | null => {
  if (n.variant === 'business') return null;
  if (ESTATE_PRO.has(n.variant)) return 'estate';
  const f = familyOf(n.variant);
  return f ? BY_FAMILY[f] ?? null : 'construction';
};

function Card({ n }: { n: Niche }) {
  return (
    <li>
      <a className="tn-tpl" href={n.path}>
        <span className="tn-tpl__shot">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/templates/${n.key}.webp`} alt="" width={600} height={375} loading="lazy" decoding="async" />
        </span>
        <span className="tn-tpl__name">{n.label}</span>
        <span className="tn-small tn-muted">{n.intro.split('. ')[0].replace(/\.$/, '')}.</span>
      </a>
    </li>
  );
}

export default async function Page() {
  const { packages } = await sitePricing();
  const from = zl(Math.min(...packages.map((p) => p.priceMinor)));
  const general = NICHES.find((n) => n.variant === 'business');
  const crumbs = [{ href: '/pl/', label: 'Tovernet' }, { href: '/strony-dla/', label: 'Strony dla branż' }];
  const itemList = {
    '@context': 'https://schema.org', '@type': 'ItemList', name: 'Szablony stron internetowych dla branż',
    itemListElement: NICHES.map((n, i) => ({ '@type': 'ListItem', position: i + 1, name: n.label, url: `https://tovernet.online${n.path}` })),
  };

  return (
    <Shell locale="pl" current="industries" altHref="/en/websites-for-companies/">
      <JsonLd data={crumbsJsonLd(crumbs)} />
      <JsonLd data={itemList} />
      <div className="tn-container"><Crumbs items={[crumbs[0], { label: 'Strony dla branż' }]} /></div>

      <section className="tn-section" aria-labelledby="h" style={{ paddingBottom: 'var(--tn-space-8)' }}>
        <div className="tn-container"><div className="tn-stack-5" style={{ maxWidth: '48rem' }}>
          <h1 id="h" className="tn-h1">Strony internetowe dla firm z każdej branży</h1>
          <p className="tn-lead">
            Każda branża ma osobny szablon: układ, teksty i formularz dopasowane do tego, jak klienci szukają takich usług.
            Wybierz swoją, żeby zobaczyć przykładową stronę i ceny. Pakiety od {from}.
          </p>
          <div className="tn-actions">
            <Btn href="/cennik/">Zobacz cennik</Btn>
            {general && <Btn href={general.path} kind="secondary">Strona dla dowolnej firmy</Btn>}
          </div>
          <p className="tn-meta">Przykłady pokazują fikcyjne firmy. Twoja strona dostaje Twoje treści, zdjęcia i dane.</p>
          <nav aria-label="Grupy branż"><ul className="tn-plain tn-chips">{GROUPS.map(([g, label]) => <li key={g}><a href={`#branza-${g}`}>{label}</a></li>)}</ul></nav>
        </div></div>
      </section>

      {GROUPS.map(([g, label, lead], i) => {
        const items = NICHES.filter((n) => groupOf(n) === g);
        if (!items.length) return null;
        return (
          <Section key={g} id={`branza-${g}`} tone={i % 2 ? 'subtle' : undefined} labelledBy={`g-${g}`}>
            <SectHead id={`g-${g}`} title={label} lead={lead} />
            <ul className="tn-plain tn-tpls">{items.map((n) => <Card key={n.key} n={n} />)}</ul>
          </Section>
        );
      })}

      <Section tone={GROUPS.length % 2 ? 'subtle' : undefined} labelledBy="other-h">
        <SectHead id="other-h" title="Nie widzisz swojej branży?" lead="Ogólny szablon pasuje do większości firm usługowych. Dopasujemy go do Twojej oferty, a jeśli potrzebujesz czegoś więcej, przygotujemy wycenę." />
        <div className="tn-actions" style={{ alignItems: 'center' }}>
          {general && <LinkArrow href={general.path}>Strona dla dowolnej firmy</LinkArrow>}
          <LinkArrow href="/pl/system-dla-zakladow-pogrzebowych/">Zakłady pogrzebowe</LinkArrow>
          <LinkArrow href="/pl/hodowcy/">Hodowcy</LinkArrow>
          <LinkArrow href="/pl/zwiazki-kynologiczne/">Związki i stowarzyszenia</LinkArrow>
        </div>
      </Section>

      <Section labelledBy="cta-h">
        <Cta title={<span id="cta-h">Masz już stronę?</span>} lead="Możemy ją odświeżyć albo przebudować na szablonie Twojej branży, zachowując treści i adresy.">
          <Btn href="/pl/modernizacja-strony-internetowej/">Modernizacja strony</Btn>
          <Btn href="/pl/kontakt/" kind="secondary">Porozmawiajmy</Btn>
        </Cta>
      </Section>
    </Shell>
  );
}
