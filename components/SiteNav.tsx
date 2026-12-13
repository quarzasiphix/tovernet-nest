import { kennelClubHref } from '@/lib/kennel-club-paths';
import { useTranslations } from 'next-intl';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import AccountLink from '@/components/tovernet/AccountLink';
import SiteMenu, { type NavItem } from '@/components/SiteMenu';
import { funeralHref } from '@/lib/funeral-solution';
import { SELF_SERVICE_SITE } from '@/lib/tovernet/selfService';

/** Brand mark + wordmark. The mark is a 2x WebP of public/embed/tovernet-logo.png (527 px, 240 KB). */
export function TovernetLogo({ href }: { href: string }) {
  return (
    <a href={href} className="flex items-center gap-2.5 shrink-0" aria-label="Tovernet: strona główna">
      <img src="/brand/tovernet-mark-80.webp" alt="" width={36} height={36} className="h-9 w-9" />
      <span className="text-xl sm:text-2xl font-bold tracking-tight bg-gradient-to-r from-tovernet-400 to-ksiegai-400 bg-clip-text text-transparent">
        TOVERNET
      </span>
    </a>
  );
}

export default function SiteNav({ locale }: { locale: string }) {
  const t = useTranslations('nav');
  const pl = locale === 'pl';

  const items: NavItem[] = [
    ...(SELF_SERVICE_SITE ? [{ href: '/cennik/', label: pl ? 'Cennik' : 'Pricing', primary: true }] : []),
    { href: `/${locale}/hodowcy`, label: t('breeders') },
    { href: kennelClubHref(locale), label: t('kennelClubs') },
    { href: funeralHref(locale), label: pl ? 'Zakłady pogrzebowe' : 'Funeral homes' },
    { href: `/${locale}/projekty`, label: t('projects') },
    { href: `/${locale}/poradnik`, label: t('poradnik') },
    { href: `/${locale}/${pl ? 'audyt-dostawcy-uslug-cyfrowych' : 'digital-provider-audit'}`, label: t('providerAudit') },
  ];
  const contact = { href: `/${locale}#contact`, label: t('contact') };

  return (
    <nav aria-label={pl ? 'Menu główne' : 'Main menu'} className="border-b border-white/10 bg-slate-950 relative z-30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3 lg:py-4">
        <div className="flex items-center justify-between gap-4">
          <TovernetLogo href={`/${locale}`} />

          {/* Desktop: every link inline. */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm">
            {items.map((i) => (
              <a key={i.href} href={i.href}
                 className={i.primary ? 'font-semibold text-white hover:text-tovernet-300 transition-colors' : 'text-gray-300 hover:text-white transition-colors'}>
                {i.label}
              </a>
            ))}
          </div>
          <div className="hidden lg:flex items-center gap-4">
            <LanguageSwitcher />
            <AccountLink
              className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-white transition-colors"
              signedInClassName="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-tovernet-400/60 text-sm text-white hover:bg-white/10 transition-colors"
            />
            <a href={contact.href} className="inline-flex px-5 py-2 bg-tovernet-gradient rounded-lg text-sm text-white font-semibold hover:opacity-90 transition-opacity">
              {contact.label}
            </a>
          </div>

          {/* Phones and tablets: pricing stays visible, everything else in the dropdown. */}
          <SiteMenu items={items} contact={contact} pl={pl} />
        </div>
      </div>
    </nav>
  );
}
