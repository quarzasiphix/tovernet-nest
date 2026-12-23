import { unstable_setRequestLocale } from 'next-intl/server';
import { Check } from 'lucide-react';
import Shell from '@/components/site/Shell';
import { Section, SectHead, Faq, faqJsonLd, Crumbs, crumbsJsonLd, JsonLd } from '@/components/site/ui';
import LeadForm from '@/components/site/LeadForm';
import { plMetadata, plOnlyParams } from '@/lib/site/page';
import { SELLER } from '@/lib/seller';
import { ArrowRight } from 'lucide-react';

export const generateStaticParams = plOnlyParams;
export const dynamicParams = false;

const PATH = '/przejecie-obslugi-strony';
export const metadata = plMetadata(`${PATH}/`, 'Przejęcie obsługi strony internetowej i migracja hostingu | Tovernet',
  'Zmiana firmy obsługującej stronę: porządkujemy dostępy, domenę i hosting, przenosimy stronę bez przerwy w działaniu i bierzemy odpowiedzialność za utrzymanie. Wycena indywidualna.',
  { keywords: ['przejęcie obsługi strony internetowej', 'zmiana firmy obsługującej stronę', 'migracja hostingu', 'przeniesienie strony na inny hosting', 'opieka nad stroną www'] });

const FAQ: [string, string][] = [
  ['Czy poprzedni wykonawca musi się zgodzić?', 'Do przeniesienia potrzebujesz dostępu do domeny i hostingu albo plików strony. Jeśli ich nie masz, pomagamy ustalić, co należy do Twojej firmy i jak to odzyskać. Nie doradzamy prawnie; w sporze wskazujemy, kiedy warto skorzystać z pomocy prawnika.'],
  ['Czy strona przestanie działać podczas migracji?', 'Planujemy przełączenie tak, żeby strona i poczta działały bez przerwy. Najpierw kopia i test u nas, potem zmiana DNS.'],
  ['Czy muszę przebudować stronę?', 'Nie. Przejmujemy obsługę strony takiej, jaka jest. Modernizację proponujemy tylko wtedy, gdy obecna technologia nie pozwala jej bezpiecznie utrzymać.'],
  ['Jak przekazać dostępy?', 'Nie wysyłaj haseł e-mailem ani przez formularz. Po podpisaniu umowy dostęp przekazujesz przez zaproszenie w panelu dostawcy albo podczas wspólnej rozmowy.'],
];

export default function Page({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const crumbs = [{ href: '/pl/', label: 'Tovernet' }, { href: '/pl/uslugi/', label: 'Usługi' }, { href: `/pl${PATH}/`, label: 'Przejęcie obsługi' }];
  const guides: [string, string][] = [
    ['Jak odzyskać kontrolę nad domeną, stroną i kontami', '/pl/odzyskaj-kontrole-cyfrowa/'],
    ['Odzyskanie domeny i strony od wykonawcy', '/pl/odzyskanie-domeny-i-strony/'],
    ['Wykonawca nie chce wydać strony', '/pl/wykonawca-nie-chce-wydac-strony/'],
    ['Audyt dostawcy usług cyfrowych', '/pl/audyt-dostawcy-uslug-cyfrowych/'],
  ];
  return (
    <Shell locale="pl" current="services">
      <JsonLd data={crumbsJsonLd(crumbs)} />
      <JsonLd data={faqJsonLd(FAQ)} />
      <div className="tn-container"><Crumbs items={[crumbs[0], crumbs[1], { label: crumbs[2].label }]} /></div>

      <section className="tn-section" aria-labelledby="h">
        <div className="tn-container"><div className="tn-stack-6" style={{ maxWidth: '48rem' }}>
          <h1 id="h" className="tn-h1">Przejęcie obsługi strony i migracja hostingu</h1>
          <p className="tn-lead">Zmieniasz firmę, która prowadzi Twoją stronę? Porządkujemy dostępy, domenę i hosting, przenosimy stronę bez przerwy w działaniu i bierzemy odpowiedzialność za jej utrzymanie.</p>
          <div className="tn-actions">
            <a className="tn-btn tn-btn--primary" href="#wycena">Zapytaj o wycenę</a>
            <a className="tn-btn tn-btn--secondary" href="/pl/modernizacja-strony-internetowej/">Modernizacja strony</a>
          </div>
          <p className="tn-meta">Wycena indywidualna, po sprawdzeniu strony i dostępów.</p>
        </div></div>
      </section>

      <Section tone="subtle" labelledBy="scope-h">
        <SectHead id="scope-h" title="Co obejmuje przejęcie" />
        <ul className="tn-signs">
          {['Spis domeny, hostingu, poczty, kont i integracji: co jest czyje i kto ma dostęp', 'Domena zarejestrowana na Twoją firmę, nie na wykonawcę', 'Kopia strony i bazy przed jakąkolwiek zmianą', 'Migracja na nowy hosting, gdy obecny ogranicza bezpieczeństwo lub kontrolę', 'Aktualizacje, kopie zapasowe i monitorowanie w stałej opiece', 'Lista dostępów przekazana Tobie na piśmie'].map((t) => <li key={t}><Check aria-hidden="true" /><span>{t}</span></li>)}
        </ul>
      </Section>

      <Section labelledBy="steps-h">
        <h2 id="steps-h" className="tn-h2" style={{ marginBottom: 'var(--tn-space-8)' }}>Jak to przebiega</h2>
        <ol className="tn-steps">
          {[['Rozmowa', 'Co działa, co nie działa i jakie dostępy masz dziś.'], ['Spis i plan', 'Lista elementów, ryzyk i zakres z ceną do akceptacji.'], ['Przeniesienie', 'Kopia, test u nas, zmiana DNS w ustalonym oknie.'], ['Opieka', 'Utrzymanie i zmiany w wybranym planie.']].map(([t, d]) => (
            <li key={t} className="tn-stack-2"><h3 className="tn-h4">{t}</h3><p className="tn-small tn-muted">{d}</p></li>
          ))}
        </ol>
      </Section>

      <Section tone="subtle" labelledBy="guides-h">
        <SectHead id="guides-h" title="Poradniki: gdy współpraca z wykonawcą się skończyła" />
        <ul className="tn-links" style={{ maxWidth: '44rem' }}>
          {guides.map(([t, href]) => <li key={href}><a href={href}>{t}<ArrowRight aria-hidden="true" /></a></li>)}
        </ul>
      </Section>

      <Section labelledBy="faq-h">
        <SectHead id="faq-h" title="Pytania" />
        <Faq items={FAQ} />
      </Section>

      <Section id="wycena" tone="subtle" labelledBy="ask-h">
        <div className="tn-split tn-split--top">
          <div className="tn-stack-4">
            <h2 id="ask-h" className="tn-h2">Opisz swoją sytuację</h2>
            <p className="tn-lead">Podaj adres strony i napisz, kto ją dziś obsługuje. Odpowiemy z planem i wyceną. Nie podawaj haseł.</p>
            <p><a href={SELLER.phoneHref} className="tn-btn tn-btn--secondary">Zadzwoń {SELLER.phone}</a></p>
          </div>
          <LeadForm locale="pl" source="tovernet-nest:przejecie-obslugi" intro="Zapytanie: przejęcie obsługi strony" />
        </div>
      </Section>
    </Shell>
  );
}
