import { unstable_setRequestLocale } from 'next-intl/server';
import { ArrowUpRight } from 'lucide-react';
import Shell from '@/components/site/Shell';
import { Section, SectHead, Shot, Crumbs, crumbsJsonLd, JsonLd, StatusLabel, LinkArrow } from '@/components/site/ui';
import { plMetadata, plOnlyParams } from '@/lib/site/page';
import { PRODUCTS, statusText } from '@/lib/site/status';

export const generateStaticParams = plOnlyParams;
export const dynamicParams = false;

export const metadata = plMetadata('/produkty/', 'Produkty Tovernet: KsięgaI, KsięgaI Pay, Dalvo, Tovernet Związki',
  'Oprogramowanie, które Tovernet rozwija i utrzymuje: KsięgaI do faktur i KSeF, płatności KsięgaI Pay, międzynarodowe Dalvo i Tovernet Związki dla organizacji członkowskich. Z aktualnym statusem dostępności.');

const DETAIL: Record<string, { shot?: [string, string, string]; facts: [string, string][]; external?: [string, string] }> = {
  ksiegai: { shot: ['/portfolio/ksiegai.webp', 'Strona główna ksiegai.pl', 'ksiegai.pl'], facts: [['Zakres', 'Faktury i KSeF, wyciągi bankowe, dokumenty, wiele firm i ról, rezerwacje online'], ['Dla kogo', 'Firmy i biura w Polsce']], external: ['https://www.ksiegai.pl/', 'ksiegai.pl'] },
  'ksiegai-pay': { facts: [['Zakres', 'Płatności online i zaliczki w produktach Tovernet'], ['Operator', 'Stripe; Tovernet nie jest bankiem ani instytucją płatniczą']] },
  dalvo: { shot: ['/portfolio/dalvo.webp', 'Strona główna dalvo.work', 'dalvo.work'], facts: [['Zakres', 'Ta sama platforma co KsięgaI, jedno konto w obu markach'], ['Dla kogo', 'Firmy działające poza Polską; funkcje zależą od kraju']], external: ['https://dalvo.work/', 'dalvo.work'] },
  zwiazki: { facts: [['Zakres', 'Członkowie, hodowle, rejestr, wnioski i składki'], ['Dla kogo', 'Związki kynologiczne i inne organizacje członkowskie'], ['Wdrożenie', 'Z naszym zespołem, po rozmowie']] },
};

export default function Page({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const crumbs = [{ href: '/pl/', label: 'Tovernet' }, { href: '/pl/produkty/', label: 'Produkty' }];
  return (
    <Shell locale="pl" current="products" altHref="/en/projekty/">
      <JsonLd data={crumbsJsonLd(crumbs)} />
      <div className="tn-container"><Crumbs items={[crumbs[0], { label: 'Produkty' }]} /></div>
      <section className="tn-section" aria-labelledby="h" style={{ paddingBottom: 'var(--tn-space-8)' }}>
        <div className="tn-container"><div className="tn-stack-5" style={{ maxWidth: '48rem' }}>
          <h1 id="h" className="tn-h1">Nasze produkty</h1>
          <p className="tn-lead">Oprogramowanie, które sami projektujemy, rozwijamy i utrzymujemy. Tutaj pokazujemy, czym jest każdy produkt i na jakim etapie. Cennik i rejestracja są na stronie produktu.</p>
        </div></div>
      </section>
      <Section labelledBy="h">
        {PRODUCTS.map((p) => {
          const d = DETAIL[p.key];
          return (
            <article key={p.key} id={p.key} className={`tn-product${d.shot ? '' : ' tn-product--text'}`}>
              <div className="tn-stack-4">
                <StatusLabel status={p.status}>{statusText(p.status, 'pl', p.statusText)}</StatusLabel>
                <h2 className="tn-h2">{p.name}</h2>
                <p className="tn-muted">{p.summary.pl}</p>
                <dl className="tn-facts">{d.facts.flatMap(([k, v]) => [<dt key={k}>{k}</dt>, <dd key={k + '-v'}>{v}</dd>])}</dl>
                <div className="tn-actions" style={{ alignItems: 'center' }}>
                  {p.href.pl.startsWith('/pl/produkty/#') ? null : <LinkArrow href={p.href.pl}>Więcej o {p.name}</LinkArrow>}
                  {d.external && <a className="tn-link-arrow" href={d.external[0]} rel="noopener">{d.external[1]}<ArrowUpRight aria-hidden="true" /></a>}
                </div>
              </div>
              {d.shot && <Shot src={d.shot[0]} alt={d.shot[1]} url={d.shot[2]} width={1200} height={750} />}
            </article>
          );
        })}
      </Section>
      <Section tone="subtle" labelledBy="how-h">
        <SectHead id="how-h" title="Produkty i usługi razem" lead="Produkty działają samodzielnie, ale możemy je połączyć ze stroną albo systemem firmy: rezerwacje, płatności, faktury i dokumenty." />
        <LinkArrow href="/pl/integracje/">Integracje z istniejącą stroną</LinkArrow>
      </Section>
    </Shell>
  );
}
