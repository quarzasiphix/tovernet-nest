import Logo from './Logo';
import CookieSettingsButton from './CookieSettingsButton';
import { SELLER, SELLER_BLOCK } from '@/lib/seller';
import { primaryNav, secondaryNav, type Locale } from '@/lib/site/nav';

/** Site footer: navigation groups, secondary pages and the seller's legal identifiers (lib/seller.ts). */
export default function Footer({ locale }: { locale: Locale }) {
  const pl = locale === 'pl';
  const nav = primaryNav(locale);
  const pick = (key: string) => nav.find((n) => n.key === key)?.groups?.flatMap((g) => g.links) ?? [];
  const company = [
    ...secondaryNav(locale),
    { href: nav.find((n) => n.key === 'work')!.href!, label: pl ? 'Realizacje' : 'Work' },
    { href: '/pl/dla-deweloperow/', label: pl ? 'Dla deweloperów' : 'Developers' },
  ];
  const legal = [
    { href: `/${locale}/regulamin/`, label: pl ? 'Regulamin' : 'Terms' },
    { href: `/${locale}/polityka-prywatnosci/`, label: pl ? 'Polityka prywatności' : 'Privacy policy' },
    { href: `/${locale}/umowa-powierzenia/`, label: pl ? 'Umowa powierzenia' : 'Data processing agreement' },
    { href: `mailto:${SELLER.email}`, label: pl ? 'Zgłoś treść niezgodną z prawem' : 'Report illegal content' },
  ];
  const products = [...pick('products'), { href: pl ? '/pl/darmowy-generator-faktur/' : '/en/free-invoice-generator/', label: pl ? 'Darmowy generator faktur' : 'Free invoice generator' }];
  const cols: [string, { href: string; label: string }[]][] = [
    [pl ? 'Usługi' : 'Services', pick('services')],
    [pl ? 'Produkty' : 'Products', products],
    [pl ? 'Firma' : 'Company', company],
    [pl ? 'Dokumenty' : 'Legal', legal],
  ];
  return (
    <footer className="tn-inverse tn-ftr">
      <div className="tn-container">
        <div className="tn-ftr__cols">
          <div className="tn-ftr__brand tn-stack-3">
            <div className="tn-inverse-brand"><Logo href={`/${locale}/`} label={pl ? 'Tovernet: strona główna' : 'Tovernet: home'} /></div>
            <p className="tn-small tn-muted" style={{ maxWidth: '22rem' }}>
              {pl ? 'Strony internetowe, oprogramowanie dla firm, własne produkty i integracje.' : 'Websites, business software, our own products and integrations.'}
            </p>
            <p className="tn-small"><a href={SELLER.phoneHref}>{SELLER.phone}</a><br /><a href={`mailto:${SELLER.email}`}>{SELLER.email}</a></p>
          </div>
          {cols.map(([title, links]) => (
            <nav key={title} aria-label={title}>
              <h2>{title}</h2>
              <ul>
                {links.map((l) => <li key={l.href + l.label}><a href={l.href}>{l.label}</a></li>)}
                {links === legal && <li><CookieSettingsButton label={pl ? 'Ustawienia cookie' : 'Cookie settings'} /></li>}
              </ul>
            </nav>
          ))}
        </div>
        <div className="tn-ftr__legal tn-micro">
          {/* Full seller identification on every page (art. 206 § 1 KSH). */}
          <p style={{ maxWidth: "40em" }}>{SELLER_BLOCK}</p>
          <p><a href={pl ? '/en/' : '/pl/'} hrefLang={pl ? 'en' : 'pl'} lang={pl ? 'en' : 'pl'}>{pl ? 'English' : 'Polski'}</a></p>
        </div>
      </div>
    </footer>
  );
}
