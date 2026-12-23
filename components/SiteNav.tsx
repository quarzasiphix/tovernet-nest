import Header from '@/components/site/Header';
import type { Locale } from '@/lib/site/nav';

/**
 * Legacy entry point kept so the ~40 pages that import it get the redesigned header
 * (components/site/Header.tsx) without touching each page. New pages use components/site/Shell.
 */
export function TovernetLogo({ href }: { href: string }) {
  return (
    <a href={href} className="flex items-center gap-2.5 shrink-0" aria-label="Tovernet: strona główna">
      <img src="/brand/tovernet-mark-flat.svg" alt="" width={28} height={28} className="h-7 w-7" />
      <span className="text-xl font-semibold tracking-tight">Tovernet</span>
    </a>
  );
}

export default function SiteNav({ locale }: { locale: string }) {
  const l = (locale === 'en' ? 'en' : 'pl') as Locale;
  return <div className="tn" lang={l} style={{ background: 'transparent', position: 'sticky', top: 0, zIndex: 40 }}><Header locale={l} /></div>;
}

