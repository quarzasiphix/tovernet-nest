import { ArrowRight } from 'lucide-react';
import { STATUS_LABEL } from '@/lib/site/status';

export const BEAUTY_KEYS: string[] = ['kosmetyka', 'fryzjerzy', 'spa'];

/**
 * Three ways in for beauty businesses (docs/sales/BOOKING_SDK_SALES_PATH.md): a new site, a better
 * existing site, or booking without moving the site. Booking embed on external sites is not built
 * yet, so it is labelled; booking on a KsięgaI profile is live (deployed 2026-12-09).
 */
export default function BeautyPaths({ nicheKey }: { nicheKey: string }) {
  const paths = [
    { q: 'Nie masz jeszcze strony', a: 'Nowa strona salonu', d: 'Pakiet ze stroną, cennikiem zabiegów i przyciskiem do rezerwacji, który prowadzi tam, gdzie już przyjmujesz wizyty.', meta: 'Pakiety i ceny poniżej', href: '#cennik' },
    { q: 'Masz stronę, ale nie prowadzi do rezerwacji', a: 'Modernizacja obecnej strony', d: 'Nowy wygląd, czytelna oferta i ścieżka do rezerwacji. Zachowujemy treści i adresy, także na WordPressie.', meta: 'Wycena po analizie', href: '/pl/modernizacja-strony-internetowej/' },
    { q: 'Chcesz rezerwacje bez zmiany strony', a: 'Rezerwacje przy obecnej stronie', d: 'Rezerwacje online na profilu KsięgaI działają już dziś; przycisk na Twojej stronie prowadzi do profilu.', meta: '', href: '/pl/integracje/' },
  ];
  return (
    <section className="tn-section tn-section--subtle" aria-labelledby="paths-h" data-niche={nicheKey}>
      <div className="tn-container">
        <div className="tn-sect-head">
          <h2 id="paths-h" className="tn-h2">Od czego zacząć</h2>
          <p className="tn-lead">Nie musisz zmieniać wszystkiego naraz. Wybierz to, co pasuje do salonu dzisiaj.</p>
        </div>
        <ul className="tn-plain tn-paths tn-paths--3">
          {paths.map((p, i) => (
            <li key={p.a}><a className="tn-path" href={p.href}>
              <span className="tn-path__q">{p.q}</span>
              <span className="tn-path__a">{p.a}</span>
              <span className="tn-small tn-muted">{p.d}</span>
              <span className="tn-path__meta">
                {i === 2
                  ? <span className="tn-stack-1" style={{ display: 'grid' }}>
                      <span className="tn-status tn-status--live">Profil KsięgaI: {STATUS_LABEL.pl.live.toLowerCase()}</span>
                      <span className="tn-status tn-status--plan">Kalendarz na Twojej stronie: w przygotowaniu</span>
                    </span>
                  : <span>{p.meta}</span>}
                <ArrowRight aria-hidden="true" />
              </span>
            </a></li>
          ))}
        </ul>
      </div>
    </section>
  );
}
