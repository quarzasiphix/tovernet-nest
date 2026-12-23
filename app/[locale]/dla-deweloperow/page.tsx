import { unstable_setRequestLocale } from 'next-intl/server';
import Shell from '@/components/site/Shell';
import { Section, SectHead, Crumbs, crumbsJsonLd, JsonLd, StatusLabel, LinkArrow } from '@/components/site/ui';
import { plMetadata, plOnlyParams } from '@/lib/site/page';
import type { Status } from '@/lib/site/status';
import { SELLER } from '@/lib/seller';

export const generateStaticParams = plOnlyParams;
export const dynamicParams = false;

export const metadata = plMetadata('/dla-deweloperow/', 'Dla deweloperów: serwer MCP KsięgaI, KSeF, integracje | Tovernet',
  'Interfejsy, na których działają produkty Tovernet: serwer MCP KsięgaI (podgląd), KSeF w KsięgaI i rezerwacje na stronach klientów (w przygotowaniu). Każdy zasób ma status.');

type Item = { name: string; status: Status; label: string; text: string };
const ITEMS: Item[] = [
  { name: 'Serwer MCP KsięgaI', status: 'preview', label: 'Podgląd', text: 'Asystenci AI (klienci MCP) pracują na danych firmy w KsięgaI po autoryzacji OAuth, z uprawnieniami użytkownika. Limity i warunki publicznego dostępu potwierdzimy przed pełnym udostępnieniem.' },
  { name: 'KSeF w KsięgaI', status: 'live', label: 'Dostępny w KsięgaI', text: 'Wysyłka i odbiór faktur w Krajowym Systemie e-Faktur z poziomu aplikacji KsięgaI.' },
  { name: 'Rezerwacje na stronach klientów', status: 'plan', label: 'W przygotowaniu', text: 'Osadzanie rezerwacji KsięgaI na zewnętrznych stronach, także WordPress. Dokumentację opublikujemy po wdrożeniach pilotażowych.' },
  { name: 'Publiczne API i SDK', status: 'plan', label: 'W planach', text: 'Udokumentowane API dla integracji z KsięgaI i Dalvo. Do czasu publikacji integracje realizujemy jako usługę.' },
];

export default function Page({ params: { locale } }: { params: { locale: string } }) {
  unstable_setRequestLocale(locale);
  const crumbs = [{ href: '/pl/', label: 'Tovernet' }, { href: '/pl/dla-deweloperow/', label: 'Dla deweloperów' }];
  return (
    <Shell locale="pl" current="dev">
      <JsonLd data={crumbsJsonLd(crumbs)} />
      <div className="tn-container"><Crumbs items={[crumbs[0], { label: 'Dla deweloperów' }]} /></div>
      <section className="tn-section" aria-labelledby="h" style={{ paddingBottom: 'var(--tn-space-8)' }}>
        <div className="tn-container"><div className="tn-stack-5" style={{ maxWidth: '48rem' }}>
          <h1 id="h" className="tn-h1">Dla deweloperów</h1>
          <p className="tn-lead">Nasze produkty działają na interfejsach, które udostępniamy, gdy są gotowe. Każdy zasób poniżej ma status: dostępny, podgląd albo w przygotowaniu.</p>
        </div></div>
      </section>
      <Section labelledBy="h">
        <ul className="tn-plain tn-dev-items">
          {ITEMS.map((i) => (
            <li key={i.name} className="tn-stack-2">
              <h2 className="tn-h3">{i.name}</h2>
              <StatusLabel status={i.status}>{i.label}</StatusLabel>
              <p className="tn-muted tn-body">{i.text}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section tone="inverse" labelledBy="mcp-h">
        <div className="tn-split">
          <div className="tn-stack-4">
            <span className="tn-status tn-status--preview">Podgląd</span>
            <h2 id="mcp-h" className="tn-h2">Połączenie z serwerem MCP</h2>
            <p className="tn-lead">Serwer wymaga zalogowania do KsięgaI przez OAuth. Klient MCP widzi tylko te firmy i dane, do których masz dostęp.</p>
          </div>
          <pre className="tn-code" aria-label="Przykład konfiguracji klienta MCP"><code>{'{\n  '}<b>&quot;mcpServers&quot;</b>{': {\n    '}<b>&quot;ksiegai&quot;</b>{': {\n      '}<b>&quot;url&quot;</b>{': "https://mcp.ksiegai.pl/mcp"\n    }\n  }\n}'}</code></pre>
        </div>
      </Section>
      <Section labelledBy="ask-h">
        <SectHead id="ask-h" title="Integracja przed publikacją API?" lead="Połączenie z KsięgaI lub Dalvo możemy zbudować dla Ciebie jako usługę, na tych samych interfejsach, z których korzystają nasze produkty." />
        <div className="tn-actions"><LinkArrow href="/pl/integracje/">Integracje</LinkArrow><LinkArrow href="/pl/kontakt/">Kontakt</LinkArrow><a className="tn-link-arrow" href={`mailto:${SELLER.email}`}>{SELLER.email}</a></div>
      </Section>
    </Shell>
  );
}
