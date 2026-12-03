'use client';
import { useState } from 'react';
import { PawPrint, Check, Globe2, Smartphone, Monitor, LayoutDashboard } from 'lucide-react';

const options=['Beschikbaar','Gereserveerd','Heeft een thuis'] as const;
const speciesData={
 hond:{label:'Kennel',name:'Kennel De Duinen',breed:'Golden retriever',animal:'Puppy Noor',litter:'Nest voorjaar',young:'Puppies',emoji:'🐶'},
 kat:{label:'Cattery',name:'Cattery De Linden',breed:'Brits korthaar',animal:'Kitten Noor',litter:'Nest voorjaar',young:'Kittens',emoji:'🐱'}
};
export default function DutchWebsiteDemo(){
 const [species,setSpecies]=useState<'hond'|'kat'>('hond');
 const [status,setStatus]=useState<(typeof options)[number]>('Beschikbaar');
 const [view,setView]=useState<'desktop'|'mobile'>('desktop');
 const [published,setPublished]=useState(false);
 const d=speciesData[species];
 const choose=(s:'hond'|'kat')=>{setSpecies(s);setStatus('Beschikbaar');setPublished(false)};
 return <div className="rounded-3xl border border-[#d9e3da] bg-white p-4 sm:p-6 shadow-sm">
  <div className="flex flex-wrap items-center justify-between gap-3 mb-5"><div><p className="text-xs font-semibold tracking-widest uppercase text-[#59766a]">Interactieve demonstratie</p><p className="font-semibold text-lg mt-1">Van beheer naar website</p></div><div className="flex gap-1 rounded-full bg-[#eef3ed] p-1" role="group" aria-label="Type fokkerij">{(['hond','kat'] as const).map(s=><button type="button" aria-pressed={species===s} key={s} onClick={()=>choose(s)} className={'px-4 py-2 rounded-full text-sm font-medium '+(species===s?'bg-white shadow-sm text-[#173c2e]':'text-[#58675c]')}>{s==='hond'?'Kennel':'Cattery'}</button>)}</div></div>
  <div className="grid lg:grid-cols-2 gap-4">
   <div className="rounded-2xl border border-[#d9e3da] bg-[#f7f9f5] p-4"><div className="flex items-center gap-2 font-semibold text-sm"><LayoutDashboard size={17}/> Beheerpaneel</div><div className="mt-4 rounded-xl border border-[#d9e3da] bg-white p-4"><p className="text-xs text-[#59766a]">{d.litter} · {d.breed}</p><p className="mt-1 font-semibold">{d.animal}</p><p className="mt-4 text-sm font-medium">Wijzig de status</p><div className="mt-2 flex flex-wrap gap-2" role="group" aria-label="Status">{options.map(o=><button type="button" aria-pressed={status===o} key={o} onClick={()=>{setStatus(o);setPublished(true)}} className={'text-xs px-3 py-2 rounded-lg border '+(status===o?'border-[#24634d] bg-[#e6f3e8] text-[#174d35] font-semibold':'border-[#d9e3da] text-[#58675c]')}>{o}</button>)}</div><p className="mt-4 text-xs text-[#36634c] flex items-center gap-2" aria-live="polite"><Check size={14}/>{published?'Voorbeeldwebsite bijgewerkt':'Voorbeeldgegevens geladen'}</p></div><p className="text-xs mt-4 text-[#58675c]">Pas de status aan en bekijk direct het resultaat op de voorbeeldwebsite.</p></div>
   <div className="rounded-2xl border border-[#d9e3da] bg-[#eef3ed] p-3 sm:p-4"><div className="flex items-center justify-between mb-3"><span className="flex items-center gap-2 font-semibold text-sm"><Globe2 size={17}/> Website</span><div className="flex gap-1" role="group" aria-label="Schermformaat"><button type="button" aria-label="Desktop" aria-pressed={view==='desktop'} onClick={()=>setView('desktop')} className={'p-2 rounded-lg '+(view==='desktop'?'bg-white shadow-sm':'')}><Monitor size={16}/></button><button type="button" aria-label="Mobiel" aria-pressed={view==='mobile'} onClick={()=>setView('mobile')} className={'p-2 rounded-lg '+(view==='mobile'?'bg-white shadow-sm':'')}><Smartphone size={16}/></button></div></div><div className={'mx-auto bg-white rounded-xl border border-[#d9e3da] overflow-hidden transition-all duration-300 '+(view==='mobile'?'max-w-[200px]':'max-w-full')}><div className="bg-[#173c2e] text-white text-center px-3 py-5"><PawPrint size={22} className="mx-auto mb-2"/><p className="font-serif font-semibold">{d.name}</p><p className="text-xs mt-1 text-white/75">{d.breed}</p></div><div className="p-3"><p className="font-semibold text-sm">{d.young}</p><div className="flex flex-wrap items-center gap-3 mt-3"><span aria-hidden className="text-2xl bg-[#eef3ed] rounded-lg p-2">{d.emoji}</span><div className="min-w-0"><p className="text-sm font-semibold">{d.animal}</p><p className={'text-xs mt-1 '+(status==='Beschikbaar'?'text-green-700':'text-slate-600')}>{status}</p></div></div></div></div></div>
  </div><p className="mt-4 text-xs text-[#58675c]">Fictieve gegevens. Dit is een interactieve productillustratie; functies en taal van het uiteindelijke paneel hangen af van uw gekozen pakket.</p>
 </div>
}
