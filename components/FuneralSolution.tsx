import { ArrowRight, CalendarDays, ClipboardList, FileText, Printer, Receipt, ShieldCheck, Flower2 } from 'lucide-react';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import { FUNERAL_PATH } from '@/lib/funeral-solution';
import { SITE_URL, type Locale } from '@/lib/seo';

const icons = [ClipboardList, CalendarDays, ShieldCheck, Flower2, Printer, Receipt, FileText];
const copy = {
  pl: {
    eyebrow: 'Tovernet · Rozwiązania branżowe',
    title: 'Cały zakład pogrzebowy. Jedno środowisko pracy.',
    lead: 'KSeF, faktury, zlecenia pogrzebowe, klepsydry, zadania zespołu i finanse w jednym systemie KsięgaI. Rozwiązanie rozwijamy we współpracy z Nekrolog Łódź, z myślą o codziennej pracy całej firmy.',
    primary: 'Porozmawiaj o wdrożeniu', secondary: 'Poznaj moduł KsięgaI',
    whyTitle: 'Dlaczego go zbudowaliśmy?',
    why: 'Obsługa pogrzebu wymaga koordynacji wielu czynności: zebrania danych od rodziny, ustalenia ceremonii, przygotowania dokumentów i klepsydry, zamówienia kwiatów oraz rozliczenia usług. Gdy informacje trafiają do kilku odrębnych narzędzi, łatwo o ponowne przepisywanie danych i przeoczenie kolejnego kroku.',
    why2: 'Zamiast tworzyć kolejny oderwany program, zbudowaliśmy moduł branżowy na istniejącej platformie KsięgaI. Dane sprawy mogą wspierać kolejne etapy pracy, od przygotowania klepsydry po wystawienie faktury.',
    featuresTitle: 'Co obejmuje moduł?',
    features: [
      ['Kartoteka spraw', 'Dane osoby zmarłej, osoby zlecającej, płatnika i nabywcy faktury oraz historia spraw.'],
      ['Planowanie ceremonii', 'Terminy, miejsce, rodzaj pochówku i szczegóły organizacji.'],
      ['Formalności i zadania', 'Lista czynności, postęp sprawy oraz dostęp do danych zgodny z uprawnieniami.'],
      ['Kwiaty i zamówienia', 'Pozycje kwiatowe, ilości, ceny i powiązanie ze zleceniem.'],
      ['Generator klepsydr', 'Szablony A4/A3, dane pobierane ze sprawy, podgląd, korekta, historia wersji oraz eksport PDF i PNG.'],
      ['Rozliczenie pogrzebu', 'Powiązane faktury, wpłaty, oczekiwane świadczenie i prognoza dopłaty lub zwrotu.'],
      ['Faktury i KSeF', 'Wystawianie faktur na podstawie sprawy i obsługa KSeF po skonfigurowaniu dostępu.'],
    ],
    flowTitle: 'Jedna sprawa, cztery etapy', steps: [['Przyjęcie zlecenia','Wprowadź dane i uzgodnij zakres usług.'],['Organizacja ceremonii','Uzupełnij terminy, miejsce, formalności i zamówienia.'],['Klepsydra do druku','Wybierz szablon i sprawdź treść przed wydrukiem.'],['Faktura i rozliczenie','Powiąż dokumenty i wpłaty ze sprawą.']],
    demo: 'Schemat funkcjonalny · fikcyjna sprawa', caseLabel: 'Zlecenie pogrzebowe', status: 'W organizacji', cards: ['Dane i organizacja','Ceremonia i terminy','Formalności','Finanse'], notice: 'Klepsydra', noticeDetail: 'Szablon · podgląd · wersje', settlement: 'Rozliczenie sprawy', settlementDetail: 'Faktury · wpłaty · prognoza dopłaty lub zwrotu',
    partnerTitle: 'Zbudowane dla rzeczywistego zakładu pogrzebowego', partner: 'Nekrolog Łódź to zakład pogrzebowy, z którym Tovernet współpracuje jako partner technologiczny. Moduł powstał w odpowiedzi na potrzeby jego codziennej pracy. Doświadczenia z organizacji pogrzebów pomagają nam rozwijać rozwiązanie dla kolejnych zakładów.',
    roles: 'Tovernet rozwija i utrzymuje oprogramowanie. KsięgaI jest produktem finansowo-operacyjnym Tovernet. Nekrolog Łódź pozostaje niezależnym zakładem pogrzebowym.',
    caseLink: 'Case study Nekrolog Łódź', partnerLink: 'Partnerstwo technologiczne', intl: 'Oferta międzynarodowa w Dalvo',
    finalTitle: 'Wdrożenie dopasowane do Twojego zakładu', final: 'Omówimy przebieg pracy, szablony dokumentów, dostęp dla pracowników i zakres aktywacji modułu. Nie musisz zamawiać od podstaw osobnego systemu. Funkcje, warunki wdrożenia i dostępność potwierdzamy indywidualnie.',
    disclaimer: 'Prognoza świadczenia nie potwierdza jego wypłaty. Dane spraw i klepsydry nie są automatycznie publikowane.',
  },
  en: {
    eyebrow: 'Tovernet · Industry solutions',
    title: 'One business workspace for your entire funeral home.',
    lead: 'Connect funeral arrangements, staff tasks, customer records, documents and invoicing in one environment. Developed first for Polish funeral homes in KsięgaI with Nekrolog Łódź, the workflow is the basis for Dalvo’s international offering.',
    primary: 'Discuss implementation', secondary: 'Explore the international solution',
    whyTitle: 'Why we built it',
    why: 'Funeral arrangements involve gathering family information, planning ceremonies, preparing notices and documents, ordering flowers and reconciling services. When this information is spread across disconnected tools, staff must repeatedly enter data and keep track of the next step manually.',
    why2: 'Instead of creating another isolated tool, we built an industry workflow on our existing KsięgaI platform. Case information can support later tasks, from preparing a notice to issuing an invoice.',
    featuresTitle: 'What the workflow covers',
    features: [
      ['Case records','Records for the deceased, arranging family, payer, invoice recipient and case history.'],
      ['Ceremony planning','Dates, venues, burial or cremation arrangements and ceremony details.'],
      ['Tasks and formalities','Task tracking, case progress and role-appropriate access to sensitive information.'],
      ['Flowers and orders','Flower items, quantities, prices and links to the case.'],
      ['Printable funeral notices','Templates, prefilled case details, preview, editing, version history and PDF/PNG export in the Polish implementation.'],
      ['Case reconciliation','Related invoices, payments and outstanding balances. The Polish implementation also supports benefit estimates.'],
      ['Invoicing','Prepare invoices from case information and use the financial features available for the selected business.'],
    ],
    flowTitle: 'One case, four stages', steps: [['Open the case','Record details and the agreed services.'],['Plan the ceremony','Confirm times, locations, tasks and orders.'],['Prepare the notice','Choose a template and check the layout before printing.'],['Invoice and reconcile','Link documents and payments to the case.']],
    demo: 'Illustrative workflow · fictional case', caseLabel: 'Funeral arrangement', status: 'In progress', cards: ['Case information','Ceremony schedule','Tasks','Finance'], notice: 'Funeral notice', noticeDetail: 'Template · preview · versions', settlement: 'Case reconciliation', settlementDetail: 'Invoices · payments · outstanding balance',
    partnerTitle: 'Developed for a real funeral home', partner: 'Nekrolog Łódź is a Polish funeral home that works with Tovernet as its technology partner. We developed the workflow around its operational needs. That practical experience helps us shape the solution for other funeral homes.',
    roles: 'Tovernet develops and maintains the software. KsięgaI is its Polish financial and operational product. Nekrolog Łódź remains an independent funeral service provider.',
    caseLink: 'Nekrolog Łódź case study', partnerLink: 'Technology partnership (Polish)', intl: 'International offering in Dalvo',
    finalTitle: 'An implementation tailored to your funeral home', final: 'We can discuss your workflows, document templates, staff access and module activation. International language templates, local formalities, financial features and implementation scope must be confirmed before rollout.',
    disclaimer: 'The workflow was developed in Poland; local legal compliance and international availability are not guaranteed. Case information and notices are not published automatically.',
  },
} as const;


const ecosystem = {
  pl: {
    eyebrow: 'Kierunek rozwoju · funkcje w przygotowaniu',
    heading: 'System pogrzebowy, nekrologi online i własna strona internetowa',
    intro: 'Rozwijamy połączoną infrastrukturę zamiast osobnych programów i ręcznego przepisywania danych. Tovernet może zaprojektować witrynę pod marką zakładu; integracje z kartoteką i publikacją nekrologów są planowane.',
    items: [
      ['Katalog cmentarzy i miejsc ceremonii', 'Planowane podpowiedzi po trzech znakach, wyszukiwanie po nazwie i adresie oraz oddzielne miejsca ceremonii i pochówku. Pierwsze dane dotyczą Łodzi.'],
      ['Klepsydry z brandingiem zakładu', 'Istniejący generator obsługuje edytowalne szablony i eksport. Rozwijamy czytelność druku, dopasowanie tekstu oraz stopkę z adresem witryny.'],
      ['Nekrologi na stronie zakładu', 'Docelowo zatwierdzony nekrolog będzie można przekazać ze zlecenia na własną stronę zakładu, bez ujawniania prywatnej kartoteki.'],
      ['Strona internetowa i lokalne SEO', 'Projekt witryny, strony usług i lokalizacji oraz techniczna optymalizacja wyszukiwania. Zakres usługi ustalamy indywidualnie; nie gwarantujemy pozycji w wynikach.'],
    ],
    flow: ['Kartoteka pogrzebu', 'Dokumenty i klepsydra', 'Zatwierdzenie publikacji', 'Witryna zakładu'],
    note: 'Schemat docelowej integracji. Nie wszystkie etapy są dostępne produkcyjnie.',
    example: 'Zobacz rozwiązanie na stronie Nekrolog Łódź',
    directory: 'Publiczny katalog cmentarzy w Łodzi',
  },
  en: {
    eyebrow: 'Product roadmap · capabilities in development',
    heading: 'Funeral management software, online obituaries and a branded website',
    intro: 'We are building connected infrastructure instead of isolated tools and repeated data entry. Tovernet can design a website under your funeral home’s own brand; integration with case records and obituary publishing is planned.',
    items: [
      ['Cemetery and ceremony location directory', 'Planned suggestions after three characters, name and address search, and separate ceremony and burial locations. The initial data covers Łódź, Poland.'],
      ['Branded printable funeral notices', 'The existing Polish notice generator supports editable templates and export. We are improving print readability, text fitting and the website footer. Local formats need validation.'],
      ['Obituaries on your own website', 'The planned workflow will allow approved obituary information to be sent from a case to the funeral home website without exposing private records.'],
      ['Website design and local SEO', 'Branded websites, service and location pages, and technical search optimization. Scope is agreed individually; search ranking is not guaranteed.'],
    ],
    flow: ['Funeral case', 'Documents and notice', 'Publication approval', 'Branded website'],
    note: 'Illustrative target workflow. Not all stages are available in production.',
    example: 'Explore the Nekrolog Łódź solution (Polish)',
    directory: 'Public cemetery directory in Łódź (Polish)',
  },
} as const;

export default function FuneralSolution({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const roadmap = ecosystem[locale];
  const product = locale === 'pl' ? 'https://www.ksiegai.pl/dla-zakladu-pogrzebowego/' : 'https://dalvo.work/en/industries/funeral-homes';
  const cta = 'inline-flex items-center justify-center gap-2 rounded-xl bg-tovernet-gradient px-6 py-3.5 font-semibold text-white hover:opacity-90';
  const section = 'mx-auto max-w-6xl px-4 sm:px-6 lg:px-8';
  const jsonLd = { '@context': 'https://schema.org', '@type': 'WebPage', name: t.title, description: t.lead, url: `${SITE_URL}/${locale}${FUNERAL_PATH[locale]}`, inLanguage: locale, publisher: { '@type': 'Organization', name: 'Tovernet' }, about: { '@type': 'SoftwareApplication', name: 'KsięgaI', applicationCategory: 'BusinessApplication' } };
  return <div className="min-h-screen bg-slate-950 text-gray-300">
    <SiteNav locale={locale} />
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="bg-gradient-to-br from-slate-950 via-blue-950/60 to-slate-950 py-16 md:py-24">
        <div className={section}><div className="grid items-center gap-12 lg:grid-cols-2">
          <div><p className="text-sm font-bold uppercase tracking-widest text-blue-300">{t.eyebrow}</p><h1 className="mt-5 text-4xl font-bold leading-tight text-white md:text-5xl">{t.title}</h1><p className="mt-6 text-lg leading-relaxed">{t.lead}</p><div className="mt-8 flex flex-wrap gap-3"><a className={cta} href={`/${locale}#contact`}>{t.primary}<ArrowRight className="h-4 w-4" /></a><a href={product} className="rounded-xl border border-white/15 px-6 py-3.5 font-semibold text-white hover:bg-white/5">{t.secondary}</a></div></div>
          <div data-agent-exclude className="rounded-2xl border border-white/10 bg-slate-900 p-6 shadow-2xl">
            <p className="text-xs text-gray-400">{t.demo}</p><div className="mt-4 flex flex-wrap items-center justify-between gap-2"><h2 className="font-semibold text-white">{t.caseLabel}</h2><span className="rounded-full bg-blue-500/15 px-3 py-1 text-xs text-blue-300">{t.status}</span></div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">{t.cards.map(item=><div key={item} className="rounded-xl border border-white/10 bg-slate-950/60 p-4 text-sm text-white">{item}</div>)}</div>
            <div className="mt-4 flex flex-wrap justify-between gap-3 rounded-xl border border-white/10 p-4"><div><p className="text-sm font-semibold text-white">{t.notice}</p><p className="mt-1 text-xs text-gray-400">{t.noticeDetail}</p></div><div className="text-xs text-blue-200">A4 / A3 · PDF</div></div>
            <div className="mt-4 rounded-xl border border-blue-500/20 bg-blue-950/50 p-4"><p className="font-semibold text-blue-200">{t.settlement}</p><p className="mt-2 text-sm">{t.settlementDetail}</p></div>
          </div>
        </div></div>
      </section>
      <section className="border-t border-white/10 py-16"><div className={section}>
        <h2 className="text-3xl font-bold text-white">{locale === 'pl' ? 'Nie tylko obsługa pogrzebów — zarządzanie całą firmą' : 'Beyond funeral cases: manage the whole business'}</h2>
        <p className="mt-4 max-w-3xl leading-relaxed">{locale === 'pl' ? 'KsięgaI łączy pracę biura, zespołu i osób odpowiedzialnych za finanse we wspólnej przestrzeni firmowej. Tovernet pomaga dobrać moduły i zakres wdrożenia do sposobu pracy zakładu.' : 'The shared platform brings operations, staff and finance into one business environment. Tovernet helps tailor the implementation to the funeral home. Dalvo extends the platform internationally, with local availability confirmed before rollout.'}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{(locale === 'pl' ? [
          ['KSeF i faktury','Wystawianie, wysyłanie i odbieranie faktur w KSeF po skonfigurowaniu dostępu; podstawowy zakres faktur i KSeF jest bezpłatny.'],
          ['Organizacja pogrzebów','Zlecenia, terminy, klepsydry, dokumenty, kwiaty i rozliczenia spraw.'],
          ['Zadania i współpraca','Zadania zespołu i obowiązki całej firmy w jednej przestrzeni; zakres przypisywania pracy i uprawnień potwierdzamy przy wdrożeniu.'],
          ['Finanse i kontrahenci','Wspólna kartoteka kontrahentów, faktury i wpłaty, nie tylko rozliczenia poszczególnych pogrzebów.'],
        ] : [
          ['Invoicing and finance','Business invoices, payment records and reconciliation, with local financial features subject to implementation. Poland-specific KSeF is part of KsięgaI.'],
          ['Funeral operations','Case records, ceremony planning, printable notices, documents and flower orders.'],
          ['Team tasks and collaboration','A shared environment for company obligations and team tasks, with assignment and access options confirmed during implementation.'],
          ['Customer records','Connect customer and supplier records with service administration and business finances.'],
        ]).map(([title,detail])=><article key={title} className="rounded-2xl border border-white/10 bg-white/5 p-5"><h3 className="font-semibold text-white">{title}</h3><p className="mt-3 text-sm leading-relaxed">{detail}</p></article>)}</div>
        <div className="mt-6 flex flex-wrap gap-5"><a href={product} className="font-semibold text-blue-300 hover:underline">{t.secondary}</a>{locale === 'pl' && <a href="https://www.ksiegai.pl/ksef/" className="font-semibold text-blue-300 hover:underline">Obsługa KSeF w KsięgaI</a>}</div>
      </div></section>
      <section className="border-y border-white/10 py-16"><div className={section}><div className="max-w-3xl"><h2 className="text-3xl font-bold text-white">{t.whyTitle}</h2><p className="mt-5 text-lg leading-relaxed">{t.why}</p><p className="mt-4 leading-relaxed">{t.why2}</p></div></div></section>
      <section className="py-16"><div className={section}><h2 className="text-3xl font-bold text-white">{t.featuresTitle}</h2><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{t.features.map(([title, detail], i)=>{const Icon=icons[i] ?? FileText;return <article key={title} className="rounded-2xl border border-white/10 bg-white/5 p-6"><Icon className="h-7 w-7 text-blue-300" aria-hidden /><h3 className="mt-4 text-lg font-semibold text-white">{title}</h3><p className="mt-2 text-sm leading-relaxed">{detail}</p></article>})}</div><p className="mt-5 text-sm text-gray-400">{t.disclaimer}</p></div></section>
      <section className="border-y border-white/10 bg-white/[0.02] py-16"><div className={section}><h2 className="text-3xl font-bold text-white">{t.flowTitle}</h2><ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{t.steps.map(([title,detail],i)=><li key={title} className="rounded-xl border border-white/10 p-5"><p className="text-sm font-semibold text-blue-300">0{i+1}</p><h3 className="mt-3 font-semibold text-white">{title}</h3><p className="mt-2 text-sm">{detail}</p></li>)}</ol></div></section>
      <section className="border-y border-white/10 py-16"><div className={section}>
        <p className="text-sm font-semibold text-blue-300">{roadmap.eyebrow}</p>
        <h2 className="mt-3 text-3xl font-bold text-white">{roadmap.heading}</h2>
        <p className="mt-4 max-w-3xl leading-relaxed">{roadmap.intro}</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">{roadmap.items.map(([title, detail])=><article key={title} className="rounded-2xl border border-white/10 bg-white/5 p-6"><h3 className="text-lg font-semibold text-white">{title}</h3><p className="mt-3 text-sm leading-relaxed">{detail}</p></article>)}</div>
        <div className="mt-8 rounded-2xl border border-blue-500/20 bg-blue-950/30 p-5"><ol className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{roadmap.flow.map((label,i)=><li key={label} className="rounded-xl border border-white/10 p-4"><span className="text-sm text-blue-300">0{i+1}</span><p className="mt-2 font-semibold text-white">{label}</p></li>)}</ol><p className="mt-4 text-sm text-gray-400">{roadmap.note}</p></div>
        <div className="mt-6 flex flex-wrap gap-5"><a href="https://nekrolog-lodz.com/system-dla-zakladu-pogrzebowego" hrefLang="pl" className="font-semibold text-blue-300 hover:underline">{roadmap.example}</a><a href="https://nekrolog-lodz.com/cmentarze-lodz" hrefLang="pl" className="font-semibold text-blue-300 hover:underline">{roadmap.directory}</a></div>
      </div></section>
      <section className="py-16"><div className={section}><div className="grid items-center gap-8 rounded-2xl border border-white/10 bg-white/5 p-6 md:grid-cols-2 md:p-10"><div><p className="text-sm font-semibold text-blue-300">Nekrolog Łódź × Tovernet</p><h2 className="mt-3 text-3xl font-bold text-white">{t.partnerTitle}</h2><p className="mt-4 leading-relaxed">{t.partner}</p><p className="mt-4 text-sm text-gray-400">{t.roles}</p><div className="mt-6 flex flex-wrap gap-x-6 gap-y-3"><a href={`/${locale}/projekty/nekrolog-lodz`} className="font-semibold text-blue-300 hover:underline">{t.caseLink}</a><a href="https://nekrolog-lodz.com/tovernet" hrefLang="pl" className="font-semibold text-blue-300 hover:underline">{t.partnerLink}</a></div></div><a href={`/${locale}/projekty/nekrolog-lodz`} className="overflow-hidden rounded-xl border border-white/10"><img src="/screenshots/clients/nekrolog-lodz.png" alt="Nekrolog Łódź" className="w-full h-auto" loading="lazy" /></a></div></div></section>
      <section className="pb-20"><div className={section}><div className="rounded-2xl border border-blue-500/20 bg-blue-950/30 p-6 md:p-10"><h2 className="text-3xl font-bold text-white">{t.finalTitle}</h2><p className="mt-4 max-w-3xl leading-relaxed">{t.final}</p><div className="mt-7 flex flex-wrap items-center gap-5"><a href={`/${locale}#contact`} className={cta}>{t.primary}<ArrowRight className="h-4 w-4" /></a><a href={product} className="font-semibold text-blue-300 hover:underline">{t.secondary}</a>{locale === 'pl' && <a href="https://dalvo.work/pl/branze/zaklady-pogrzebowe" className="font-semibold text-blue-300 hover:underline">{t.intl}</a>}</div></div></div></section>
    </main>
    <SiteFooter locale={locale} />
  </div>;
}
