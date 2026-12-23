import { unstable_setRequestLocale } from 'next-intl/server';
import Shell from '@/components/site/Shell';
import { Section, Crumbs, crumbsJsonLd, JsonLd } from '@/components/site/ui';
import LeadForm from '@/components/site/LeadForm';
import { plMetadata, plOnlyParams } from '@/lib/site/page';
import { SELLER } from '@/lib/seller';

export const generateStaticParams = plOnlyParams;
export const dynamicParams = false;

export const metadata = plMetadata('/kontakt/', 'Kontakt | Tovernet', `Napisz albo zadzwoń: ${SELLER.phone}, ${SELLER.email}. ${SELLER.name}, ${SELLER.street}, ${SELLER.postal} ${SELLER.city}.`);

export default function Page({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const crumbs = [{ href: '/pl/', label: 'Tovernet' }, { href: '/pl/kontakt/', label: 'Kontakt' }];
  return (
    <Shell locale="pl">
      <JsonLd data={crumbsJsonLd(crumbs)} />
      <div className="tn-container"><Crumbs items={[crumbs[0], { label: 'Kontakt' }]} /></div>
      <Section labelledBy="h">
        <div className="tn-split tn-split--top">
          <div className="tn-stack-5">
            <h1 id="h" className="tn-h1">Porozmawiajmy</h1>
            <p className="tn-lead">Opisz, czego potrzebujesz: nowej strony, zmian w obecnej, systemu albo integracji. Przygotujemy zakres i wycenę.</p>
            <dl className="tn-facts">
              <dt>Telefon</dt><dd><a href={SELLER.phoneHref} className="tn-num">{SELLER.phone}</a></dd>
              <dt>E-mail</dt><dd><a href={`mailto:${SELLER.email}`}>{SELLER.email}</a></dd>
              <dt>Adres</dt><dd>{SELLER.name}<br />{SELLER.street}<br />{SELLER.postal} {SELLER.city}</dd>
              <dt>Dane</dt><dd>KRS {SELLER.krs} · NIP {SELLER.nip}</dd>
            </dl>
            <p className="tn-meta">Masz już projekt u nas? <a href="/panel/">Panel klienta</a></p>
          </div>
          <LeadForm locale="pl" source="tovernet-nest:kontakt" />
        </div>
      </Section>
    </Shell>
  );
}
