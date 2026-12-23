import { unstable_setRequestLocale } from 'next-intl/server';
import Shell from '@/components/site/Shell';
import { Section, SectHead, Faq, faqJsonLd, Crumbs, crumbsJsonLd, JsonLd, StatusLabel } from '@/components/site/ui';
import LeadForm from '@/components/site/LeadForm';
import { plMetadata, plOnlyParams } from '@/lib/site/page';
import { SELLER } from '@/lib/seller';
import type { Status } from '@/lib/site/status';

export const generateStaticParams = plOnlyParams;
export const dynamicParams = false;

const PATH = '/integracje';
export const metadata = plMetadata(`${PATH}/`, 'Integracje z istniejącą stroną: rezerwacje, płatności, faktury | Tovernet',
  'Rezerwacje online, płatności i faktury KsięgaI przy stronie, którą już masz, także na WordPressie. Przy każdej integracji podajemy, co działa dziś, a co przygotowujemy.',
  { keywords: ['rezerwacje online na stronę', 'system rezerwacji WordPress', 'integracja płatności online', 'integracja KSeF', 'integracje systemów firmy'] });

const FAQ: [string, string][] = [
  ['Czy muszę zmieniać stronę, żeby mieć rezerwacje?', 'Nie. Przycisk na obecnej stronie może prowadzić do Twojego profilu rezerwacji w KsięgaI. Osadzenie kalendarza bezpośrednio na stronie przygotowujemy; zapisz się, jeśli chcesz wdrożyć je jako jeden z pierwszych salonów lub firm.'],
  ['Czy to działa z WordPressem?', 'Przycisk z linkiem do profilu rezerwacji działa na każdej stronie, także WordPress. Kalendarz osadzony na stronie WordPress udostępnimy po zakończeniu wdrożeń pilotażowych.'],
  ['Kto obsługuje płatności?', 'Płatności w produktach Tovernet obsługuje KsięgaI Pay, a operatorem płatności jest Stripe. Nie jesteśmy bankiem ani instytucją płatniczą.'],
  ['Ile kosztuje integracja?', 'Zależy od strony i zakresu. Po rozmowie podajemy cenę na piśmie, zanim cokolwiek zaczniemy.'],
];

type Row = { name: string; what: string; how: string; status: Status; label: string };
const ROWS: Row[] = [
  { name: 'Rezerwacje na profilu KsięgaI', what: 'Klient wybiera usługę i termin na Twoim profilu; Ty prowadzisz kalendarz w KsięgaI.', how: 'Przycisk lub link na obecnej stronie, w Google i w mediach społecznościowych.', status: 'live', label: 'Dostępne' },
  { name: 'Kalendarz rezerwacji na Twojej stronie', what: 'Rezerwacja bez wychodzenia ze strony, także WordPress.', how: 'Skrypt lub komponent osadzony na stronie; najpierw wdrożenia pilotażowe.', status: 'plan', label: 'W przygotowaniu' },
  { name: 'Płatności i zaliczki', what: 'Płatności online w produktach Tovernet przez KsięgaI Pay (operator: Stripe).', how: 'W ramach produktów Tovernet; płatności na innej stronie wyceniamy jako integrację na zamówienie.', status: 'live', label: 'Dostępne w produktach Tovernet' },
  { name: 'Faktury i KSeF', what: 'Wystawianie i wysyłka faktur do KSeF w KsięgaI.', how: 'Konto KsięgaI; połączenie z Twoim sklepem lub systemem wyceniamy indywidualnie.', status: 'live', label: 'Dostępne w KsięgaI' },
  { name: 'Formularze, CRM i automatyzacja', what: 'Zapytania ze strony trafiają tam, gdzie pracujesz: e-mail, arkusz, CRM.', how: 'Integracja na zamówienie.', status: 'live', label: 'Na zamówienie' },
];

export default function Page({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const crumbs = [{ href: '/pl/', label: 'Tovernet' }, { href: '/pl/uslugi/', label: 'Usługi' }, { href: `/pl${PATH}/`, label: 'Integracje' }];
  return (
    <Shell locale="pl" current="services">
      <JsonLd data={crumbsJsonLd(crumbs)} />
      <JsonLd data={faqJsonLd(FAQ)} />
      <div className="tn-container"><Crumbs items={[crumbs[0], crumbs[1], { label: crumbs[2].label }]} /></div>

      <section className="tn-section" aria-labelledby="h">
        <div className="tn-container"><div className="tn-stack-6" style={{ maxWidth: '48rem' }}>
          <h1 id="h" className="tn-h1">Integracje z istniejącą stroną</h1>
          <p className="tn-lead">Rezerwacje, płatności i faktury przy stronie, którą już masz. Nie musisz jej wymieniać, żeby korzystać z naszych produktów. Przy każdej integracji piszemy wprost, co działa dziś, a co przygotowujemy.</p>
          <div className="tn-actions">
            <a className="tn-btn tn-btn--primary" href="#zapytanie">Zapytaj o integrację</a>
            <a className="tn-btn tn-btn--secondary" href="/pl/produkty/ksiegai/">Poznaj KsięgaI</a>
          </div>
        </div></div>
      </section>

      <Section tone="subtle" labelledBy="list-h">
        <SectHead id="list-h" title="Co możemy połączyć" lead="Statusy sprawdzone 23.12.2026." />
        <table className="tn-table">
          <thead><tr><th scope="col">Integracja</th><th scope="col">Co daje</th><th scope="col">Jak działa</th><th scope="col">Status</th></tr></thead>
          <tbody>
            {ROWS.map((r) => (
              <tr key={r.name}><th scope="row">{r.name}</th><td>{r.what}</td><td>{r.how}</td><td><StatusLabel status={r.status}>{r.label}</StatusLabel></td></tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section labelledBy="pilot-h">
        <div className="tn-stack-4" style={{ maxWidth: '44rem' }}>
          <StatusLabel status="plan">W przygotowaniu</StatusLabel>
          <h2 id="pilot-h" className="tn-h2">Rezerwacje na Twojej stronie: wdrożenia pilotażowe</h2>
          <p className="tn-muted">Kalendarz KsięgaI osadzony bezpośrednio na stronie firmy przygotowujemy razem z pierwszymi klientami. Do czasu publikacji nie sprzedajemy go jako gotowej funkcji i nie dodajemy do pakietów. Jeśli chcesz go wdrożyć jako jeden z pierwszych, napisz w formularzu poniżej.</p>
        </div>
      </Section>

      <Section tone="subtle" labelledBy="faq-h">
        <SectHead id="faq-h" title="Pytania" />
        <Faq items={FAQ} />
      </Section>

      <Section id="zapytanie" labelledBy="ask-h">
        <div className="tn-split tn-split--top">
          <div className="tn-stack-4">
            <h2 id="ask-h" className="tn-h2">Zapytaj o integrację</h2>
            <p className="tn-lead">Podaj adres strony i napisz, co chcesz połączyć. Odpowiemy, co da się zrobić dziś i za ile.</p>
            <p><a href={SELLER.phoneHref} className="tn-btn tn-btn--secondary">Zadzwoń {SELLER.phone}</a></p>
          </div>
          <LeadForm locale="pl" source="tovernet-nest:booking_integration" intro="Zapytanie: integracja z istniejącą stroną" />
        </div>
      </Section>
    </Shell>
  );
}
