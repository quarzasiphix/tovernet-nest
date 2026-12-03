import type { Metadata } from 'next';
import { useTranslations } from 'next-intl';
import { unstable_setRequestLocale } from 'next-intl/server';
import { ArrowRight, BookOpen, Users, FileCheck, Trophy, Receipt, History, Building2, ShieldCheck, LayoutDashboard, FileUp, Clock3, UserPlus, Calculator, QrCode, ScanLine, KeyRound, Lock, ExternalLink } from 'lucide-react';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import ProductExplorer from '@/components/kennelclub/ProductExplorer';
import AssociationPaymentsDemo from '@/components/kennelclub/AssociationPaymentsDemo';
import AssociationPricing from '@/components/kennelclub/AssociationPricing';
import BreederWorkflow from '@/components/kennelclub/BreederWorkflow';
import PedigreeVerificationDemo from '@/components/kennelclub/PedigreeVerificationDemo';
import { buildMetadata } from '@/lib/seo';
import { getArticlesByCategory } from '@/lib/poradnik';

const FEATURE_ICONS = [BookOpen, Users, FileCheck, Trophy, Receipt, History];
const COLLAB_ICONS = [LayoutDashboard, FileUp, Clock3, UserPlus];
const QR_ICONS = [QrCode, ScanLine, KeyRound, Lock];

export async function generateMetadata({ params: { locale } }: { params: { locale: 'pl' | 'en' } }): Promise<Metadata> {
  const isPolish = locale === 'pl';
  return buildMetadata({
    locale,
    path: '/zwiazki-kynologiczne',
    title: isPolish
      ? 'Tovernet Związki — System dla związków kynologicznych'
      : 'Tovernet Związki — Kennel club management software',
    description: isPolish
      ? 'Tovernet Związki: rejestr psów, rodowody, panel hodowcy i KsięgaI Pay. Abonament od 0 zł, pakiety do 1 mln zwierząt.'
      : 'Tovernet Związki: dog registry, pedigrees, breeder portal and KsięgaI Pay. Plans from PLN 0, up to 1 million animals.',
    keywords: isPolish
      ? ['system dla związku kynologicznego', 'elektroniczna księga rodowodowa', 'panel hodowcy online', 'weryfikacja rodowodu kodem QR', 'rejestr psów program']
      : ['kennel club software', 'electronic pedigree registry', 'breeder panel for kennel clubs', 'QR pedigree verification'],
    
  });
}

export default function KennelClubsPage({ params: { locale } }: { params: { locale: 'pl' | 'en' } }) {
  unstable_setRequestLocale(locale);
  const t = useTranslations('kennelClubs');

  return (
    <div className="min-h-screen bg-[#0b1220]">
      <SiteNav locale={locale} />

      <main>
      <section className="relative pt-12 pb-12 md:pt-20 md:pb-20 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
          <div className="grid lg:grid-cols-[1.4fr_1fr] items-end gap-6 lg:gap-16 mb-8 md:mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[.2em] text-blue-300 mb-5">Tovernet Związki / {locale==='pl'?'Platforma dla organizacji hodowlanych':'Breeding organization platform'}</p>
              <h1 className="max-w-3xl text-[2.5rem] sm:text-5xl lg:text-7xl font-semibold tracking-tight text-white leading-[1.06]">{locale==='pl'?'Cały Wasz związek. Jeden system.':'Your entire association. One system.'}</h1>
              <p className="text-slate-300 text-base sm:text-lg leading-relaxed mt-5 max-w-2xl">{locale==='pl'?'Od rejestru zwierząt i wniosków hodowców po rodowody, składki i płatności. Jedno miejsce do codziennej pracy biura i hodowców — pod własną marką związku.':'From animal records and breeder requests to pedigrees, dues and payments. One workspace for the office and breeders, under your association’s own brand.'}</p>
            </div>
            <div className="space-y-4 lg:pb-1">
              <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
                <a href="#demo" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 font-semibold text-slate-950 hover:bg-blue-100">{locale==='pl'?'Wypróbuj system':'Explore the system'} <ArrowRight className="h-4 w-4"/></a>
                <a href={`/${locale}#contact`} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-slate-500 px-5 py-3 font-semibold text-white hover:bg-slate-800">{locale==='pl'?'Omów wdrożenie':'Discuss implementation'}</a>
              </div>
              <p className="text-sm text-slate-400">{locale==='pl'?'Wdrożenie odrębne od abonamentu. Pakiety od 0 zł miesięcznie.':'Implementation is separate from the subscription. Plans from PLN 0 per month.'} <a className="underline underline-offset-4 text-slate-200" href="#cennik">{locale==='pl'?'Cennik':'Pricing'}</a></p>
            </div>
          </div>
          <div id="demo" className="scroll-mt-24"><ProductExplorer locale={locale}/></div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-sm text-slate-300">
            <p>{locale==='pl'?'Rozwijane w oparciu o rzeczywiste wdrożenie w Polskiej Organizacji Kynologicznej.':'Developed through a real implementation at Polska Organizacja Kynologiczna.'}</p>
            <a href="#wdrozenia" className="inline-flex items-center gap-2 font-semibold text-blue-200 hover:text-white">{locale==='pl'?'Poznaj wdrożenie POK':'Explore the POK implementation'} <ArrowRight className="h-4 w-4"/></a>
          </div>
        </div>
      </section>
      <nav aria-label={locale==='pl'?'Na tej stronie':'On this page'} className="sticky top-0 z-20 border-y border-slate-800 bg-slate-950/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-wrap gap-x-5 gap-y-1 py-2 text-sm text-slate-300">
          {(locale==='pl'?[['#demo','System'],['#panel-hodowcy','Hodowcy'],['#platnosci','Płatności'],['#weryfikacja','Dokumenty'],['#cennik','Cennik'],['#proces','Wdrożenie']]:[['#demo','Product'],['#panel-hodowcy','Breeders'],['#platnosci','Payments'],['#weryfikacja','Documents'],['#cennik','Pricing'],['#proces','Implementation']]).map(([href,label])=><a key={href} href={href} className="py-2 hover:text-white focus-visible:outline focus-visible:outline-blue-400">{label}</a>)}
        </div>
      </nav>
      <section id="solution" className="py-16 md:py-24 bg-[#101927] border-b border-slate-800 scroll-mt-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl grid lg:grid-cols-[1fr_1.2fr] gap-10 lg:gap-20">
          <div>
            <p className="text-xs uppercase tracking-[.2em] font-semibold text-blue-300 mb-4">{locale==='pl'?'Codzienna praca związku':'Daily association operations'}</p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">{locale==='pl'?'Biuro skupia się na hodowli, nie na przepisywaniu danych.':'Let the office focus on breeding, not copying data.'}</h2>
            <p className="mt-5 text-slate-300 leading-relaxed">{t('problem.description')}</p>
            <p className="mt-5 text-slate-300 leading-relaxed">{locale==='pl'?'Hodowcy mogą załatwiać sprawy online, biuro zachowuje kontrolę nad decyzjami, a zarząd ma dostęp do wspólnej ewidencji.':'Breeders can manage their requests online, authorized staff retain decision-making control, and the board works with shared records.'}</p>
          </div>
          <div className="divide-y divide-slate-700 border-y border-slate-700">
            {t.raw('solution.features').map((feature:{title:string;description:string},i:number)=>{const Icon=FEATURE_ICONS[i]??BookOpen;return <article key={feature.title} className="flex items-start gap-4 py-4"><Icon className="h-5 w-5 shrink-0 text-blue-300 mt-1"/><div><h3 className="text-white font-semibold">{feature.title}</h3><p className="mt-1 text-sm leading-relaxed text-slate-300">{feature.description}</p></div></article>})}
          </div>
        </div>
      </section>
      <BreederWorkflow locale={locale} />

      {/* Integrated finance — interactive, isolated example */}
      <section id="platnosci" className="scroll-mt-24 py-20 border-b border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-10">
            <p className="text-sm font-bold uppercase tracking-widest text-emerald-300 mb-4">KsięgaI Pay · Stripe</p>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-5">{locale === 'pl' ? 'Od naliczenia opłaty do rozliczenia' : 'From issuing a charge to reconciliation'}</h2>
            <p className="text-lg text-gray-300 leading-relaxed">{locale === 'pl' ? 'Składki, rodowody i inne opłaty w jednym panelu. Wyślij hodowcy link do zapłaty BLIK-iem lub kartą. Po potwierdzeniu płatności status aktualizuje się w systemie, a dane trafiają do KsięgaI.' : 'Membership dues, pedigrees and other charges in one panel. Send breeders a link to pay by BLIK or card. Once confirmed, the payment status updates in the system and the financial data flows into KsięgaI.'}</p>
          </div>
          <div data-agent-exclude className="max-w-6xl mx-auto"><AssociationPaymentsDemo locale={locale} /></div>
          <div className="grid sm:grid-cols-3 gap-4 max-w-6xl mx-auto mt-8">
            {(locale === 'pl' ? [
              ['Bez zmiany banku', 'Stripe obsługuje płatność online i wypłaca środki na konto bankowe związku.'],
              ['Mniej pracy w biurze', 'Status wpłaty, składki, historia transakcji i raporty dostępne w panelu.'],
              ['Rozliczenia w KsięgaI', 'Po skonfigurowaniu integracji dokumenty i dane o opłatach trafiają do KsięgaI.']
            ] : [
              ['Keep your bank', 'Stripe processes the online payment and pays out to the club bank account.'],
              ['Less office work', 'Payment status, membership dues, transaction history and reports in the panel.'],
              ['Reconciliation in KsięgaI', 'Once configured, linked documents and charge data flow into KsięgaI.']
            ]).map(([title, detail]) => <div key={title} className="rounded-xl border border-white/10 bg-white/5 p-5"><h3 className="font-semibold text-white mb-2">{title}</h3><p className="text-sm text-gray-300">{detail}</p></div>)}
          </div>
          <p className="max-w-3xl mx-auto mt-5 text-center text-sm text-gray-400">{locale === 'pl' ? 'Płatności online są opcjonalne, wymagają aktywacji konta płatniczego i podlegają osobnym opłatom transakcyjnym. Nadal można ewidencjonować przelewy i gotówkę.' : 'Online payments are optional, require payment account activation and carry separate transaction fees. Bank transfers and cash can still be recorded.'}</p>
        </div>
      </section>

      {/* QR verification */}
      <section id="weryfikacja" className="scroll-mt-24 py-20 bg-black/20  border-y border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">{t('qrVerification.title')}</h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">{t('qrVerification.subtitle')}</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
              {t.raw('qrVerification.items').map((item: { title: string; description: string }, i: number) => {
                const Icon = QR_ICONS[i] ?? QrCode;
                return (
                  <div key={i} className="bg-white/5  border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all">
                    <Icon className="h-8 w-8 text-kennelclub-400 mb-3" />
                    <h3 className="text-white font-semibold mb-2">{item.title}</h3>
                    <p className="text-gray-400 text-sm">{item.description}</p>
                  </div>
                );
              })}
            </div>
            <p className="mb-6 text-center text-kennelclub-300 font-semibold">{locale === 'pl' ? 'Weryfikacja kodem QR jest częścią standardowego wdrożenia. Nabywca może sprawdzić, czy dokument pochodzi z rejestru związku — bez kontaktowania się z biurem.' : 'QR verification is included in standard onboarding. A buyer can check whether a document comes from the association registry without contacting the office.'}</p>
            <div data-agent-exclude><PedigreeVerificationDemo content={t.raw('qrVerification.demo')} /></div>

          </div>
        </div>
      </section>

      {/* Multi-tenant + Security */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
            <div className="bg-white/5  border border-white/10 rounded-2xl p-8">
              <Users className="h-10 w-10 text-kennelclub-400 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-4">{t('multiTenant.title')}</h3>
              <p className="text-gray-300 leading-relaxed">{t('multiTenant.description')}</p>
            </div>
            <div className="bg-white/5  border border-white/10 rounded-2xl p-8">
              <ShieldCheck className="h-10 w-10 text-kennelclub-400 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-4">{t('security.title')}</h3>
              <p className="text-gray-300 leading-relaxed">{t('security.description')}</p>
            </div>
          </div>
        </div>
      </section>

      <AssociationPricing locale={locale} />
      <section id="proces" className="scroll-mt-24 py-16 md:py-24 bg-[#101927] border-y border-slate-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl grid lg:grid-cols-[.8fr_1.2fr] gap-10 lg:gap-20">
          <div><p className="text-xs uppercase tracking-widest font-semibold text-blue-300 mb-4">{locale==='pl'?'Od rozmowy do uruchomienia':'From conversation to launch'}</p><h2 className="text-3xl sm:text-4xl tracking-tight font-semibold text-white">{locale==='pl'?'Wdrożenie to wspólny projekt.':'Implementation is a shared project.'}</h2><p className="mt-5 text-slate-300 leading-relaxed">{locale==='pl'?'Nie musisz porzucać dotychczasowej ewidencji z dnia na dzień. Ustalamy zakres migracji, wzory dokumentów i sposób pracy przed rozpoczęciem wdrożenia.':'You do not need to abandon existing records overnight. We agree migration scope, document templates and workflows before implementation.'}</p><a className="inline-flex mt-6 items-center gap-2 rounded-lg bg-white px-5 py-3 text-slate-900 font-semibold" href={`/${locale}#contact`}>{locale==='pl'?'Porozmawiajmy o Waszym związku':'Discuss your association'} <ArrowRight className="h-4 w-4"/></a></div>
          <ol className="divide-y divide-slate-700 border-y border-slate-700">{(locale==='pl'?[['Poznajemy organizację','Rozmawiamy o rejestrach, dokumentach, członkach i finansach.'],['Uzgadniamy zakres','Potwierdzamy konfigurację, migrację i koszty przed zamówieniem.'],['Konfigurujemy system','Marka związku, role, dostęp hodowców i uzgodnione wzory dokumentów.'],['Przygotowujemy dane','Migracja w uzgodnionym zakresie i sprawdzenie danych przed uruchomieniem.'],['Szkolimy biuro','Instruktaż pracy z systemem i opcjonalna aktywacja płatności.'],['Uruchamiamy i rozwijamy','Dostęp do utrzymywanej platformy i dalsze wsparcie zgodnie z ustaleniami.']]:[['Understand the association','Discuss registers, documents, members and finances.'],['Agree scope','Confirm configuration, migration and costs before ordering.'],['Configure the system','Brand, roles, breeder access and agreed document templates.'],['Prepare records','Migrate agreed data and verify it before launch.'],['Train the office','Staff onboarding and optional payment activation.'],['Launch and develop','Access to the maintained platform and support as agreed.']]).map(([title,detail],i)=><li className="flex gap-4 py-5" key={title}><span className="text-blue-300 text-sm font-mono pt-1">{String(i+1).padStart(2,'0')}</span><div><h3 className="font-semibold text-white">{title}</h3><p className="mt-1 text-sm leading-relaxed text-slate-300">{detail}</p></div></li>)}</ol>
        </div>
      </section>

      {/* Customer proof, distinct from the product */}
      <section id="wdrozenia" className="scroll-mt-24 py-16 bg-black/20 border-y border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <p className="text-sm font-bold uppercase tracking-widest text-kennelclub-300 mb-3">{locale === 'pl' ? 'Pierwsze wdrożenia' : 'Early adopters'}</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">{locale === 'pl' ? 'Platforma rozwijana w praktyce' : 'A platform shaped by real-world use'}</h2>
            <div className="grid md:grid-cols-2 overflow-hidden rounded-2xl border border-white/10 bg-white/5">
              <div className="p-6 md:p-8">
                <p className="text-xs uppercase tracking-wider text-kennelclub-300 mb-3">{locale === 'pl' ? 'Jeden z pierwszych użytkowników' : 'One of our early adopters'}</p>
                <h3 className="text-2xl font-bold text-white mb-3">Polska Organizacja Kynologiczna</h3>
                <p className="text-gray-300 mb-6 leading-relaxed">{locale === 'pl' ? 'POK korzysta z technologii Tovernet do obsługi rejestru psów, dokumentów, wniosków hodowców i rozliczeń. Doświadczenia z tego wdrożenia pomagają rozwijać wspólny silnik Tovernet Związki dla kolejnych organizacji.' : 'POK uses Tovernet technology for its dog registry, documents, breeder requests and financial records. Lessons from this implementation help shape the shared Tovernet Związki engine for other organizations.'}</p>
                <a href={`/${locale}/projekty/pokiu`} className="inline-flex items-center gap-2 text-kennelclub-300 font-semibold hover:text-white">{t('screenshots.linkLabel')} <ExternalLink className="h-4 w-4" /></a>
              </div>
              <div className="flex items-center justify-center bg-slate-950/60 p-8">
                <div className="w-full max-w-sm rounded-xl border border-white/10 p-5">
                  <p className="text-sm font-semibold text-white mb-4">POK · Tovernet</p>
                  { (locale === 'pl' ? ['Księga rodowodowa', 'Panel hodowcy', 'Weryfikacja dokumentów QR', 'Integracja KsięgaI Pay'] : ['Pedigree registry', 'Breeder portal', 'QR document verification', 'KsięgaI Pay integration']).map(item => <div key={item} className="flex items-center gap-2 text-gray-300 text-sm py-2"><ShieldCheck className="h-4 w-4 text-emerald-400" />{item}</div>) }
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* KsięgaI cross-sell banner */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto bg-slate-900 border border-ksiegai-500/30 rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center gap-6 justify-between">
            <div className="flex items-center gap-4">
              <Calculator className="h-10 w-10 text-ksiegai-400 flex-shrink-0" />
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{t('ksiegaiBanner.title')}</h3>
                <p className="text-gray-300">{t('ksiegaiBanner.description')}</p>
              </div>
            </div>
            <a
              href={`/${locale}/projekty/ksiegai`}
              className="inline-flex items-center gap-2 bg-ksiegai-gradient text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity flex-shrink-0"
            >
              {t('ksiegaiBanner.cta')}
              <ArrowRight className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Poradnik cross-links */}
      <section className="py-16 bg-black/20  border-y border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <p className="text-sm font-bold uppercase tracking-wide text-gray-500 mb-4 text-center">
              {locale === 'pl' ? 'Poczytaj więcej' : 'Read more'}
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              {getArticlesByCategory(locale, 'kennel-clubs').map((a) => (
                <a
                  key={a.slug}
                  href={`/${locale}/poradnik/${a.slug}`}
                  className="rounded-xl bg-white/5 border border-white/10 p-4 hover:bg-white/10 transition-colors block"
                >
                  <p className="text-sm font-bold text-white leading-snug">{a.title}</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">{t('cta.title')}</h2>
            <p className="text-xl text-gray-300 mb-12">{t('cta.subtitle')}</p>
            <a
              href={`/${locale}#contact`}
              className="inline-flex items-center gap-2 bg-kennelclub-gradient text-white text-lg px-12 py-4 rounded-xl font-semibold shadow-2xl hover-lift  transition-all"
            >
              {t('cta.button')}
              <ArrowRight className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section>

      </main>
      <SiteFooter locale={locale} />
    </div>
  );
}
