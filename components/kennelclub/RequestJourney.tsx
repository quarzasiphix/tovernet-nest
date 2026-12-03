'use client';
import { useState } from 'react';
import { ArrowRight, Check, RotateCcw } from 'lucide-react';
import { trackAssociation } from './demo-analytics';

// Isolated educational flow based on RequestsPage, AncestorCard and issued document screens.
// Approval and issuance are distinct staff actions, not an automatic document issue.
export default function RequestJourney({locale,initialStep=0}:{locale:'pl'|'en';initialStep?:number}) {
  const t=(a:string,b:string)=>locale==='pl'?a:b;
  const [step,setStep]=useState(initialStep);
  const [ancestor,setAncestor]=useState<'father'|'mother'>('father');
  const steps=[t('Zgłoszenie miotu','Litter entry'),t('Wniosek o rodowód','Pedigree request'),t('Weryfikacja w biurze','Office review'),t('Wystawienie dokumentu','Document issuance'),t('Status dla hodowcy','Breeder status')];
  const action=[t('Przejdź do wniosku','Continue to request'),t('Złóż przykładowy wniosek','Submit sample request'),t('Zatwierdź wniosek','Approve request'),t('Symuluj wystawienie','Simulate issuance')];
  return <div className="rounded-xl bg-[#f0f2f4] text-slate-900 p-3 sm:p-5" data-ph-no-capture>
    <div className="flex flex-wrap items-center justify-between gap-2 mb-4"><div><p className="text-xs text-slate-600">{t('Przykładowy przebieg pracy','Illustrative workflow')}</p><h3 className="text-lg font-bold">{steps[step]}</h3></div><button type="button" onClick={()=>setStep(0)} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm flex items-center gap-2"><RotateCcw className="h-4 w-4"/>{t('Od nowa','Reset')}</button></div>
    <ol className="grid grid-cols-5 gap-1 mb-4">{steps.map((s,i)=><li key={s} aria-current={step===i?'step':undefined} className="min-w-0"><span className={'block h-1.5 rounded '+(i<=step?'bg-[#1e3a6e]':'bg-slate-300')}/><span className="text-[10px] sm:text-xs block mt-1 break-words">{i+1}. {s}</span></li>)}</ol>
    <div className="grid sm:grid-cols-2 gap-3">
      <section className="rounded-xl bg-white border border-slate-200 p-4 min-w-0">
        <p className="text-xs font-bold uppercase text-slate-500">{t('Panel hodowcy','Breeder portal')}</p>
        <h4 className="mt-3 text-lg font-bold">{t('Moja hodowla','My kennel')} · Srebrny Las</h4>
        <div className="mt-4 rounded-lg border border-slate-200 p-3"><strong>{t('Miot A','Litter A')}</strong><p className="text-sm text-slate-600 mt-1">{t('Owczarek niemiecki · 5 szczeniąt','German Shepherd · 5 puppies')}</p></div>
        <div className="mt-3 rounded-lg border border-slate-200 p-3"><strong>{t('Wydanie rodowodu','Pedigree issuance')}</strong><p className="text-sm text-slate-600">Ares Srebrny Las</p><p className="mt-2 text-sm font-semibold" aria-live="polite">{step<2?t('Przygotowanie wniosku','Preparing request'):step===2?t('Oczekuje','Pending'):t('Zatwierdzone','Approved')}</p></div>
      </section>
      <section className="rounded-xl bg-white border border-slate-200 p-4 min-w-0">
        <p className="text-xs font-bold uppercase text-slate-500">{t('Panel biura','Office panel')}</p>
        <h4 className="mt-3 text-lg font-bold">{step<2?t('Wnioski hodowców','Breeder requests'):step===2?t('Weryfikacja danych','Review records'):t('Rodowody','Pedigrees')}</h4>
        {step<2?<p className="mt-4 text-sm text-slate-600">{t('Wniosek pojawi się po złożeniu przez hodowcę.','The request appears after submission.')}</p>:<>
        <p className="mt-3 text-sm">{t('Dane zwierzęcia i powiązania w rejestrze','Animal record and registry relationships')}</p>
        <div className="mt-3 grid grid-cols-2 gap-2">{(['father','mother'] as const).map(k=><button type="button" aria-pressed={ancestor===k} key={k} onClick={()=>setAncestor(k)} className={'rounded-lg border p-2 text-left text-xs '+(ancestor===k?'border-[#1e3a6e] bg-blue-50':'border-slate-200')}><strong>{k==='father'?t('Ojciec','Father'):t('Matka','Mother')}</strong><span className="block mt-1">{k==='father'?'Rex':'Luna'}</span></button>)}</div>
        <div className="mt-2 rounded-lg bg-slate-50 p-3 text-xs"><p>{ancestor==='father'?'Rex':'Luna'} · DEMO/PKR/{ancestor==='father'?'002':'003'}</p><p className="mt-1 text-slate-600">{t('Powiązany z kartoteką · dane przykładowe','Linked registry record · sample data')}</p></div>
        {step===4&&<p className="mt-3 flex items-center gap-2 text-sm font-semibold text-emerald-700"><Check className="h-4 w-4"/>{t('Dokument wystawiony w symulacji','Document issued in simulation')}</p>}
        </>}
      </section>
    </div>
    {step<4?<button type="button" onClick={()=>{setStep(step+1);if(step===3)trackAssociation('workflow_completed',{locale,module:'pedigree_request'});}} className="mt-4 w-full sm:w-auto flex justify-center items-center gap-2 rounded-lg bg-[#1e3a6e] text-white px-4 py-3 text-sm font-semibold">{action[step]}<ArrowRight className="h-4 w-4"/></button>:<p className="mt-4 text-sm text-slate-700">{t('Biuro zachowuje kontrolę nad wystawieniem dokumentu. Hodowca widzi status wniosku.','The office retains control of issuance. The breeder can check request status.')}</p>}
    <p className="mt-3 text-xs text-slate-600">{t('Schemat edukacyjny, nie rzeczywisty formularz ani dokument.','Educational simulation, not an actual form or issued document.')}</p>
  </div>;
}
