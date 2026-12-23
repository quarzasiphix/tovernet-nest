import Footer from '@/components/site/Footer';
import type { Locale } from '@/lib/site/nav';

/** Legacy entry point: renders the redesigned footer (components/site/Footer.tsx). */
export default function SiteFooter({ locale }: { locale: string; hidePetTransport?: boolean }) {
  return <div className="tn"><Footer locale={(locale === 'en' ? 'en' : 'pl') as Locale} /></div>;
}
