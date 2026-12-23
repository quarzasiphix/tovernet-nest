import type { Metadata } from 'next';
import { localePath } from '@/lib/site/paths';
import { useTranslations } from 'next-intl';
import { unstable_setRequestLocale } from 'next-intl/server';
import { ArrowRight, BookOpen, Users, FileCheck, Trophy, Receipt, History, Building2, ShieldCheck, LayoutDashboard, FileUp, Clock3, UserPlus, Calculator, QrCode, ScanLine, KeyRound, Lock, ExternalLink } from 'lucide-react';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import AssociationPanelDemo from '@/components/PokPanelDemo';
import AssociationPaymentsDemo from '@/components/kennelclub/AssociationPaymentsDemo';
import AssociationPricing from '@/components/kennelclub/AssociationPricing';
import BreederWorkflow from '@/components/kennelclub/BreederWorkflow';
import PedigreeVerificationDemo from '@/components/kennelclub/PedigreeVerificationDemo';
import { buildMetadata, SITE_URL } from '@/lib/seo';
import { KENNEL_CLUB_PATH, KENNEL_CLUB_NL_PATH } from '@/lib/kennel-club-paths';
import { getArticlesByCategory } from '@/lib/poradnik';

const FEATURE_ICONS = [BookOpen, Users, FileCheck, Trophy, Receipt, History];
const COLLAB_ICONS = [LayoutDashboard, FileUp, Clock3, UserPlus];
const QR_ICONS = [QrCode, ScanLine, KeyRound, Lock];

export function kennelClubMetadata(locale: 'pl' | 'en'): Metadata {
  const isPolish = locale === 'pl';
  const metadata = buildMetadata({
    locale,
    path: KENNEL_CLUB_PATH[locale],
    otherLocalePath: KENNEL_CLUB_PATH[locale === 'pl' ? 'en' : 'pl'],
    title: isPolish
      ? 'Tovernet Związki — System dla związków kynologicznych'
      : 'Tovernet Associations — Kennel club management software',
    description: isPolish
      ? 'Tovernet Związki: rejestr psów, rodowody, panel hodowcy i KsięgaI Pay. Abonament od 0 zł, pakiety do 1 mln zwierząt.'
      : 'Tovernet Associations: dog registry, pedigrees, breeder portal and KsięgaI Pay. Plans from PLN 0, up to 1 million animals.',
    keywords: isPolish
      ? ['system dla związku kynologicznego', 'elektroniczna księga rodowodowa', 'panel hodowcy online', 'weryfikacja rodowodu kodem QR', 'rejestr psów program']
      : ['kennel club software', 'electronic pedigree registry', 'breeder panel for kennel clubs', 'QR pedigree verification'],
    
  });
  return { ...metadata, alternates: { ...metadata.alternates, languages: { ...metadata.alternates?.languages, 'nl-NL': `${SITE_URL}${KENNEL_CLUB_NL_PATH}` } } };
}

export default function KennelClubsPage({ params: { locale } }: { params: { locale: 'pl' | 'en' } }) {
  unstable_setRequestLocale(locale);
  const t = useTranslations('kennelClubs');

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950">
      <SiteNav locale={locale} />

      {/* Hero */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-kennelclub-900/20 via-transparent to-transparent"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-kennelclub-500/10 border border-kennelclub-500/30 mb-8 magical-glow-blue">
              <Building2 className="h-4 w-4 text-kennelclub-400" />
              <span className="text-kennelclub-300 text-sm font-semibold">{t('hero.badge')}</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              <span className="bg-gradient-to-r from-kennelclub-400 via-blue-300 to-kennelclub-500 bg-clip-text text-transparent">
                {t('hero.title')}
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed">
              {t('hero.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={`/${locale}#contact`}
                className="inline-flex items-center justify-center gap-2 bg-kennelclub-gradient text-white text-lg px-10 py-4 rounded-xl font-semibold shadow-2xl hover-lift magical-glow-blue transition-all"
              >
                {t('hero.ctaPrimary')}
                <ArrowRight className="h-5 w-5" />
              </a>
              <a
                href="#cennik"
                className="inline-flex items-center justify-center gap-2 bg-white/5 border border-white/10 text-white text-lg px-10 py-4 rounded-xl font-semibold hover:bg-white/10 transition-all"
              >
                {locale === 'pl' ? 'Zobacz cennik' : 'View pricing'}
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 pb-8 text-center">
        <a href="/nl/stamboek-software/" lang="nl" className="inline-flex items-center gap-2 text-sm text-kennelclub-300 hover:text-white">Nederland · Stamboeksoftware voor rasverenigingen en kattenclubs <ArrowRight className="h-4 w-4" /></a>
      </div>
      {/* Problem */}
      <section className="py-16 bg-black/20 backdrop-blur-sm border-y border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">{t('problem.title')}</h2>
            <p className="text-xl text-gray-300 leading-relaxed">{t('problem.description')}</p>
          </div>
        </div>
      </section>

      {/* Solution / Features */}
      <section id="solution" className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">{t('solution.title')}</h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">{t('solution.subtitle')}</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {t.raw('solution.features').map((feature: { title: string; description: string }, i: number) => {
                const Icon = FEATURE_ICONS[i] ?? BookOpen;
                return (
                  <div key={i} className="bg-gradient-to-br from-kennelclub-900/30 to-blue-900/20 border border-kennelclub-500/20 rounded-2xl p-6 hover-lift">
                    <Icon className="h-10 w-10 text-kennelclub-400 mb-4" />
                    <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                    <p className="text-gray-400">{feature.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Interactive office panel demo */}
      <section className="py-20 bg-black/20 backdrop-blur-sm border-y border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">{t('screenshots.title')}</h2>
            <p className="text-xl text-gray-300 leading-relaxed">{t('screenshots.subtitle')}</p>
          </div>

          <div data-agent-exclude className="max-w-5xl mx-auto">
            <AssociationPanelDemo locale={locale} />
          </div>

          <p className="mt-6 text-center text-sm text-gray-400">{t('screenshots.caption')}</p>
        </div>
      </section>

      {/* Integrated finance — interactive, isolated example */}
      <section id="platnosci" className="py-20 border-b border-white/10">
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
              ['Rozliczenia w KsięgaI', 'Dokumenty powiązane z opłatami oraz ewidencja kwot, opłat i wpływów.']
            ] : [
              ['Keep your bank', 'Stripe processes the online payment and pays out to the club bank account.'],
              ['Less office work', 'Payment status, membership dues, transaction history and reports in the panel.'],
              ['Reconciliation in KsięgaI', 'Documents linked to charges and records of amounts, fees and receipts.']
            ]).map(([title, detail]) => <div key={title} className="rounded-xl border border-white/10 bg-white/5 p-5"><h3 className="font-semibold text-white mb-2">{title}</h3><p className="text-sm text-gray-300">{detail}</p></div>)}
          </div>
          <p className="max-w-3xl mx-auto mt-5 text-center text-sm text-gray-400">{locale === 'pl' ? 'Płatności online są opcjonalne i wymagają aktywacji konta płatniczego. Nadal można ewidencjonować przelewy i gotówkę.' : 'Online payments are optional and require payment account activation. Bank transfers and cash can still be recorded.'}</p>
        </div>
      </section>

      <BreederWorkflow locale={locale} />

      {/* QR verification */}
      <section className="py-20 bg-black/20 backdrop-blur-sm border-y border-white/10">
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
                  <div key={i} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-white/10 transition-all">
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
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
              <Users className="h-10 w-10 text-kennelclub-400 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-4">{t('multiTenant.title')}</h3>
              <p className="text-gray-300 leading-relaxed">{t('multiTenant.description')}</p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
              <ShieldCheck className="h-10 w-10 text-kennelclub-400 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-4">{t('security.title')}</h3>
              <p className="text-gray-300 leading-relaxed">{t('security.description')}</p>
            </div>
          </div>
        </div>
      </section>

      <AssociationPricing locale={locale} />

      {/* Customer proof, distinct from the product */}
      <section id="wdrozenia" className="py-16 bg-black/20 border-y border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <p className="text-sm font-bold uppercase tracking-widest text-kennelclub-300 mb-3">{locale === 'pl' ? 'Pierwsze wdrożenia' : 'Early adopters'}</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">{locale === 'pl' ? 'Platforma rozwijana w praktyce' : 'A platform shaped by real-world use'}</h2>
            <div className="grid md:grid-cols-2 overflow-hidden rounded-2xl border border-white/10 bg-white/5">
              <div className="p-6 md:p-8">
                <p className="text-xs uppercase tracking-wider text-kennelclub-300 mb-3">{locale === 'pl' ? 'Jeden z pierwszych użytkowników' : 'One of our early adopters'}</p>
                <h3 className="text-2xl font-bold text-white mb-3">Polska Organizacja Kynologiczna</h3>
                <p className="text-gray-300 mb-6 leading-relaxed">{locale === 'pl' ? 'POK korzysta z technologii Tovernet do obsługi rejestru psów, dokumentów, wniosków hodowców i rozliczeń. Doświadczenia z tego wdrożenia pomagają rozwijać wspólny silnik Tovernet Związki dla kolejnych organizacji.' : 'POK uses Tovernet technology for its dog registry, documents, breeder requests and financial records. Lessons from this implementation help shape the shared Tovernet Associations engine for other organizations.'}</p>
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
          <div className="max-w-5xl mx-auto bg-gradient-to-br from-ksiegai-900/30 to-purple-900/20 border border-ksiegai-500/30 rounded-2xl p-8 md:p-10 flex flex-col md:flex-row items-center gap-6 justify-between">
            <div className="flex items-center gap-4">
              <Calculator className="h-10 w-10 text-ksiegai-400 flex-shrink-0" />
              <div>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{t('ksiegaiBanner.title')}</h3>
                <p className="text-gray-300">{t('ksiegaiBanner.description')}</p>
              </div>
            </div>
            <a
              href={localePath(locale, '/projekty/ksiegai')}
              className="inline-flex items-center gap-2 bg-ksiegai-gradient text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity flex-shrink-0"
            >
              {t('ksiegaiBanner.cta')}
              <ArrowRight className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Poradnik cross-links */}
      <section className="py-16 bg-black/20 backdrop-blur-sm border-y border-white/10">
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

      {locale === 'en' && <section className="py-16 border-y border-white/10 bg-white/5">
        <div className="container mx-auto px-4 max-w-5xl">
          <p className="text-sm font-bold uppercase tracking-widest text-kennelclub-300 mb-3">Beyond kennel clubs</p>
          <h2 className="text-3xl font-bold text-white mb-4">One platform, many types of associations</h2>
          <p className="text-gray-300 leading-relaxed max-w-3xl">Kennel clubs are our first specialized solution. We also welcome membership organizations that need member administration, dues, documents and payment workflows adapted to their own processes. We agree the scope and any additional development before implementation.</p>
          <a href="/en/association-management-software/" className="mt-6 inline-flex items-center gap-2 text-kennelclub-300 font-semibold">Explore association management <ArrowRight className="h-4 w-4" /></a>
        </div>
      </section>}

      {/* CTA */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">{t('cta.title')}</h2>
            <p className="text-xl text-gray-300 mb-12">{t('cta.subtitle')}</p>
            <a
              href={`/${locale}#contact`}
              className="inline-flex items-center gap-2 bg-kennelclub-gradient text-white text-lg px-12 py-4 rounded-xl font-semibold shadow-2xl hover-lift magical-glow-blue transition-all"
            >
              {t('cta.button')}
              <ArrowRight className="h-5 w-5" />
            </a>
          </div>
        </div>
      </section>

      <SiteFooter locale={locale} />
    </div>
  );
}
