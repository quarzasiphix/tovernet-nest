import { PRODUCTS, statusText, STATUS_LABEL, type Status } from '@/lib/site/status';

type Node = { name: string; note: string; status?: Status; label?: string; href?: string };

/** Direction C's ecosystem diagram: services, products and developer tools on one team and platform. */
export default function EcosystemMap({ locale }: { locale: 'pl' | 'en' }) {
  const pl = locale === 'pl';
  const services: Node[] = pl
    ? [{ name: 'Strony i modernizacje', note: 'Nowe strony, odświeżenie, przejęcie obsługi', href: '/pl/uslugi/' }, { name: 'Systemy na zamówienie', note: 'Panele, rejestry, integracje', href: '/pl/oprogramowanie-na-zamowienie/' }]
    : [{ name: 'Websites and rebuilds', note: 'New sites, refreshes, takeovers', href: '/en/websites-for-companies/' }, { name: 'Custom systems', note: 'Portals, registries, integrations', href: '/pl/oprogramowanie-na-zamowienie/' }];
  const products: Node[] = PRODUCTS.map((p) => ({ name: p.name, note: p.summary[locale], status: p.status, label: statusText(p.status, locale, p.statusText), href: p.href[locale] }));
  const dev: Node[] = pl
    ? [{ name: 'Serwer MCP KsięgaI', note: 'Asystenci AI na danych firmy, po OAuth', status: 'preview', label: STATUS_LABEL.pl.preview, href: '/pl/dla-deweloperow/' }, { name: 'Rezerwacje na stronie klienta', note: 'Osadzenie rezerwacji KsięgaI na innej stronie', status: 'plan', label: 'W przygotowaniu' }]
    : [{ name: 'KsięgaI MCP server', note: 'AI assistants on company data, via OAuth', status: 'preview', label: STATUS_LABEL.en.preview, href: '/pl/dla-deweloperow/' }, { name: 'Booking on client sites', note: 'Embedding KsięgaI booking on another site', status: 'plan', label: 'In preparation' }];
  const group = (title: string, nodes: Node[]) => (
    <div className="tn-stack-2">
      <p className="tn-meta">{title}</p>
      <ul className="tn-plain tn-map__grid">
        {nodes.map((n) => (
          <li key={n.name} style={{ display: 'grid' }}>
            {(() => {
              const body = (<>
                <strong>{n.name}</strong>
                <span>{n.note}</span>
                {n.status && <span className={`tn-status tn-status--${n.status}`}>{n.label}</span>}
              </>);
              return n.href ? <a className="tn-node" href={n.href}>{body}</a> : <div className="tn-node">{body}</div>;
            })()}
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <figure className="tn-map" style={{ margin: 0 }} aria-label={pl ? 'Jak łączą się usługi, produkty i narzędzia' : 'How services, products and tools connect'}>
      <div className="tn-map__core">
        <strong>Tovernet</strong>
        <p className="tn-small tn-muted">{pl ? 'Jeden zespół, jedna infrastruktura i jedno konto klienta' : 'One team, one infrastructure, one client account'}</p>
      </div>
      <div className="tn-map__rail" aria-hidden="true"><i /></div>
      <div className="tn-stack-4">
        {group(pl ? 'Usługi' : 'Services', services)}
        {group(pl ? 'Produkty' : 'Products', products)}
        {group(pl ? 'Dla deweloperów' : 'For developers', dev)}
      </div>
      <figcaption className="tn-map__foot tn-micro tn-muted">{pl ? 'Statusy sprawdzone 23.12.2026.' : 'Statuses checked 23 Dec 2026.'}</figcaption>
    </figure>
  );
}
