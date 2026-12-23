import { unstable_setRequestLocale } from 'next-intl/server';
import { ArrowUpRight, Check } from 'lucide-react';
import Shell from '@/components/site/Shell';
import { Section, SectHead, Shot, Crumbs, crumbsJsonLd, JsonLd, StatusLabel, LinkArrow } from '@/components/site/ui';
import { plMetadata, plOnlyParams } from '@/lib/site/page';

export const generateStaticParams = plOnlyParams;
export const dynamicParams = false;

// Replaces /pl/projekty/dalvo/ (301 in public/_redirects). EN keeps /en/projekty/dalvo/.
export const metadata = plMetadata('/produkty/dalvo/', 'Dalvo: międzynarodowa marka KsięgaI | produkt Tovernet',
  'Dalvo to międzynarodowa marka KsięgaI na tej samej platformie: jedno konto w obu markach, firmy w obsługiwanych krajach. Wczesny dostęp.',
  { otherLocalePath: '/projekty/dalvo/', ogImage: '/portfolio/dalvo.webp', keywords: ['Dalvo', 'KsięgaI', 'oprogramowanie dla firm za granicą'] });

export default function Page({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const crumbs = [{ href: '/pl/', label: 'Tovernet' }, { href: '/pl/produkty/', label: 'Produkty' }, { href: '/pl/produkty/dalvo/', label: 'Dalvo' }];
  const points: [string, string][] = [
    ['Jedno konto, obie marki', 'Konto utworzone w Dalvo działa również w KsięgaI i odwrotnie, bez ponownej rejestracji firmy.'],
    ['Jurysdykcja niezależna od marki', 'O regułach, dokumentach i funkcjach decyduje aktywna firma i jej kraj, nie domena ani język interfejsu.'],
    ['Jeden produkt, lokalne moduły', 'Zamiast osobnego systemu dla każdego kraju rozwijamy jedną platformę z modułami lokalnymi.'],
  ];
  return (
    <Shell locale="pl" current="products" altHref="/en/projekty/dalvo/">
      <JsonLd data={crumbsJsonLd(crumbs)} />
      <div className="tn-container"><Crumbs items={[crumbs[0], crumbs[1], { label: 'Dalvo' }]} /></div>
      <section className="tn-section" aria-labelledby="h">
        <div className="tn-container tn-split">
          <div className="tn-stack-5">
            <StatusLabel status="early">Wczesny dostęp</StatusLabel>
            <h1 id="h" className="tn-h1">Dalvo: międzynarodowa marka KsięgaI</h1>
            <p className="tn-lead">Ta sama platforma do prowadzenia firmy, pod marką dla rynków poza Polską. Dostępne funkcje różnią się w zależności od kraju firmy.</p>
            <div className="tn-actions">
              <a className="tn-btn tn-btn--primary" href="https://dalvo.work/" rel="noopener">Przejdź do dalvo.work<ArrowUpRight aria-hidden="true" /></a>
              <a className="tn-btn tn-btn--secondary" href="/pl/produkty/ksiegai/">Poznaj KsięgaI</a>
            </div>
          </div>
          <Shot src="/portfolio/dalvo.webp" alt="Strona główna dalvo.work" url="dalvo.work" width={1200} height={750} eager />
        </div>
      </section>
      <Section tone="subtle" labelledBy="p-h">
        <SectHead id="p-h" title="Jak działa Dalvo" />
        <ul className="tn-signs">{points.map(([t, d]) => <li key={t}><Check aria-hidden="true" /><span className="tn-stack-1" style={{ display: 'grid' }}><strong>{t}</strong><span className="tn-small tn-muted">{d}</span></span></li>)}</ul>
      </Section>
      <Section labelledBy="m-h">
        <SectHead id="m-h" title="Inne produkty" />
        <LinkArrow href="/pl/produkty/">Wszystkie produkty</LinkArrow>
      </Section>
    </Shell>
  );
}
