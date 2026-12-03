'use client';
import { useState } from 'react';
import { recommendAssociationPlan, resourceKeys, type Demand } from '@/lib/association-recommendation';
import { trackAssociation } from './demo-analytics';

export default function PackageRecommendation({locale}:{locale:'pl'|'en'}) {
  const pl=locale==='pl', t=(a:string,b:string)=>pl?a:b;
  const labels={animals:t('Zwierzęta w rejestrze','Registered animals'),breeders:t('Aktywni hodowcy','Active breeders'),office:t('Konta biura','Office accounts'),documents:t('Dokumenty miesięcznie','Documents per month'),storage:t('Pliki (MB)','Storage (MB)'),templates:t('Wzory dokumentów','Document templates')};
  const [values,setValues]=useState<Record<keyof Demand,string>>({animals:'500',breeders:'40',office:'2',documents:'50',storage:'300',templates:'4'});
  const [submitted,setSubmitted]=useState(false);
  const demand=Object.fromEntries(resourceKeys.map(k=>[k,values[k].trim()===''?NaN:Number(values[k])*(k==='storage'?1024**2:1)])) as Demand;
  const result=recommendAssociationPlan(demand);
  const fmt=(n:number)=>n.toLocaleString(pl?'pl-PL':'en-GB');
  return <div className="max-w-6xl mx-auto my-10 overflow-hidden rounded-2xl border border-white/15 bg-slate-900">
    <div className="grid lg:grid-cols-[1.2fr_1fr]">
      <form data-ph-no-capture className="p-5 sm:p-8 min-w-0" onSubmit={e=>{e.preventDefault();if(!result)return;setSubmitted(true);trackAssociation('calculator_used',{locale});trackAssociation('package_recommended',{locale,plan:result.plan?.code??'enterprise'});}}>
        <h3 className="text-xl font-semibold text-white">{t('Jaki pakiet pasuje do Waszego związku?','Which plan fits your association?')}</h3>
        <p className="mt-2 text-sm text-slate-300">{t('Podaj szacunkowe zapotrzebowanie. Sprawdzimy wszystkie limity jednocześnie.','Estimate your usage. We check all limits together.')}</p>
        <div className="mt-5 grid sm:grid-cols-2 gap-4">{resourceKeys.map(k=><label key={k} className="min-w-0 text-sm text-slate-200">{labels[k]}<input required type="number" min="0" step="1" value={values[k]} onChange={e=>{setValues(v=>({...v,[k]:e.target.value}));setSubmitted(false);}} className="mt-1.5 block w-full min-w-0 rounded-lg bg-slate-950 border border-slate-600 px-3 py-2.5 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400"/></label>)}</div>
        <button type="submit" className="mt-5 rounded-lg bg-white px-5 py-3 text-sm font-bold text-slate-900 hover:bg-blue-100">{t('Dobierz pakiet','Find my plan')}</button>
      </form>
      <div className="min-w-0 border-t lg:border-t-0 lg:border-l border-white/10 bg-slate-950 p-5 sm:p-8" aria-live="polite">
        <p className="text-xs uppercase tracking-widest font-semibold text-blue-300">{t('Rekomendacja','Recommendation')}</p>
        {result?<><h4 className="mt-3 text-3xl font-semibold text-white">{result.plan?.name??'Enterprise'}</h4>
        <p className="mt-2 text-2xl text-white">{result.plan?fmt(result.plan.monthly)+' PLN / '+t('mies.','month'):t('Wycena indywidualna','Custom quote')}</p>
        <p className="mt-3 text-sm text-slate-300">{result.blockers.length?t('Niższy pakiet nie wystarcza: ','Smaller plan exceeds capacity for: ')+result.blockers.map(k=>labels[k]).join(', '):t('Wszystkie podane zasoby mieszczą się w pakiecie Free.','All entered resources fit the Free plan.')}</p>
        {result.utilization&&<p className="mt-3 text-sm text-slate-300">{t('Największe wykorzystanie: ','Highest utilization: ')}{labels[result.utilization.key]} · {Math.round(result.utilization.ratio*100)}%</p>}
        {result.plan?.review&&<p className="mt-3 text-sm text-amber-200">{t('Pojemność wymaga potwierdzenia infrastruktury.','Capacity subject to infrastructure readiness confirmation.')}</p>}
        <p className="mt-6 border-t border-white/10 pt-4 text-sm text-slate-300">{t('Standardowe wdrożenie: 7 000 zł jednorazowo. Płatności online i prace poza zakresem są rozliczane osobno.','Standard implementation: PLN 7,000 once. Online payments and out-of-scope work are separate.')}</p>
        {submitted&&<p className="mt-2 text-xs text-blue-200">{t('To informacyjna rekomendacja, nie zamówienie.','This is an indicative recommendation, not an order.')}</p>}</>:<p className="mt-4 text-slate-300">{t('Uzupełnij poprawne, nieujemne liczby całkowite.','Enter valid non-negative whole numbers.')}</p>}
      </div>
    </div>
  </div>;
}
