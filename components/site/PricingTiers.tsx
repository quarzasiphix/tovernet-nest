import { Check } from 'lucide-react';
import type { SitePackage } from '@/lib/site/pricing';
import { zl } from '@/lib/site/pricing';

/** Start / Firma / Pro from the catalogue (lib/site/pricing.ts). Ordering happens on /cennik/. */
export default function PricingTiers({ packages, locale, href = '/cennik/' }: { packages: SitePackage[]; locale: 'pl' | 'en'; href?: string }) {
  const pl = locale === 'pl';
  return (
    <div className="tn-pricing">
      {packages.map((p) => (
        <div key={p.key} className={`tn-tier${p.recommended ? ' tn-tier--rec' : ''}`}>
          <div className="tn-stack-1">
            <h3 className="tn-h4">{p.name}{p.recommended && <span className="tn-status tn-status--live" style={{ marginLeft: 'var(--tn-space-2)' }}>{pl ? 'polecany' : 'recommended'}</span>}</h3>
            <p className="tn-tier__price">{zl(p.priceMinor)}</p>
          </div>
          <p className="tn-small tn-muted">{p.headline}</p>
          <ul>{p.facts.map((f) => <li key={f}><Check aria-hidden="true" />{f}</li>)}</ul>
          <a className={`tn-btn ${p.recommended ? 'tn-btn--primary' : 'tn-btn--secondary'}`} href={`${href}#cennik`}>{pl ? `Wybieram ${p.name}` : `Choose ${p.name}`}</a>
        </div>
      ))}
    </div>
  );
}
