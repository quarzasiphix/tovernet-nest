import type { Metadata } from 'next';
import { localePath } from '@/lib/site/paths';
import { ArrowRight, ArrowUpRight, FileText, CheckCircle2, Globe } from 'lucide-react';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import { buildMetadata } from '@/lib/seo';

export const generatorPaths = { pl: '/darmowy-generator-faktur/', en: '/free-invoice-generator/' } as const;
type Locale = keyof typeof generatorPaths;

const copy = {
  pl: {
    brand: 'KsięgaI', project: 'ksiegai', url: 'https://www.ksiegai.pl/darmowy-generator-faktur/',
    title: 'Darmowy generator faktur online',
    description: 'Wystaw fakturę VAT lub bez VAT i pobierz PDF bez rejestracji. Bezpłatny generator KsięgaI, stworzony przez TOVERNET.',
    cta: 'Wystaw fakturę za darmo', about: 'Poznaj architekturę KsięgaI',
    features: ['Bez rejestracji i karty płatniczej', 'Autouzupełnianie danych firmy na podstawie NIP', 'Obliczenia netto, VAT i brutto oraz PDF'],
    how: 'Jak wystawić fakturę?', steps: ['Uzupełnij dane sprzedawcy i nabywcy.', 'Dodaj pozycje, stawki VAT oraz termin płatności.', 'Sprawdź dane i pobierz fakturę w PDF.'],
    why: 'Od pierwszej faktury do pełnego systemu', body: 'Stworzyliśmy generator jako prosty punkt wejścia do KsięgaI. Gdy potrzebujesz historii dokumentów, współpracy z księgową lub integracji KSeF, możesz założyć konto w pełnym systemie. KsięgaI i Dalvo korzystają ze wspólnej platformy TOVERNET.',
    note: 'Pobranie PDF nie oznacza wysłania faktury do KSeF. Jeżeli masz obowiązek korzystania z KSeF, użyj odpowiedniego procesu w aplikacji.',
    other: 'Prowadzisz firmę w USA lub Holandii? Wypróbuj Dalvo.',
    keywords: ['darmowy generator faktur', 'generator faktur online', 'faktura bez rejestracji', 'faktura VAT PDF', 'KsięgaI'],
  },
  en: {
    brand: 'Dalvo', project: 'dalvo', url: 'https://dalvo.work/en/tools/invoice-generator',
    title: 'Free online invoice generator',
    description: 'Create an invoice online and download a PDF without signing up. Dalvo’s free invoice generator for US and Dutch businesses, built by TOVERNET.',
    cta: 'Create a free invoice', about: 'Explore Dalvo’s architecture',
    features: ['Free to use without an account', 'US and Netherlands business formats', 'Invoice line items, tax calculations and PDF'],
    how: 'How to make an invoice', steps: ['Choose the business country and enter seller and customer details.', 'Add products or services, amounts and applicable tax.', 'Review the invoice and download your PDF.'],
    why: 'From your first invoice to a business platform', body: 'We built the generator as a simple entry point to Dalvo. When you need ongoing invoicing, document management or collaboration, you can move to the full platform. Dalvo and KsięgaI share the same TOVERNET business engine, with country-specific modules.',
    note: 'Invoice and tax requirements vary by jurisdiction. Check your local obligations before sending an invoice.',
    other: 'Running a business in Poland? Try the KsięgaI invoice generator.',
    keywords: ['free invoice generator', 'invoice maker without signup', 'PDF invoice generator', 'US invoice generator', 'Dutch invoice generator', 'Dalvo'],
  },
};

export function invoiceMetadata(locale: Locale): Metadata {
  const c = copy[locale];
  return buildMetadata({
    locale, path: generatorPaths[locale], otherLocalePath: generatorPaths[locale === 'pl' ? 'en' : 'pl'],
    title: c.title + ' — ' + c.brand + ' | TOVERNET', description: c.description, keywords: c.keywords,
  });
}

export default function InvoiceGeneratorShowcase({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const pl = locale === 'pl';
  const accent = pl ? 'text-purple-300' : 'text-emerald-300';
  const button = pl ? 'bg-purple-500 text-white hover:bg-purple-600' : 'bg-emerald-400 text-slate-950 hover:bg-emerald-300';
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <SiteNav locale={locale} />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <section className="py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className={`text-xs font-bold uppercase tracking-widest mb-5 ${accent}`}>{c.brand} · TOVERNET</p>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">{c.title}</h1>
            <p className="text-lg leading-relaxed text-gray-300 mb-6">{c.description}</p>
            <ul className="space-y-3 mb-8">
              {c.features.map(feature => <li key={feature} className="flex gap-3 items-start text-gray-200"><CheckCircle2 className={`h-5 w-5 shrink-0 ${accent}`} aria-hidden="true" />{feature}</li>)}
            </ul>
            <a href={c.url} className={`inline-flex items-center gap-2 rounded-xl px-6 py-4 font-semibold ${button}`}>{c.cta}<ArrowUpRight className="h-5 w-5" aria-hidden="true" /></a>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-5 sm:p-9">
            <div className="rounded-xl bg-white text-slate-900 p-5 sm:p-8 shadow-xl" aria-label={pl ? 'Przykładowa faktura' : 'Illustrative invoice'}>
              <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-5"><FileText className="h-8 w-8 text-slate-500" aria-hidden="true" /><div className="text-right"><p className="font-bold text-xl">{pl ? 'FAKTURA' : 'INVOICE'}</p><p className="text-xs text-slate-500">001 / 2026</p></div></div>
              <div className="grid grid-cols-2 gap-4 py-6 text-sm"><div><p className="text-slate-500">{pl ? 'Sprzedawca' : 'From'}</p><p className="font-semibold">Studio Atlas</p></div><div><p className="text-slate-500">{pl ? 'Nabywca' : 'Bill to'}</p><p className="font-semibold">Nova Studio</p></div></div>
              <div className="flex justify-between gap-2 border-y border-slate-200 py-4 text-sm"><span>{pl ? 'Usługa projektowa' : 'Design services'}</span><span className="font-semibold">{pl ? '500,00 zł' : '$500.00'}</span></div>
              <div className="flex justify-between gap-2 pt-6 font-bold"><span>{pl ? 'Suma przykładowa' : 'Example total'}</span><span>{pl ? '500,00 zł' : '$500.00'}</span></div>
            </div>
            <p className="text-xs text-gray-400 mt-4 text-center">{pl ? 'Ilustracja dokumentu — otwórz generator, aby wystawić własny.' : 'Illustrative document — open the generator to create your own.'}</p>
          </div>
        </section>
        <section className="border-y border-white/10 py-12">
          <h2 className="text-2xl font-bold mb-6">{c.how}</h2>
          <ol className="grid sm:grid-cols-3 gap-4">{c.steps.map((step, i) => <li key={step} className="rounded-2xl border border-white/10 bg-white/5 p-6"><span className={`font-bold text-2xl ${accent}`}>0{i + 1}</span><p className="mt-3 text-gray-300">{step}</p></li>)}</ol>
          <p className="mt-6 text-sm text-gray-400">{c.note}</p>
        </section>
        <section className="py-14 max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">{c.why}</h2>
          <p className="text-gray-300 leading-relaxed mb-6">{c.body}</p>
          <a href={localePath(locale, `/projekty/${c.project}/`)} className={`inline-flex items-center gap-2 font-semibold ${accent} hover:text-white`}>{c.about}<ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
          <div className="mt-8"><a href={pl ? 'https://dalvo.work/pl/narzedzia/generator-faktur-holandia-usa' : 'https://www.ksiegai.pl/darmowy-generator-faktur/'} className="inline-flex gap-2 items-center text-gray-300 hover:text-white"><Globe className="h-5 w-5 shrink-0" aria-hidden="true" />{c.other}<ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" /></a></div>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}
