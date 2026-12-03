'use client';
import { useState } from 'react';
import dynamic from 'next/dynamic';
import { LayoutDashboard, PawPrint, Users, FileText, Wallet, ArrowRight, Check, RotateCcw } from 'lucide-react';
import AssociationPanelDemo from '@/components/PokPanelDemo';
import { trackAssociation } from './demo-analytics';

const Payments = dynamic(()=>import('./AssociationPaymentsDemo'),{loading:()=> <p className="p-8 text-slate-300">Loading…</p>});
const Workflow = dynamic(()=>import('./RequestJourney'),{loading:()=> <p className="p-8 text-slate-300">Loading…</p>});

export default function ProductExplorer({locale}:{locale:'pl'|'en'}) {
  const t=(a:string,b:string)=>locale==='pl'?a:b;
  const tabs=[
    {key:'office',label:t('Panel biura','Office'),icon:LayoutDashboard},
    {key:'breeder',label:t('Panel hodowcy','Breeder'),icon:Users},
    {key:'registry',label:t('Rejestr zwierząt','Registry'),icon:PawPrint},
    {key:'documents',label:t('Dokumenty i rodowody','Documents'),icon:FileText},
    {key:'finance',label:t('Finanse i płatności','Finance'),icon:Wallet}
  ] as const;
  const [active,setActive]=useState<typeof tabs[number]['key']>('office');
  const [opened,setOpened]=useState(false);
  const select=(key:typeof active)=>{setActive(key);if(!opened){setOpened(true);trackAssociation('demo_opened',{locale});}trackAssociation('module_explored',{locale,module:key});};
  return <div className="min-w-0 rounded-2xl bg-slate-950 border border-slate-700/80 shadow-2xl shadow-black/30 overflow-hidden" data-agent-exclude data-ph-no-capture>
    <div className="flex flex-wrap gap-1 p-2 sm:p-3 border-b border-slate-800" role="group" aria-label={t('Moduły demonstracji','Demo modules')}>
      {tabs.map(({key,label,icon:Icon})=><button key={key} type="button" aria-pressed={active===key} onClick={()=>select(key)} className={'min-h-11 flex-1 basis-auto flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs sm:text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400 '+(active===key?'bg-white text-slate-950':'text-slate-300 hover:bg-slate-800')}><Icon className="h-4 w-4 shrink-0"/>{label}</button>)}
    </div>
    <div className="p-1 sm:p-3 motion-safe:animate-[zwiazki-enter_.22s_ease-out]" key={active}>
      {active==='office'||active==='registry'?<AssociationPanelDemo initialPage={active==='registry'?'psy':'start'}/>:active==='finance'?<Payments locale={locale}/>:<Workflow locale={locale} initialStep={active==='documents'?2:0}/>}
    </div>
    <p className="px-4 pb-4 text-xs text-slate-400">{t('Interaktywna symulacja na danych przykładowych. Nie zapisuje danych w systemie związku.','Interactive sample-data simulation. Nothing is written to the association system.')}</p>
    <style>{'@keyframes zwiazki-enter {from{opacity:.5;transform:translateY(4px)}to{opacity:1;transform:translateY(0)}}'}</style>
  </div>;
}
