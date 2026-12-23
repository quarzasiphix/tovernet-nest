import { unstable_setRequestLocale } from 'next-intl/server';
import Shell from '@/components/site/Shell';
import { Section, SectHead, Crumbs, crumbsJsonLd, JsonLd, LinkArrow } from '@/components/site/ui';
import { plMetadata, plOnlyParams } from '@/lib/site/page';
import { SELLER } from '@/lib/seller';

export const generateStaticParams = plOnlyParams;
export const dynamicParams = false;

export const metadata = plMetadata('/o-nas/', 'O nas: Tovernet Sp. z o.o. | strony, oprogramowanie, produkty',
  'Tovernet Sp. z o.o. z Aleksandrowa Łódzkiego buduje strony internetowe, oprogramowanie na zamówienie i własne produkty: KsięgaI, Dalvo i Tovernet Związki. Dane rejestrowe i zasady pracy.');

export default function Page({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const crumbs = [{ href: '/pl/', label: 'Tovernet' }, { href: '/pl/o-nas/', label: 'O nas' }];
  const rules: [string, string][] = [
    ['Piszemy, co działa dziś', 'Przy każdym produkcie i integracji podajemy status. Nie sprzedajemy funkcji, których jeszcze nie ma.'],
    ['Nie obiecujemy wyników, których nie kontrolujemy', 'Nie gwarantujemy pozycji w Google ani liczby zapytań. Pokazujemy, co zbudowaliśmy, i dajemy to sprawdzić.'],
    ['Twoje zostaje Twoje', 'Domena rejestrowana na Twoją firmę, dane i treści do pobrania. Zasady zapisujemy w regulaminie i umowie.'],
    ['Jeden zespół od projektu po utrzymanie', 'Ci sami ludzie budują strony klientów, rozwijają nasze produkty i utrzymują infrastrukturę.'],
  ];
  const data: [string, string][] = [
    ['Nazwa', SELLER.name], ['Adres', `${SELLER.street}, ${SELLER.postal} ${SELLER.city}`], ['KRS', SELLER.krs], ['Sąd rejestrowy', SELLER.court],
    ['NIP', SELLER.nip], ['REGON', SELLER.regon], ['Kapitał zakładowy', SELLER.capital], ['Kontakt', `${SELLER.email}, ${SELLER.phone}`],
  ];
  return (
    <Shell locale="pl">
      <JsonLd data={crumbsJsonLd(crumbs)} />
      <div className="tn-container"><Crumbs items={[crumbs[0], { label: 'O nas' }]} /></div>
      <section className="tn-section" aria-labelledby="h">
        <div className="tn-container"><div className="tn-stack-5" style={{ maxWidth: '48rem' }}>
          <h1 id="h" className="tn-h1">O nas</h1>
          <p className="tn-lead">Tovernet to firma technologiczna z Aleksandrowa Łódzkiego. Budujemy strony internetowe i oprogramowanie dla firm oraz rozwijamy własne produkty: KsięgaI, Dalvo i Tovernet Związki.</p>
        </div></div>
      </section>
      <Section tone="subtle" labelledBy="rules-h">
        <SectHead id="rules-h" title="Jak pracujemy" />
        <ul className="tn-plain tn-needs">{rules.map(([t, d]) => <li key={t} className="tn-stack-2"><h3 className="tn-h4">{t}</h3><p className="tn-muted">{d}</p></li>)}</ul>
      </Section>
      <Section labelledBy="data-h">
        <SectHead id="data-h" title="Dane firmy" />
        <dl className="tn-facts" style={{ maxWidth: '48rem' }}>{data.flatMap(([k, v]) => [<dt key={k}>{k}</dt>, <dd key={k + '-v'}>{v}</dd>])}</dl>
        <div className="tn-actions" style={{ marginTop: 'var(--tn-space-6)' }}><LinkArrow href="/pl/projekty/">Realizacje</LinkArrow><LinkArrow href="/pl/produkty/">Produkty</LinkArrow><LinkArrow href="/pl/kontakt/">Kontakt</LinkArrow></div>
      </Section>
    </Shell>
  );
}
