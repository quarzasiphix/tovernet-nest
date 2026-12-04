import type { Metadata } from 'next';
import { unstable_setRequestLocale } from 'next-intl/server';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import { buildMetadata } from '@/lib/seo';

const copy = {
  pl: {
    badge: 'Realizacja dla klienta · Strona internetowa',
    title: 'Servis Kamienica',
    subtitle: 'Strona internetowa dla firmy zajmującej się pracami wysokościowymi i obsługą techniczną nieruchomości w Łodzi.',
    aboutTitle: 'Cel projektu',
    about: 'Stworzyliśmy przejrzystą stronę, która porządkuje szeroką ofertę usług budowlanych i ułatwia kontakt zarówno klientom indywidualnym, jak i zarządcom budynków.',
    scopeTitle: 'Co zrealizowaliśmy',
    features: ['Indywidualny projekt graficzny i responsywny układ', 'Katalog usług i osobne podstrony ofertowe', 'Dedykowana oferta dla administracji nieruchomości', 'Bezpośredni kontakt i formularz przygotowujący zapytanie o wycenę', 'Metadane SEO, mapa strony i dane strukturalne', 'Wdrożenie na Cloudflare pod własną domeną'],
    approachTitle: 'Technologia dopasowana do firmy',
    approach: 'Lekka architektura strony ogranicza złożoność i umożliwia szybkie aktualizacje. Wspólny silnik stron Tover Property pozwala dostosować ofertę, wygląd i dane kontaktowe do konkretnej marki bez mieszania danych klientów.',
    back: 'Wszystkie projekty', visit: 'Odwiedź stronę', ctaTitle: 'Potrzebujesz strony dla swojej firmy?', cta: 'Porozmawiajmy o projekcie',
  },
  en: {
    badge: 'Client project · Website',
    title: 'Servis Kamienica',
    subtitle: 'A website for a rope-access and technical property maintenance company in Łódź, Poland.',
    aboutTitle: 'Project goal',
    about: 'We designed a clear website that organizes a broad construction service offering and makes it easier for private customers and property managers to get in touch.',
    scopeTitle: 'What we delivered',
    features: ['Custom visual design and responsive layout', 'Service catalogue and dedicated service pages', 'Dedicated offering for property managers', 'Direct contact and an email-based quotation enquiry form', 'SEO metadata, sitemap and structured data', 'Cloudflare deployment on a custom domain'],
    approachTitle: 'Technology tailored to the business',
    approach: 'A lightweight website architecture reduces complexity and supports quick updates. The shared Tover Property website engine allows each brand to have its own offering, visual identity and contact information without mixing customer data.',
    back: 'All projects', visit: 'Visit the website', ctaTitle: 'Need a website for your business?', cta: 'Discuss your project',
  },
};

export async function generateMetadata({ params: { locale } }: { params: { locale: 'pl' | 'en' } }): Promise<Metadata> {
  const c = copy[locale === 'pl' ? 'pl' : 'en'];
  return buildMetadata({ locale, path: '/projekty/servis-kamienica', title: locale === 'pl' ? 'Servis Kamienica — Strona firmy budowlanej | TOVERNET' : 'Servis Kamienica — Property Services Website | TOVERNET', description: c.subtitle, type: 'article' });
}

export default function ServisKamienicaProject({ params: { locale } }: { params: { locale: 'pl' | 'en' } }) {
  unstable_setRequestLocale(locale);
  const c = copy[locale === 'pl' ? 'pl' : 'en'];
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <SiteNav locale={locale} />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        <a href={`/${locale}/projekty/`} className="inline-flex items-center gap-2 text-sm text-gray-400 hover:text-white mt-8"><ArrowLeft className="w-4 h-4" />{c.back}</a>
        <section className="py-16 md:py-24">
          <p className="text-sm font-semibold text-amber-400 uppercase tracking-widest mb-5">{c.badge}</p>
          <h1 className="text-5xl md:text-7xl font-bold mb-6">{c.title}</h1>
          <p className="text-xl text-gray-300 max-w-3xl mb-8">{c.subtitle}</p>
          <a href="https://serviskamienica.com" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-amber-400 text-slate-950 font-semibold rounded-lg px-6 py-3">{c.visit}<ArrowUpRight className="w-5 h-5" /></a>
        </section>
        <section className="rounded-2xl overflow-hidden border border-white/10 bg-[#152b35] mb-16 p-8 md:p-12">
          <p className="text-amber-400 font-bold tracking-widest text-xs mb-8">SERVIS KAMIENICA · ŁÓDŹ</p>
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div><p className="text-3xl md:text-5xl font-bold leading-tight">Dbamy o budynki. Na każdej wysokości.</p><p className="text-gray-300 mt-4">Prace alpinistyczne, rynny, elewacje i obsługa nieruchomości.</p></div>
            <div aria-hidden="true" className="grid grid-cols-3 gap-3 border border-white/20 p-5 rounded-lg">{Array.from({length: 9}, (_, i) => <div key={i} className="h-16 border border-amber-400/50 rounded-t-full" />)}</div>
          </div>
          <p className="text-gray-400 text-xs mt-8">{locale === 'pl' ? 'Prezentacja kierunku wizualnego projektu' : 'Illustration of the project’s visual direction'}</p>
        </section>
        <section className="max-w-3xl mb-16"><h2 className="text-3xl font-bold mb-4">{c.aboutTitle}</h2><p className="text-gray-300 text-lg leading-relaxed">{c.about}</p></section>
        <section className="mb-16"><h2 className="text-3xl font-bold mb-6">{c.scopeTitle}</h2><ul className="grid sm:grid-cols-2 gap-4">{c.features.map(feature => <li key={feature} className="flex items-start gap-3 p-5 bg-white/5 rounded-xl border border-white/10"><CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0" /><span>{feature}</span></li>)}</ul></section>
        <section className="max-w-3xl mb-16"><h2 className="text-3xl font-bold mb-4">{c.approachTitle}</h2><p className="text-gray-300 text-lg leading-relaxed">{c.approach}</p></section>
        <section className="text-center rounded-2xl bg-white/5 border border-white/10 p-8 md:p-14 mb-20"><h2 className="text-3xl font-bold mb-6">{c.ctaTitle}</h2><a href={`/${locale}/#contact`} className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-tovernet-gradient font-semibold">{c.cta}<ArrowUpRight className="w-5 h-5" /></a></section>
      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}
