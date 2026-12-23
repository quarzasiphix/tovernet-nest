import Header from './Header';
import Footer from './Footer';
import type { Locale } from '@/lib/site/nav';

/** Page frame for the redesigned site: skip link, header, main, footer. */
export default function Shell({ locale, current, altHref, children }: {
  locale: Locale; current?: string; altHref?: string | null; children: React.ReactNode;
}) {
  return (
    <div className="tn" lang={locale}>
      <a href="#tresc" className="tn-skip">{locale === 'pl' ? 'Przejdź do treści' : 'Skip to content'}</a>
      <Header locale={locale} current={current} altHref={altHref} />
      <main id="tresc">{children}</main>
      <Footer locale={locale} />
    </div>
  );
}
