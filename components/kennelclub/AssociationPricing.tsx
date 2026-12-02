import { ArrowRight, Check } from 'lucide-react';
import { associationPlans } from '@/lib/association-plans';

export default function AssociationPricing({ locale }: { locale: 'pl' | 'en' }) {
  const pl = locale === 'pl';
  const t = (a: string,b: string) => pl ? a : b;
  const n = (v: number) => v.toLocaleString(pl ? 'pl-PL' : 'en-GB');
  const storage = (v: number) => v < 1024**3 ? n(v/1024**2)+' MB' : n(v/1024**3)+' GB';
  const contact = '/'+locale+'#contact';
  const url = 'https://tovernet.online/'+locale+'/zwiazki-kynologiczne/';
  const schema = {'@context':'https://schema.org','@type':'SoftwareApplication',name:'Tovernet Związki',applicationCategory:'BusinessApplication',operatingSystem:'Web',url,provider:{'@type':'Organization',name:'Tovernet sp. z o.o.',url:'https://tovernet.online'},offers:associationPlans.map(p=>({'@type':'Offer',name:p.name,price:p.monthly,priceCurrency:'PLN',description:t('Abonament miesięczny. Limit zwierząt: ','Monthly subscription. Registered animals: ')+n(p.animals)+(p.review?t('. Pojemność po potwierdzeniu gotowości infrastruktury.','. Subject to infrastructure readiness confirmation.') : ''),priceSpecification:{'@type':'UnitPriceSpecification',price:p.monthly,priceCurrency:'PLN',unitText:'MONTH'},url:url+'#cennik'}))};
  return (
    <section id="cennik" className="py-20 border-y border-white/10 bg-black/20 scroll-mt-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}} />
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <p className="text-sm font-bold uppercase tracking-widest text-kennelclub-300 mb-3">{t('Przejrzysty cennik abonamentu','Transparent subscription pricing')}</p>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-5">{t('Od 1 000 do 1 000 000 zwierząt','From 1,000 to 1,000,000 animals')}</h2>
          <p className="text-lg text-gray-300">{t('Jeden system, który rośnie razem z Twoim związkiem. Dobierz pakiet do wielkości rejestru, liczby hodowców, dokumentów i miejsca na pliki.','One system that grows with your association. Choose a plan based on registry size, breeders, documents and storage.')}</p>
        </div>
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {associationPlans.map(p=><article key={p.code} className={'rounded-2xl p-6 flex flex-col border '+(p.code==='free'?'bg-kennelclub-900/30 border-kennelclub-400/50':'bg-white/5 border-white/10')}>
            <h3 className="text-xl font-bold text-white">{p.name}</h3>
            <p className="mt-4 text-white"><strong className="text-4xl tracking-tight">{n(p.monthly)} zł</strong><span className="text-sm text-gray-400"> / {t('mies.','mo')}</span></p>
            <p className="text-lg text-kennelclub-300 font-bold mt-4">{t('Do ','Up to ')}{n(p.animals)} {t('zwierząt w rejestrze','registered animals')}</p>
            <ul className="mt-6 mb-5 space-y-3 text-sm text-gray-300">
              {[t('Aktywni hodowcy: ','Active breeders: ')+n(p.breeders),t('Pliki: ','Files: ')+storage(p.storage),t('Dokumenty miesięcznie: ','Documents per month: ')+n(p.documents),t('Konta biura: ','Office accounts: ')+n(p.office),t('Wzory dokumentów: ','Document templates: ')+n(p.templates)].map(x=><li key={x} className="flex items-start gap-2"><Check className="h-4 w-4 shrink-0 text-emerald-400" />{x}</li>)}
            </ul>
            <p className="text-xs text-gray-400 mb-4">{p.review?t('Większa pojemność po potwierdzeniu gotowości infrastruktury.','Larger capacity subject to infrastructure readiness confirmation.'):p.code==='free'?t('Praca produkcyjna po wdrożeniu. Bez automatycznych płatnych pakietów.','Production use after onboarding. No automatic paid resource packs.'):t('Dodatkowe zasoby według cennika.','Additional resources according to the price list.')}</p>
            <a href={contact} className="mt-auto rounded-lg bg-white/10 hover:bg-white/20 text-white px-4 py-2.5 text-center font-semibold text-sm">{t('Omów wdrożenie','Discuss onboarding')} <ArrowRight className="h-4 w-4 inline" /></a>
          </article>)}
          <article className="rounded-2xl p-6 flex flex-col border border-white/10 bg-white/5">
            <h3 className="text-xl font-bold text-white">Enterprise</h3><p className="text-3xl font-bold text-white mt-4">{t('Indywidualnie','Custom quote')}</p>
            <p className="text-lg text-kennelclub-300 font-bold mt-4">{t('Własne limity i infrastruktura','Custom capacity and infrastructure')}</p>
            <p className="text-gray-300 text-sm mt-6 mb-6">{t('Zakres, pojemność i koszty ustalamy indywidualnie.','Scope, capacity and cost are agreed individually.')}</p>
            <a href={contact} className="mt-auto rounded-lg bg-white/10 text-white px-4 py-2.5 text-center font-semibold text-sm">{t('Skontaktuj się z nami','Contact us')}</a>
          </article>
        </div>
        <div className="max-w-4xl mx-auto mt-8 rounded-xl border border-white/10 p-5 space-y-2 text-sm text-gray-300">
          <p><strong className="text-white">{t('Wdrożenie i abonament to osobne koszty.','Onboarding and subscriptions are separate costs.')}</strong> {t('Migracja danych i dostosowanie dokumentów według uzgodnionego zakresu. Dostępne jest odrębne bezpłatne środowisko testowe.','Migration and custom documents according to agreed scope. A separate free test environment is available.')}</p>
          <p>{t('Limity obowiązują równolegle. Osiągnięcie limitu plików może wymagać dodatkowych zasobów lub zmiany pakietu, nawet przy wolnych miejscach w rejestrze. Płatności online są opcjonalne i rozliczane oddzielnie.','Resource limits apply independently. Storage may require additional resources or a plan change even if registry capacity remains. Optional online payments are priced separately.')}</p>
          <p className="text-xs text-gray-400">{t('Cennik katalogowy z 01.12.2026. Warunki potwierdzamy przed zamówieniem.','Catalogue dated 1 December 2026. Final terms confirmed before ordering.')}</p>
        </div>
      </div>
    </section>
  );
}
