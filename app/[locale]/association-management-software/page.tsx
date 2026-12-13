import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { unstable_setRequestLocale } from 'next-intl/server';
import { ArrowRight, Users, Wallet, FileText, ShieldCheck, Building2, Settings } from 'lucide-react';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import { SITE_URL } from '@/lib/seo';

const canonical = SITE_URL + '/en/association-management-software/';
const title = 'Tovernet Associations — Association & Membership Management Software';
const description = 'Digital infrastructure for membership organizations. Member administration, documents, dues and integrated payments, with assisted onboarding and configuration.';
export const metadata: Metadata = {
  title, description, alternates: { canonical },
  openGraph: { title, description, url: canonical, type: 'website', locale: 'en_US', siteName: 'TOVERNET' },
  twitter: { card: 'summary', title, description },
};

const features = [
  { icon: Users, title: 'Membership administration', text: 'Manage member records, applications, access and organization-specific roles.' },
  { icon: FileText, title: 'Documents and workflows', text: 'Define the forms, approvals and documents your organization needs.' },
  { icon: Wallet, title: 'Dues and payments', text: 'Configure fees, payment requests and financial records around your membership model.' },
  { icon: ShieldCheck, title: 'Controlled access', text: 'Agree roles, permissions and data handling during implementation.' },
  { icon: Settings, title: 'Assisted implementation', text: 'We help configure your workspace, migrate agreed data and train your team.' },
  { icon: Building2, title: 'Adapted to your organization', text: 'Start with established association technology; additional workflows are scoped individually.' },
];

export default function Page({ params: { locale } }: { params: { locale: string } }) {
  if (locale !== 'en') notFound();
  unstable_setRequestLocale(locale);
  return <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950 text-white">
    <SiteNav locale="en" />
    <main>
      <section className="max-w-6xl mx-auto px-5 py-20 md:py-28 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-blue-300 mb-5">Digital infrastructure for membership organizations</p>
        <h1 className="text-4xl sm:text-6xl font-bold">Tovernet Associations</h1>
        <p className="mt-6 text-xl text-slate-300 max-w-3xl mx-auto">One connected environment for your members, administration, documents and payments. Configured around how your organization operates.</p>
        <a href="/en/#contact" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 px-7 py-4 font-semibold">Discuss your organization <ArrowRight size={20} /></a>
      </section>
      <section className="max-w-6xl mx-auto px-5 py-14">
        <h2 className="text-3xl font-bold mb-4">Designed around your association</h2>
        <p className="text-slate-300 mb-8 max-w-3xl">Our first specialized implementation is for kennel clubs. For other membership clubs, professional associations, sports clubs and registries, we assess your needs and agree the functionality and any custom development before onboarding.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{features.map(f => { const Icon = f.icon; return <article key={f.title} className="rounded-2xl bg-white/5 border border-white/10 p-6"><Icon className="text-blue-300 mb-4" /><h3 className="font-semibold text-xl">{f.title}</h3><p className="mt-3 text-slate-300">{f.text}</p></article>; })}</div>
      </section>
      <section className="bg-white/5 border-y border-white/10">
        <div className="max-w-6xl mx-auto px-5 py-16">
          <p className="text-blue-300 text-sm font-bold uppercase tracking-widest mb-3">KsięgaI Pay · Stripe</p>
          <h2 className="text-3xl md:text-4xl font-bold">Payment infrastructure, already integrated</h2>
          <p className="mt-5 text-lg text-slate-300 max-w-3xl">Our association technology already integrates with Stripe through KsięgaI Pay. You do not need to develop your own payment integration. We help configure your organization’s payment account, fees and payment workflows as part of onboarding.</p>
          <div className="grid md:grid-cols-3 gap-4 mt-8">
            {[
              ['1. Configure your organization', 'We agree membership fees, payment requirements and the appropriate payment setup.'],
              ['2. Activate payments', 'We assist with Stripe onboarding and the required organization verification. Stripe determines eligibility and available payment methods.'],
              ['3. Collect and reconcile', 'Use the agreed workflows to request payments, track their status and reconcile receipts. Funds are paid out to the organization’s designated account under the processor’s terms.'],
            ].map(([heading, detail]) => <article key={heading} className="rounded-xl border border-white/10 p-5"><h3 className="font-semibold text-lg">{heading}</h3><p className="text-slate-300 mt-3">{detail}</p></article>)}
          </div>
          <p className="mt-6 text-sm text-slate-400">Online payments are optional and subject to Stripe’s approval, supported countries, currencies and payment methods. Processing fees and implementation scope are agreed separately. Recurring billing is assessed during onboarding.</p>
        </div>
      </section>
      <section className="max-w-6xl mx-auto px-5 py-16">
        <p className="text-blue-300 text-sm font-bold uppercase tracking-widest mb-3">Specialized solutions</p>
        <h2 className="text-3xl font-bold mb-6">Built from practical experience</h2>
        <article className="rounded-2xl border border-white/10 bg-white/5 p-7">
          <h3 className="text-2xl font-bold">Kennel clubs and breed associations</h3>
          <p className="mt-3 text-slate-300 max-w-3xl">Explore our first specialized solution: animal registries, pedigrees, breeder portals, membership fees and document verification.</p>
          <a href="/en/kennel-club-software/" className="mt-5 inline-flex gap-2 items-center text-blue-300 font-semibold">Explore kennel club software <ArrowRight size={18}/></a>
        </article>
        <div className="mt-10"><h2 className="text-3xl font-bold">Have a different type of membership club?</h2><p className="text-slate-300 mt-4 max-w-3xl">Tell us about your membership structure, current software, fees and administrative workflows. We will discuss a suitable implementation and clearly define what is included.</p><a href="/en/#contact" className="mt-6 inline-flex gap-2 items-center rounded-xl bg-blue-600 hover:bg-blue-500 px-6 py-3 font-semibold">Request a consultation <ArrowRight size={18}/></a></div>
      </section>
    </main>
    <SiteFooter locale="en" />
  </div>;
}
