import type { Metadata } from 'next';
import { unstable_setRequestLocale } from 'next-intl/server';
import { ArrowLeft, ArrowRight, ArrowUpRight, ArrowDown, Globe, Database, ShieldCheck, GitBranch, Building2 } from 'lucide-react';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import { buildMetadata } from '@/lib/seo';

type Props = { params: { locale: 'pl' | 'en' } };

const copy = {
  pl: {
    back: 'Nasze projekty', badge: 'Międzynarodowa marka TOVERNET',
    title: 'Dwie marki. Jeden silnik biznesowy.',
    intro: 'Dalvo to międzynarodowa marka KsięgaI, zbudowana na tej samej platformie do zarządzania firmą. Zamiast tworzyć osobny system dla każdego kraju, rozwijamy jeden wspólny produkt z lokalnymi modułami.',
    visit: 'Odwiedź Dalvo', sister: 'Poznaj KsięgaI',
    diagram: 'Architektura platformy', polish: 'Marka na rynek polski', international: 'Marka międzynarodowa',
    engine: 'Wspólny silnik aplikacji', engineDetail: 'Faktury · dokumenty · firmy · uprawnienia · API',
    storage: 'Wspólne konta i baza danych', storageDetail: 'Te same firmy i dane, z zachowaniem uprawnień użytkownika',
    modules: 'Moduły jurysdykcji', moduleDetail: 'Polska · USA · Holandia · kolejne rynki w rozwoju',
    cards: [
      { title: 'Jedno konto, obie marki', text: 'Konto utworzone w Dalvo działa również w KsięgaI i odwrotnie. Nie trzeba ponownie rejestrować firmy ani kopiować faktur i dokumentów. Zaloguj się w wybranej marce, korzystając z tego samego konta.' },
      { title: 'Jedna infrastruktura danych', text: 'Obie marki korzystają z tego samego zaplecza, wspólnej bazy danych i mechanizmu członkostwa w firmach. Dane nie są przesyłane między dwoma oddzielnymi systemami; dostęp wynika z uprawnień do danej firmy.' },
      { title: 'Jurysdykcja niezależna od marki', text: 'Zarówno w Dalvo, jak i KsięgaI można zarządzać firmami w obsługiwanych jurysdykcjach. To aktywna firma, a nie domena czy język interfejsu, określa właściwe reguły, dokumenty i dostępne funkcje.' },
      { title: 'Wspólny kod, lokalne moduły', text: 'W jednym monorepo utrzymujemy wspólne moduły biznesowe i wydzielone reguły jurysdykcji w TypeScript. Interfejs, API oraz integracje mogą korzystać z tej samej logiki, podczas gdy marka dostosowuje wygląd, język i domyślne ustawienia.' },
    ],
    exampleTitle: 'Przykład: polska spółka i firma w USA',
    example: 'Przedsiębiorca może mieć dostęp do obu firm na jednym koncie i przełączać aktywną firmę w dowolnej marce. Polska spółka korzysta z właściwych dla niej funkcji, takich jak integracja KSeF, a firma w USA z dostępnych modułów amerykańskich. Zmiana marki nie zmienia jurysdykcji ani obowiązków firmy.',
    note: 'Zakres lokalnych funkcji i integracji różni się w zależności od jurysdykcji. Nowe rynki i moduły wdrażamy etapami.',
    ksefTitle: 'KSeF także dla przedsiębiorców z zagranicy',
    ksef: 'Prowadzisz firmę w Polsce, ale wolisz międzynarodową markę? Dalvo pozwala korzystać z polskiego kontekstu firmowego na tej samej platformie. Niezależny przewodnik ksef.support pomaga zrozumieć KSeF.',
    guide: 'Przewodnik po KSeF',
  },
  en: {
    back: 'Our projects', badge: 'TOVERNET international brand',
    title: 'Two brands. One business engine.',
    intro: 'Dalvo is the international brand of KsięgaI, built on the same business management platform. Rather than creating a separate system for every country, we develop one shared product with local modules.',
    visit: 'Visit Dalvo', sister: 'Explore KsięgaI',
    diagram: 'Platform architecture', polish: 'Polish-market brand', international: 'International brand',
    engine: 'Shared application engine', engineDetail: 'Invoices · documents · businesses · permissions · API',
    storage: 'Shared accounts and database', storageDetail: 'The same businesses and data, subject to user permissions',
    modules: 'Jurisdiction modules', moduleDetail: 'Poland · US · Netherlands · further markets in development',
    cards: [
      { title: 'One account, both brands', text: 'An account created in Dalvo works in KsięgaI and vice versa. There is no need to register your business again or copy invoices and documents. Sign in to either brand with the same account.' },
      { title: 'One data infrastructure', text: 'Both brands use the same backend, database and business membership system. Data is not copied between two separate products; access follows the permissions granted for each business.' },
      { title: 'Jurisdiction is independent of brand', text: 'Manage businesses in supported jurisdictions from either Dalvo or KsięgaI. The active business, not the domain or interface language, determines the applicable rules, documents and available features.' },
      { title: 'Shared code, local modules', text: 'Our monorepo houses shared business modules and dedicated jurisdiction rules in TypeScript. The interface, API and integrations can use common logic, while branding controls presentation, language and defaults.' },
    ],
    exampleTitle: 'Example: a Polish company and a US business',
    example: 'An entrepreneur can access both businesses through one account and switch the active business in either brand. The Polish company uses its applicable features, such as KSeF integration, while the US business uses available US modules. Changing the brand does not change a company’s jurisdiction or obligations.',
    note: 'Local features and integrations vary by jurisdiction. We roll out new markets and modules in stages.',
    ksefTitle: 'KSeF for international business owners in Poland',
    ksef: 'Running a business in Poland but prefer an international brand? Dalvo lets you use the Polish business context on the same platform. The independent guide ksef.support helps explain Poland’s national e-invoicing system.',
    guide: 'KSeF guide',
  },
};

export async function generateMetadata({ params: { locale } }: Props): Promise<Metadata> {
  return buildMetadata({
    locale,
    path: '/projekty/dalvo',
    otherLocalePath: '/produkty/dalvo/',
    title: locale === 'pl' ? 'Dalvo — Międzynarodowa marka KsięgaI | TOVERNET' : 'Dalvo — International KsięgaI Platform | TOVERNET',
    description: copy[locale].intro,
    keywords: locale === 'pl' ? ['Dalvo', 'KsięgaI', 'międzynarodowy system biznesowy', 'KSeF dla obcokrajowców'] : ['Dalvo', 'KsięgaI', 'international business software', 'KSeF for foreigners'],
    type: 'article',
  });
}

// Polish version moved to /pl/produkty/… (301 in public/_redirects); only English is exported here.
export const generateStaticParams = () => [{ locale: 'en' }];
export const dynamicParams = false;

export default function DalvoCaseStudy({ params: { locale } }: Props) {
  unstable_setRequestLocale(locale);
  const c = copy[locale];
  const icons = [ShieldCheck, Database, Globe, GitBranch];
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <SiteNav locale={locale} />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8">
        <a href={`/${locale}/projekty`} className="inline-flex items-center gap-2 pt-8 text-sm text-gray-400 hover:text-white"><ArrowLeft className="h-4 w-4" />{c.back}</a>
        <section className="py-16 md:py-24 text-center max-w-4xl mx-auto">
          <p className="text-xs uppercase tracking-widest text-emerald-300 font-semibold mb-5">{c.badge}</p>
          <p className="text-6xl md:text-8xl font-bold tracking-tight text-emerald-400 mb-6">dalvo<span className="text-emerald-200">.</span></p>
          <h1 className="text-3xl md:text-5xl font-bold mb-6">{c.title}</h1>
          <p className="text-lg text-gray-300 leading-relaxed max-w-3xl mx-auto">{c.intro}</p>
          <p className="mt-6"><a href="/en/free-invoice-generator/" className="inline-flex items-center gap-2 text-emerald-300 font-semibold hover:text-white">{locale === 'pl' ? 'Darmowy generator faktur dla USA i Holandii' : 'Free invoice generator for US and Dutch businesses'} <ArrowRight className="h-4 w-4" /></a></p>
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <a href={`https://dalvo.work/${locale}`} className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-6 py-3 font-semibold text-slate-950 hover:bg-emerald-300">{c.visit}<ArrowUpRight className="h-4 w-4" /></a>
            <a href={`/${locale}/projekty/ksiegai`} className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-3 font-semibold hover:bg-white/10">{c.sister}<ArrowRight className="h-4 w-4" /></a>
          </div>
        </section>
        <section className="max-w-4xl mx-auto rounded-3xl border border-emerald-400/20 bg-gradient-to-b from-emerald-950/40 to-slate-900 p-5 sm:p-10 text-center">
          <h2 className="text-2xl font-bold mb-8">{c.diagram}</h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-5">
            <a href={`/${locale}/projekty/ksiegai`} className="rounded-2xl border border-purple-400/30 bg-purple-950/40 p-4 hover:bg-purple-950/70"><p className="text-xl sm:text-2xl font-bold text-purple-300">KsięgaI</p><p className="text-sm text-gray-300 mt-2">{c.polish}</p></a>
            <a href={`https://dalvo.work/${locale}`} className="rounded-2xl border border-emerald-400/30 bg-emerald-950/40 p-4 hover:bg-emerald-950/70"><p className="text-xl sm:text-2xl font-bold text-emerald-300">dalvo.</p><p className="text-sm text-gray-300 mt-2">{c.international}</p></a>
          </div>
          <div className="grid grid-cols-2 py-3 text-gray-400"><ArrowDown aria-hidden="true" className="mx-auto h-5 w-5" /><ArrowDown aria-hidden="true" className="mx-auto h-5 w-5" /></div>
          <div className="rounded-2xl border border-white/15 bg-slate-950/60 p-5"><p className="font-bold">{c.engine}</p><p className="text-sm text-gray-400 mt-2">{c.engineDetail}</p></div>
          <ArrowDown aria-hidden="true" className="mx-auto my-3 h-5 w-5 text-gray-400" />
          <div className="grid sm:grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/15 bg-slate-950/60 p-5"><Database className="mx-auto h-6 w-6 text-emerald-300 mb-2" /><p className="font-bold">{c.storage}</p><p className="text-sm text-gray-400 mt-2">{c.storageDetail}</p></div>
            <div className="rounded-2xl border border-white/15 bg-slate-950/60 p-5"><Globe className="mx-auto h-6 w-6 text-emerald-300 mb-2" /><p className="font-bold">{c.modules}</p><p className="text-sm text-gray-400 mt-2">{c.moduleDetail}</p></div>
          </div>
        </section>
        <section className="max-w-5xl mx-auto grid sm:grid-cols-2 gap-5 py-16">
          {c.cards.map((card, i) => {
            const Icon = icons[i] ?? Globe;
            return <article key={card.title} className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8"><Icon className="h-7 w-7 text-emerald-300 mb-4" /><h2 className="text-xl font-bold mb-3">{card.title}</h2><p className="text-gray-300 leading-relaxed">{card.text}</p></article>;
          })}
        </section>
        <section className="max-w-4xl mx-auto rounded-2xl bg-white/5 border border-white/10 p-6 sm:p-8 mb-8">
          <Building2 className="h-7 w-7 text-emerald-300 mb-3" /><h2 className="text-2xl font-bold mb-4">{c.exampleTitle}</h2>
          <p className="text-gray-300 leading-relaxed">{c.example}</p><p className="mt-5 text-sm text-gray-400">{c.note}</p>
        </section>
        <section className="max-w-4xl mx-auto rounded-2xl border border-emerald-400/20 bg-emerald-950/30 p-6 sm:p-8 mb-20">
          <h2 className="text-2xl font-bold mb-4">{c.ksefTitle}</h2><p className="text-gray-300 leading-relaxed mb-5">{c.ksef}</p>
          <a href="https://ksef.support" className="inline-flex items-center gap-2 text-emerald-300 font-semibold hover:text-white">{c.guide}<ArrowUpRight className="h-4 w-4" /></a>
        </section>
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}
