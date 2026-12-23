import { unstable_setRequestLocale } from 'next-intl/server';
import { ArrowRight } from 'lucide-react';
import Shell from '@/components/site/Shell';
import { Section, SectHead, Crumbs, crumbsJsonLd, JsonLd, Cta } from '@/components/site/ui';
import { plMetadata, plOnlyParams } from '@/lib/site/page';
import { sitePricing, zl } from '@/lib/site/pricing';
import { SELF_SERVICE_SITE } from '@/lib/tovernet/selfService';

export const generateStaticParams = plOnlyParams;
export const dynamicParams = false;

export const metadata = plMetadata('/uslugi/', 'Usługi: strony internetowe, modernizacja, oprogramowanie, integracje | Tovernet',
  'Strony internetowe dla firm w pakietach, modernizacja i przejęcie obsługi stron, oprogramowanie na zamówienie, integracje i stała opieka. Jeden zespół od projektu po utrzymanie.');

export default async function Page({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const { packages, plans } = await sitePricing();
  const from = zl(Math.min(...packages.map((p) => p.priceMinor)));
  const careFrom = zl(Math.min(...plans.map((p) => p.monthlyMinor)));
  const crumbs = [{ href: '/pl/', label: 'Tovernet' }, { href: '/pl/uslugi/', label: 'Usługi' }];
  const rows: [string, string, string, string][] = [
    ['Strony internetowe dla firm', 'Nowa strona w pakiecie Start, Firma lub Pro, z tekstami i formularzem.', `od ${from}`, '/strony-dla-firm/'],
    ['Modernizacja strony', 'Odświeżenie albo przebudowa bez utraty treści, adresów i widoczności.', 'wycena po analizie', '/pl/modernizacja-strony-internetowej/'],
    ['Przejęcie obsługi i migracja', 'Domena, hosting i dostępy uporządkowane, strona przeniesiona bez przerwy.', 'wycena indywidualna', '/pl/przejecie-obslugi-strony/'],
    ['Oprogramowanie na zamówienie', 'Panele klienta, rejestry, systemy branżowe i automatyzacja procesów.', 'wycena indywidualna', '/pl/oprogramowanie-na-zamowienie/'],
    ['Integracje z istniejącą stroną', 'Rezerwacje, płatności, faktury KsięgaI przy stronie, którą już masz.', 'zakres po rozmowie', '/pl/integracje/'],
    ['Opieka i widoczność', 'Hosting, kopie, aktualizacje, zmiany treści i praca nad widocznością lokalną.', `od ${careFrom} / mies.`, SELF_SERVICE_SITE ? '/cennik/#cennik' : '/pl/kontakt/'],
  ];
  return (
    <Shell locale="pl" current="services">
      <JsonLd data={crumbsJsonLd(crumbs)} />
      <div className="tn-container"><Crumbs items={[crumbs[0], { label: 'Usługi' }]} /></div>
      <section className="tn-section" aria-labelledby="h" style={{ paddingBottom: 'var(--tn-space-8)' }}>
        <div className="tn-container"><div className="tn-stack-5" style={{ maxWidth: '48rem' }}>
          <h1 id="h" className="tn-h1">Usługi</h1>
          <p className="tn-lead">Budujemy i utrzymujemy strony, systemy i integracje dla firm. Zakres dobieramy do sytuacji: nie musisz wymieniać tego, co działa.</p>
        </div></div>
      </section>
      <Section labelledBy="h">
        <ul className="tn-rows">
          {rows.map(([t, d, v, href]) => (
            <li key={t}><a className="tn-row" href={href}><span className="tn-row__title">{t}</span><span className="tn-muted">{d}</span><span className="tn-row__value">{v}</span><ArrowRight aria-hidden="true" /></a></li>
          ))}
        </ul>
        <p className="tn-meta" style={{ marginTop: 'var(--tn-space-4)' }}>Ceny końcowe; sprzedawca korzysta ze zwolnienia podmiotowego z VAT (art. 113 ust. 1 ustawy o VAT). Nowe logo i identyfikację wizualną przygotowujemy jako usługę dodatkową.</p>
      </Section>
      <Section tone="subtle" labelledBy="cta-h">
        <Cta title={<span id="cta-h">Nie wiesz, od czego zacząć?</span>} lead="Opisz firmę i to, co chcesz poprawić. Zaproponujemy zakres i cenę.">
          <a className="tn-btn tn-btn--primary" href="/pl/kontakt/">Porozmawiajmy</a>
          <a className="tn-btn tn-btn--secondary" href="/pl/projekty/">Zobacz realizacje</a>
        </Cta>
      </Section>
    </Shell>
  );
}
