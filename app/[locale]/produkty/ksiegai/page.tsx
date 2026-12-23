import { unstable_setRequestLocale } from 'next-intl/server';
import { ArrowUpRight, Check } from 'lucide-react';
import Shell from '@/components/site/Shell';
import { Section, SectHead, Shot, Crumbs, crumbsJsonLd, JsonLd, StatusLabel, LinkArrow } from '@/components/site/ui';
import { plMetadata, plOnlyParams } from '@/lib/site/page';

export const generateStaticParams = plOnlyParams;
export const dynamicParams = false;

// Replaces /pl/projekty/ksiegai/ (301 in public/_redirects). EN keeps /en/projekty/ksiegai/.
export const metadata = plMetadata('/produkty/ksiegai/', 'KsięgaI: faktury, KSeF i dokumenty firmy | produkt Tovernet',
  'KsięgaI to program do faktur i KSeF dla polskich firm, który rozwija i utrzymuje Tovernet: faktury, wyciągi bankowe, dokumenty, wiele firm i ról, rezerwacje online i serwer MCP.',
  { otherLocalePath: '/projekty/ksiegai/', ogImage: '/portfolio/ksiegai.webp', keywords: ['KsięgaI', 'program do faktur KSeF', 'faktury KSeF', 'oprogramowanie dla firm'] });

export default function Page({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const crumbs = [{ href: '/pl/', label: 'Tovernet' }, { href: '/pl/produkty/', label: 'Produkty' }, { href: '/pl/produkty/ksiegai/', label: 'KsięgaI' }];
  const features: [string, string, 'live' | 'preview'][] = [
    ['Faktury i KSeF', 'Wystawianie faktur i wysyłka do Krajowego Systemu e-Faktur, z odbiorem statusów.', 'live'],
    ['Bank i płatności', 'Dopasowanie przelewów z wyciągów do faktur; płatności online przez KsięgaI Pay.', 'live'],
    ['Wiele firm i ról', 'Właściciel, księgowa i pracownicy z osobnymi uprawnieniami, w kilku firmach na jednym koncie.', 'live'],
    ['Profil firmy i rezerwacje', 'Publiczny profil z rezerwacją usług i terminów online.', 'live'],
    ['Serwer MCP', 'Asystenci AI pracują na danych firmy po autoryzacji OAuth.', 'preview'],
  ];
  return (
    <Shell locale="pl" current="products" altHref="/en/projekty/ksiegai/">
      <JsonLd data={crumbsJsonLd(crumbs)} />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'KsięgaI', applicationCategory: 'BusinessApplication', operatingSystem: 'Web', url: 'https://www.ksiegai.pl/', publisher: { '@type': 'Organization', name: 'Tovernet Sp. z o.o.' } }} />
      <div className="tn-container"><Crumbs items={[crumbs[0], crumbs[1], { label: 'KsięgaI' }]} /></div>
      <section className="tn-section" aria-labelledby="h">
        <div className="tn-container tn-split">
          <div className="tn-stack-5">
            <StatusLabel status="live">Dostępny</StatusLabel>
            <h1 id="h" className="tn-h1">KsięgaI: faktury, KSeF i dokumenty firmy</h1>
            <p className="tn-lead">Program, który projektujemy, rozwijamy i utrzymujemy jako własny produkt. Łączy faktury, KSeF, płatności, dokumenty i bank w jednym miejscu, z uprawnieniami dla każdej osoby w firmie.</p>
            <div className="tn-actions">
              <a className="tn-btn tn-btn--primary" href="https://www.ksiegai.pl/" rel="noopener">Przejdź do ksiegai.pl<ArrowUpRight aria-hidden="true" /></a>
              <a className="tn-btn tn-btn--secondary" href="/pl/darmowy-generator-faktur/">Darmowy generator faktur</a>
            </div>
          </div>
          <Shot src="/portfolio/ksiegai.webp" alt="Strona główna ksiegai.pl" url="ksiegai.pl" width={1200} height={750} eager />
        </div>
      </section>
      <Section tone="subtle" labelledBy="f-h">
        <SectHead id="f-h" title="Co robi KsięgaI" lead="Pełny opis funkcji i cennik są na ksiegai.pl. Tu najważniejsze elementy, ze statusem." />
        <ul className="tn-signs">
          {features.map(([t, d, st]) => (
            <li key={t}><Check aria-hidden="true" /><span className="tn-stack-1" style={{ display: 'grid' }}><strong>{t} {st === 'preview' && <span className="tn-status tn-status--preview">Podgląd</span>}</strong><span className="tn-small tn-muted">{d}</span></span></li>
          ))}
        </ul>
      </Section>
      <Section labelledBy="t-h">
        <SectHead id="t-h" title="KsięgaI w projektach Tovernet" lead="Łączymy KsięgaI ze stronami i systemami klientów: rezerwacje na profilu, płatności i faktury w jednym obiegu." />
        <div className="tn-actions"><LinkArrow href="/pl/integracje/">Integracje</LinkArrow><LinkArrow href="/pl/dla-deweloperow/">Dla deweloperów</LinkArrow><LinkArrow href="/pl/produkty/dalvo/">Dalvo: międzynarodowa marka</LinkArrow></div>
      </Section>
    </Shell>
  );
}
