'use client';
import { useState } from 'react';
import { BookOpen, Users, FileCheck, Receipt } from 'lucide-react';

const views = [
  { title: 'Stamboek', icon: BookOpen, heading: 'Dierenregister', columns: ['Dier', 'Ras', 'Status'], rows: [['Noor van de Linden', 'Brits korthaar', 'Geregistreerd'], ['Milo van de Linden', 'Brits korthaar', 'Geregistreerd'], ['Fenna', 'Maine Coon', 'In behandeling']] },
  { title: 'Leden', icon: Users, heading: 'Leden en fokkers', columns: ['Fokkerij', 'Rol', 'Status'], rows: [['Cattery De Linden', 'Fokker', 'Actief'], ['Cattery Noord', 'Fokker', 'Actief'], ['Kennel De Duinen', 'Lid', 'Actief']] },
  { title: 'Aanvragen', icon: FileCheck, heading: 'Nest- en documentaanvragen', columns: ['Aanvraag', 'Fokkerij', 'Status'], rows: [['Stamboom · Noor', 'De Linden', 'Te beoordelen'], ['Nestregistratie', 'Cattery Noord', 'Ontvangen'], ['Eigendomsoverdracht', 'De Duinen', 'Afgerond']] },
  { title: 'Financiën', icon: Receipt, heading: 'Contributies en documentkosten', columns: ['Omschrijving', 'Bedrag', 'Status'], rows: [['Jaarcontributie', '€ 35,00', 'Betaald'], ['Stamboomaanvraag', '€ 15,00', 'Openstaand'], ['Nestregistratie', '€ 20,00', 'Betaald']] },
];
export default function DutchRegistryDemo() {
  const [active, setActive] = useState(0);
  const view = views[active];
  return <div className="rounded-2xl overflow-hidden border border-white/15 bg-slate-950/90 shadow-2xl">
    <div className="flex items-center justify-between border-b border-white/10 px-4 py-4 sm:px-6"><span className="font-semibold text-white">Tovernet · Verenigingsportaal</span><span className="text-xs text-cyan-300">DEMO</span></div>
    <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-white/10 gap-2 p-3" role="group" aria-label="Demonstratieonderdelen">
      {views.map((v,i)=>{const Icon=v.icon;return <button key={v.title} type="button" aria-pressed={i===active} onClick={()=>setActive(i)} className={'flex items-center justify-center gap-2 rounded-lg p-3 text-sm transition-colors '+(i===active?'bg-blue-500/20 text-blue-200':'text-slate-400 hover:bg-white/5')}><Icon size={16}/>{v.title}</button>})}
    </div>
    <div className="p-4 sm:p-6"><h3 className="mb-4 text-xl font-bold text-white">{view.heading}</h3>
      <div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr>{view.columns.map(c=><th key={c} className="p-3 text-slate-400 font-medium whitespace-nowrap">{c}</th>)}</tr></thead><tbody>{view.rows.map((r,i)=><tr key={i} className="border-t border-white/10">{r.map((v,j)=><td key={j} className="p-3 text-slate-200 whitespace-nowrap">{v}</td>)}</tr>)}</tbody></table></div>
    </div>
    <p className="border-t border-white/10 p-4 text-xs text-slate-400">Interactieve conceptdemonstratie met fictieve gegevens en bedragen. Geen live register of betaling.</p>
  </div>;
}
