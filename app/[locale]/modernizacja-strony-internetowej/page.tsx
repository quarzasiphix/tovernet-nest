import { unstable_setRequestLocale } from 'next-intl/server';
import { Check } from 'lucide-react';
import Shell from '@/components/site/Shell';
import { Section, SectHead, Shot, Faq, faqJsonLd, Crumbs, crumbsJsonLd, JsonLd, LinkArrow } from '@/components/site/ui';
import LeadForm from '@/components/site/LeadForm';
import { plMetadata, plOnlyParams } from '@/lib/site/page';
import { sitePricing, zl } from '@/lib/site/pricing';
import { SELLER } from '@/lib/seller';

export const generateStaticParams = plOnlyParams;
export const dynamicParams = false;

const PATH = '/modernizacja-strony-internetowej';
export const metadata = plMetadata(`${PATH}/`, 'Modernizacja strony internetowej bez utraty treści i pozycji | Tovernet',
  'Odświeżenie, przebudowa albo przejęcie obsługi strony firmy. Zachowujemy treści, adresy i widoczność w Google, a domena zostaje przy Tobie. Wycena po analizie strony.',
  { keywords: ['modernizacja strony internetowej', 'odświeżenie strony www', 'przebudowa strony internetowej', 'nowa strona zamiast starej', 'migracja strony WordPress'], ogImage: '/portfolio/gryfin-york.webp' });

const FAQ: [string, string][] = [
  ['Czy stracę pozycje w Google?', 'Każda zmiana strony niesie ryzyko. Ograniczamy je: zachowujemy adresy, ustawiamy przekierowania 301 i sprawdzamy indeksowanie po przełączeniu. Nie obiecujemy konkretnych pozycji.'],
  ['Czy muszę zmienić hosting?', 'Nie zawsze. Zmianę proponujemy, gdy obecny hosting ogranicza bezpieczeństwo, szybkość albo Twoją kontrolę nad stroną.'],
  ['Kto jest właścicielem domeny i treści?', 'Ty. Domena należy do Twojej firmy. Zasady przekazania treści i plików strony opisuje regulamin.'],
  ['Czy mam podać hasła w formularzu?', 'Nie. Nie prosimy o hasła w formularzach ani e-mailem. Dostęp przekazujesz po podpisaniu umowy, najlepiej przez zaproszenie w panelu dostawcy.'],
  ['Czy możecie przy okazji odświeżyć logo i kolory firmy?', 'Tak, jako usługę dodatkową wycenianą osobno. Nowa identyfikacja nie jest wymagana do modernizacji strony.'],
];

export default async function Page({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const { packages, plans } = await sitePricing();
  const firma = packages.find((p) => p.key === 'firma')!;
  const pro = packages.find((p) => p.key === 'pro')!;
  const crumbs = [{ href: '/pl/', label: 'Tovernet' }, { href: '/pl/uslugi/', label: 'Usługi' }, { href: `/pl${PATH}/`, label: 'Modernizacja strony' }];
  const signs = ['Strona źle wygląda albo trudno jej używać na telefonie.', 'Nie możesz samodzielnie zmienić cen, zdjęć ani godzin otwarcia.', 'Nie wiesz, kto ma dostęp do domeny i hostingu, albo nie masz go Ty.', 'Wygląd strony nie pasuje już do firmy po zmianie nazwy lub oferty.', 'Strona długo się ładuje albo działa na nieaktualnym oprogramowaniu.', 'Klienci nie mogą zarezerwować wizyty ani zapłacić online.'];
  return (
    <Shell locale="pl" current="services">
      <JsonLd data={crumbsJsonLd(crumbs)} />
      <JsonLd data={faqJsonLd(FAQ)} />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Service', name: 'Modernizacja strony internetowej', serviceType: 'Website modernisation', provider: { '@type': 'Organization', name: SELLER.name }, areaServed: 'PL', url: `https://tovernet.online/pl${PATH}/` }} />
      <div className="tn-container"><Crumbs items={[crumbs[0], crumbs[1], { label: crumbs[2].label }]} /></div>

      <section className="tn-section" aria-labelledby="h">
        <div className="tn-container tn-split">
          <div className="tn-stack-6">
            <h1 id="h" className="tn-h1">Modernizacja strony internetowej bez utraty tego, co już działa</h1>
            <p className="tn-lead">Odświeżamy wygląd, wymieniamy przestarzałą technologię i porządkujemy obsługę strony. Zachowujemy treści, adresy i widoczność w wyszukiwarce, a domena i dostępy zostają przy Tobie.</p>
            <div className="tn-actions">
              <a className="tn-btn tn-btn--primary" href="#wycena">Zapytaj o wycenę</a>
              <a className="tn-btn tn-btn--secondary" href="#zakresy">Zobacz zakresy</a>
            </div>
          </div>
          <Shot src="/portfolio/gryfin-york.webp" alt="Strona hodowlagryfinyork.pl po przeniesieniu ze starego WordPressa" url="hodowlagryfinyork.pl" width={1200} height={750} eager
                caption={<>Gryfin York: treści i zdjęcia przenieśliśmy ze starego WordPressa na nową stronę z panelem. <a href="/pl/projekty/gryfin-york/">Opis realizacji</a></>} />
        </div>
      </section>

      <Section tone="subtle" labelledBy="signs-h">
        <SectHead id="signs-h" title="Kiedy modernizacja ma sens" lead="Jeśli rozpoznajesz dwie lub więcej z tych sytuacji, warto przyjrzeć się stronie." />
        <ul className="tn-signs">{signs.map((t) => <li key={t}><Check aria-hidden="true" /><span>{t}</span></li>)}</ul>
      </Section>

      <Section labelledBy="keep-h">
        <SectHead id="keep-h" title="Co zachowujemy" lead="Modernizacja zaczyna się od spisu tego, co już pracuje dla firmy." />
        <table className="tn-table">
          <thead><tr><th scope="col">Element</th><th scope="col">Jak go chronimy</th></tr></thead>
          <tbody>
            <tr><th scope="row">Treści i zdjęcia</th><td>Przenosimy je na nową stronę; zmieniamy tylko to, co uzgodnisz.</td></tr>
            <tr><th scope="row">Adresy podstron</th><td>Zostawiamy te same adresy. Gdy adres musi się zmienić, ustawiamy przekierowanie 301 ze starego na nowy.</td></tr>
            <tr><th scope="row">Widoczność w Google</th><td>Sprawdzamy indeksowanie przed i po przełączeniu. Nie gwarantujemy pozycji, ograniczamy ryzyko ich utraty.</td></tr>
            <tr><th scope="row">Domena i poczta</th><td>Domena pozostaje Twoją własnością. Zmianę DNS planujemy tak, żeby nie przerwać działania poczty.</td></tr>
            <tr><th scope="row">Formularze i integracje</th><td>Przenosimy formularze, mapy i narzędzia, z których korzystasz, albo proponujemy zamienniki.</td></tr>
          </tbody>
        </table>
      </Section>

      <Section id="zakresy" tone="subtle" labelledBy="scope-h">
        <SectHead id="scope-h" title="Trzy zakresy" lead="Zakres i cenę ustalamy po analizie strony. Jeśli nowa strona mieści się w pakiecie z cennika, obowiązuje cena pakietu." />
        <div className="tn-scopes">
          <div className="tn-scope"><h3 className="tn-h3">Odświeżenie</h3><p className="tn-small">Nowy wygląd na obecnej technologii.</p><ul className="tn-list"><li>Układ i typografia dopasowane do telefonów</li><li>Spójny wygląd z obecną identyfikacją firmy</li><li>Poprawki szybkości i dostępności</li></ul><p className="tn-scope__price">Wycena po analizie</p></div>
          <div className="tn-scope"><h3 className="tn-h3">Przebudowa</h3><p className="tn-small">Nowa strona z przeniesieniem treści.</p><ul className="tn-list"><li>Migracja treści, zdjęć i adresów</li><li>Mapa przekierowań 301</li><li>Panel do samodzielnej edycji</li></ul><p className="tn-scope__price">Pakiet {firma.name} ({zl(firma.priceMinor)}) lub {pro.name} ({zl(pro.priceMinor)}), gdy zakres się mieści; większy projekt wyceniamy</p></div>
          <div className="tn-scope"><h3 className="tn-h3">Przejęcie obsługi</h3><p className="tn-small">Bierzemy odpowiedzialność za działającą stronę.</p><ul className="tn-list"><li>Uporządkowanie dostępów i kont</li><li>Kopie zapasowe i aktualizacje</li><li>Przeniesienie hostingu, gdy to potrzebne</li></ul><p className="tn-scope__price">Wycena indywidualna · <a href="/pl/przejecie-obslugi-strony/">szczegóły</a></p></div>
        </div>
        <p className="tn-meta" style={{ marginTop: 'var(--tn-space-4)' }}>Nowe logo, kolory i materiały firmowe przygotujemy jako usługę dodatkową, wycenianą osobno. Stałą opiekę po wdrożeniu oferujemy od {zl(Math.min(...plans.map((p) => p.monthlyMinor)))} miesięcznie dla stron, które prowadzimy.</p>
      </Section>

      <Section labelledBy="steps-h">
        <h2 id="steps-h" className="tn-h2" style={{ marginBottom: 'var(--tn-space-8)' }}>Jak przebiega modernizacja</h2>
        <ol className="tn-steps" style={{ ['--tn-steps' as string]: 5 }}>
          {[['Analiza', 'Spis podstron, treści, dostępów i integracji.'], ['Plan', 'Zakres, cena i mapa adresów do akceptacji.'], ['Wdrożenie na kopii', 'Nowa strona powstaje obok działającej.'], ['Przełączenie', 'Przekierowania, DNS, kontrola indeksowania.'], ['Opieka', 'Aktualizacje i zmiany w wybranym planie.']].map(([t, d]) => (
            <li key={t} className="tn-stack-2"><h3 className="tn-h4">{t}</h3><p className="tn-small tn-muted">{d}</p></li>
          ))}
        </ol>
      </Section>

      <Section tone="subtle" labelledBy="keep-site-h">
        <div>
          <div className="tn-stack-4" style={{ maxWidth: '44rem' }}>
            <span className="tn-status tn-status--plan">Rezerwacje na Twojej stronie: w przygotowaniu</span>
            <h2 id="keep-site-h" className="tn-h2">Nie musisz wymieniać dobrej strony</h2>
            <p className="tn-muted">Jeśli strona działa, nie przebudowujemy jej na siłę. Rezerwacje online na profilu KsięgaI działają już dziś, a przycisk na Twojej stronie może do nich prowadzić. Osadzenie kalendarza bezpośrednio na stronie, także na WordPressie, przygotowujemy.</p>
            <LinkArrow href="/pl/integracje/">Integracje z istniejącą stroną</LinkArrow>
          </div>
        </div>
      </Section>

      <Section labelledBy="faq-h">
        <SectHead id="faq-h" title="Pytania" />
        <Faq items={FAQ} />
      </Section>

      <Section id="wycena" tone="subtle" labelledBy="ask-h">
        <div className="tn-split tn-split--top">
          <div className="tn-stack-4">
            <h2 id="ask-h" className="tn-h2">Sprawdźmy Twoją stronę</h2>
            <p className="tn-lead">Podaj adres strony i napisz, co chcesz zmienić. Przygotujemy propozycję zakresu i ceny. Nie podawaj haseł.</p>
            <p><a href={SELLER.phoneHref} className="tn-btn tn-btn--secondary">Zadzwoń {SELLER.phone}</a></p>
          </div>
          <LeadForm locale="pl" source="tovernet-nest:modernizacja" intro="Zapytanie: modernizacja strony" />
        </div>
      </Section>
    </Shell>
  );
}
