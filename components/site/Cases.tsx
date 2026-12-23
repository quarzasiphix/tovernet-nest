import { siteProjects, localize, evidenceHref, type Locale } from '@/lib/tovernet/portfolio';
import { LinkArrow, Shot } from './ui';

/** Verified work from lib/tovernet/portfolio.ts (siteRank order). No outcomes, only what was built. */
export default function Cases({ locale, limit = 3, heading = 'h3' }: { locale: Locale; limit?: number; heading?: 'h2' | 'h3' }) {
  const pl = locale === 'pl';
  const H = heading;
  return (
    <div className="tn-cases">
      {siteProjects().slice(0, limit).map((p) => {
        const t = localize(p, locale);
        const shot = p.shots[0];
        const credit = t.evidence.find((e) => e.kind === 'site_credit');
        return (
          <article key={p.slug} className="tn-case">
            <Shot src={shot.src} alt={t.alt(shot)} width={shot.width} height={shot.height} crop />
            <div className="tn-case__body tn-stack-2">
              <p className="tn-meta">{t.category}{shot.note ? (pl ? ' · zrzut na danych testowych' : ' · screenshot with test data') : ''}</p>
              <H className="tn-h3">{p.name}</H>
            </div>
            <ul className="tn-case__facts">
              {t.built.slice(0, 3).map((b) => <li key={b}>{b}</li>)}
              {credit && <li>{credit.label}</li>}
            </ul>
            {p.caseStudy && <div style={{ marginTop: 'var(--tn-space-3)' }}><LinkArrow href={evidenceHref(p.caseStudy, locale)}>{pl ? 'Opis realizacji' : 'Case study'}</LinkArrow></div>}
          </article>
        );
      })}
    </div>
  );
}
