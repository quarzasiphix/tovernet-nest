import { unstable_setRequestLocale } from 'next-intl/server';
import { Check } from 'lucide-react';
import Shell from '@/components/site/Shell';
import { Section, SectHead, Shot, Crumbs, crumbsJsonLd, JsonLd, Faq, faqJsonLd, LinkArrow } from '@/components/site/ui';
import LeadForm from '@/components/site/LeadForm';
import { plMetadata, plOnlyParams } from '@/lib/site/page';
import { SELLER } from '@/lib/seller';

export const generateStaticParams = plOnlyParams;
export const dynamicParams = false;

const PATH = '/oprogramowanie-na-zamowienie';
export const metadata = plMetadata(`${PATH}/`, 'Oprogramowanie na zamówienie i automatyzacja dla firm | Tovernet',
  'Panele klienta, rejestry, systemy branżowe, integracje i automatyzacja procesów, budowane na zamówienie i utrzymywane przez ten sam zespół. Wycena indywidualna.',
  { keywords: ['oprogramowanie na zamówienie', 'dedykowany system dla firmy', 'aplikacja webowa na zamówienie', 'automatyzacja procesów w firmie', 'panel klienta'], ogImage: '/portfolio/pok-dashboard.webp' });

const FAQ: [string, string][] = [
  ['Ile kosztuje system na zamówienie?', 'Zależy od zakresu. Po rozmowie i spisaniu wymagań podajemy cenę i harmonogram na piśmie. Większe projekty dzielimy na etapy z osobną akceptacją.'],
  ['Czyj jest kod i dane?', 'Dane należą do Ciebie. Zasady praw do kodu, licencji na nasze komponenty i eksportu danych zapisujemy w umowie przed rozpoczęciem prac.'],
  ['Czy system może korzystać z KsięgaI?', 'Tak. Faktury, KSeF, płatności i rezerwacje możemy oprzeć na KsięgaI zamiast budować je od nowa.'],
];

export default function Page({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const crumbs = [{ href: '/pl/', label: 'Tovernet' }, { href: '/pl/uslugi/', label: 'Usługi' }, { href: `/pl${PATH}/`, label: 'Oprogramowanie na zamówienie' }];
  return (
    <Shell locale="pl" current="services">
      <JsonLd data={crumbsJsonLd(crumbs)} />
      <JsonLd data={faqJsonLd(FAQ)} />
      <div className="tn-container"><Crumbs items={[crumbs[0], crumbs[1], { label: crumbs[2].label }]} /></div>
      <section className="tn-section" aria-labelledby="h">
        <div className="tn-container tn-split">
          <div className="tn-stack-6">
            <h1 id="h" className="tn-h1">Oprogramowanie na zamówienie</h1>
            <p className="tn-lead">Systemy do codziennej pracy firmy: panele klienta, rejestry, obieg dokumentów, integracje i automatyzacja. Budujemy je i utrzymujemy tym samym zespołem, który rozwija nasze produkty.</p>
            <div className="tn-actions">
              <a className="tn-btn tn-btn--primary" href="#zapytanie">Opisz projekt</a>
              <a className="tn-btn tn-btn--secondary" href="/pl/projekty/pokiu/">Zobacz POKIU</a>
            </div>
            <p className="tn-meta">Wycena indywidualna, po spisaniu wymagań.</p>
          </div>
          <Shot src="/portfolio/pok-dashboard.webp" alt="Program biura POK: pulpit z szybkimi akcjami i liczbami księgi, dane testowe" width={1200} height={750} eager
                caption="POKIU: program biura związku kynologicznego. Niezależny system klienta; zrzut na danych testowych." />
        </div>
      </section>
      <Section tone="subtle" labelledBy="what-h">
        <SectHead id="what-h" title="Co budujemy" />
        <ul className="tn-signs">
          {['Panele klienta i strefy logowania', 'Rejestry, kartoteki i obieg wniosków', 'Generatory dokumentów i wydruki', 'Płatności i faktury oparte na KsięgaI', 'Integracje z systemami, których już używasz', 'Automatyzacja powtarzalnych czynności'].map((t) => <li key={t}><Check aria-hidden="true" /><span>{t}</span></li>)}
        </ul>
      </Section>
      <Section labelledBy="cases-h">
        <SectHead id="cases-h" title="Przykłady" />
        <ul className="tn-links" style={{ maxWidth: '44rem' }}>
          <li><a href="/pl/projekty/pokiu/">POKIU: księga rodowodowa, panel hodowcy, weryfikacja kodem QR</a></li>
          <li><a href="/pl/projekty/klepsydra/">Klepsydra: generator klepsydr z podglądem A4 i płatnym kontem</a></li>
          <li><a href="/pl/produkty/ksiegai/">KsięgaI: nasz produkt do faktur i KSeF</a></li>
        </ul>
      </Section>
      <Section tone="subtle" labelledBy="steps-h">
        <h2 id="steps-h" className="tn-h2" style={{ marginBottom: 'var(--tn-space-8)' }}>Jak pracujemy</h2>
        <ol className="tn-steps">
          {[['Wymagania', 'Rozmowa, spis procesów i tego, co ma się zmienić.'], ['Oferta i etapy', 'Zakres, cena i harmonogram na piśmie.'], ['Budowa', 'Wersje do sprawdzenia po każdym etapie.'], ['Utrzymanie', 'Hosting, kopie, poprawki i rozwój.']].map(([t, d]) => (
            <li key={t} className="tn-stack-2"><h3 className="tn-h4">{t}</h3><p className="tn-small tn-muted">{d}</p></li>
          ))}
        </ol>
      </Section>
      <Section labelledBy="faq-h">
        <SectHead id="faq-h" title="Pytania" />
        <Faq items={FAQ} />
      </Section>
      <Section id="zapytanie" tone="subtle" labelledBy="ask-h">
        <div className="tn-split tn-split--top">
          <div className="tn-stack-4">
            <h2 id="ask-h" className="tn-h2">Opisz projekt</h2>
            <p className="tn-lead">Napisz, jaki proces chcesz usprawnić i kto będzie z systemu korzystał.</p>
            <p><a href={SELLER.phoneHref} className="tn-btn tn-btn--secondary">Zadzwoń {SELLER.phone}</a></p>
            <LinkArrow href="/pl/integracje/">Albo zacznij od integracji</LinkArrow>
          </div>
          <LeadForm locale="pl" source="tovernet-nest:oprogramowanie" intro="Zapytanie: oprogramowanie na zamówienie" />
        </div>
      </Section>
    </Shell>
  );
}
