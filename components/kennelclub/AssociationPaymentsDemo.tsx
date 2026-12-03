'use client';

import { useState } from 'react';
import { trackAssociation } from './demo-analytics';
import { ArrowRight, Check, CreditCard, Link2, Lock, Receipt, RotateCcw, Wallet } from 'lucide-react';

// Public, offline adaptation of packages/office/src/features/payments/finance/views.tsx,
// ChargeDetail.tsx and pages/PublicPayPage.tsx in the Tovernet association engine.
// No Stripe elements, account credentials, payment tokens or network requests.
type Stage = 'office' | 'checkout' | 'paid';
type Method = 'BLIK' | 'card';

export default function AssociationPaymentsDemo({ locale }: { locale: 'pl' | 'en' }) {
  const pl = locale === 'pl';
  const t = (a: string, b: string) => pl ? a : b;
  const [stage, setStage] = useState<Stage>('office');
  const [linked, setLinked] = useState(false);
  const [method, setMethod] = useState<Method>('BLIK');
  const paid = stage === 'paid';
  const money = (v: number) => new Intl.NumberFormat(pl ? 'pl-PL' : 'en-GB', { style: 'currency', currency: 'PLN' }).format(v);
  const reset = () => { setStage('office'); setLinked(false); setMethod('BLIK'); };
  const button = 'inline-flex items-center justify-center gap-2 rounded-lg bg-[#1e3a6e] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#244b8d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600';
  const outline = 'inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100';
  return (
    <div className="rounded-2xl overflow-hidden border border-white/10 bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-white/5 px-4 py-3">
        <span className="flex items-center gap-2 text-sm font-semibold text-white"><Wallet className="h-4 w-4 text-emerald-400" /> Tovernet Związki · KsięgaI Pay</span>
        <span className="text-xs text-slate-300">{t('Interaktywne demo · bez prawdziwych płatności', 'Interactive demo · no real payments')}</span>
      </div>
      <div className="bg-[#f0f2f4] text-slate-900 p-3 sm:p-5">
        <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
          <div className="flex gap-2 flex-wrap" aria-label={t('Etapy demonstracji','Demo stages')}>
            {(['office','checkout','paid'] as const).map((s, i) => <span key={s} aria-current={stage === s ? 'step' : undefined} className={'rounded-full px-3 py-1.5 text-xs font-semibold ' + (stage === s ? 'bg-[#1e3a6e] text-white' : 'bg-white text-slate-500')}>{i+1}. {i===0?t('Biuro','Office'):i===1?t('Płatność','Checkout'):t('Rozliczenie','Reconciliation')}</span>)}
          </div>
          <button type="button" className={outline} onClick={reset}><RotateCcw className="h-3.5 w-3.5" />{t('Od nowa','Reset')}</button>
        </div>
        {stage !== 'checkout' ? (
          <div className="grid lg:grid-cols-[1.4fr_1fr] gap-4">
            <div className="space-y-4 min-w-0">
              <div className="flex items-center justify-between"><div><h3 className="text-xl font-bold">{t('Finanse','Finance')}</h3><p className="text-xs text-slate-500">{t('Opłaty, wpłaty i składki związku.','Club charges, payments and dues.')}</p></div><span className="text-xs font-semibold text-slate-500">{t('Przegląd','Overview')}</span></div>
              <div className="grid grid-cols-1 min-[400px]:grid-cols-3 gap-2">
                {[[t('Wpłynęło w grudniu','Received in December'),paid?2460:2400],[t('Do zapłaty','Due'),paid?240:300],[t('Po terminie','Overdue'),120]].map(([label, amount])=><div key={label} className="bg-white border border-slate-200 rounded-xl p-2.5 sm:p-3 min-w-0"><p className="text-xs text-slate-500">{label}</p><p className="font-bold text-sm sm:text-lg break-words tabular-nums mt-1">{money(Number(amount))}</p></div>)}
              </div>
              <section className="rounded-xl bg-white border border-slate-200 p-4">
                <h4 className="font-bold mb-3">{t('Ostatnie wpłaty','Recent payments')}</h4>
                {paid && <div role="status" className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3 mb-3"><div><p className="font-semibold text-sm">{t('Hodowca demo','Demo breeder')}</p><p className="text-xs text-slate-500">{t('Składka członkowska','Membership fee')} · {method === 'BLIK' ? 'BLIK' : t('Karta','Card')}</p></div><div className="text-right"><p className="font-bold">{money(60)}</p><p className="text-xs text-emerald-700 font-semibold">✓ {t('Zapłacone','Paid')}</p></div></div>}
                {[[t('Hodowca A','Breeder A'),t('Rodowód','Pedigree'),120],[t('Hodowca B','Breeder B'),t('Rejestracja miotu','Litter registration'),180]].map(([name,label,amount])=><div key={name} className="flex items-center justify-between gap-3 py-2 border-b border-slate-100 last:border-0"><div><p className="text-sm font-semibold">{name}</p><p className="text-xs text-slate-500">{label}</p></div><div className="text-right"><p className="text-sm font-semibold">{money(Number(amount))}</p><p className="text-xs text-emerald-700">✓ {t('Zapłacone','Paid')}</p></div></div>)}
              </section>
              <div className="rounded-xl bg-white border border-slate-200 p-4"><h4 className="font-bold mb-2">{t('Składki członkowskie','Membership dues')}</h4><p className="text-sm"><strong>{paid?41:40} / 52</strong> {t('osób ma ważną składkę','members have paid')}</p><div className="h-2.5 mt-3 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-[#1e3a6e] rounded-full" style={{width: ((paid?41:40)/52*100)+'%'}} /></div></div>
            </div>
            <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4 self-start">
              <div className="flex justify-between items-center gap-2"><h4 className="font-bold">{t('Szczegóły opłaty','Charge details')}</h4><span className={'text-xs font-semibold rounded-full px-2.5 py-1 '+(paid?'bg-emerald-50 text-emerald-800':'bg-amber-50 text-amber-800')}>{paid?'✓ '+t('Zapłacone','Paid'):t('Do zapłaty','Due')}</span></div>
              <div><p className="text-xs text-slate-500">{t('Osoba','Person')}</p><p className="font-semibold">{t('Hodowca demo','Demo breeder')}</p></div>
              <div className="flex justify-between border-y border-slate-100 py-3 gap-2 text-sm"><span>{t('Składka członkowska','Membership fee')}</span><strong>{money(60)}</strong></div>
              {paid ? <div className="space-y-3" aria-live="polite"><div className="rounded-lg bg-emerald-50 p-3 text-emerald-900 text-sm flex gap-2"><Check className="h-5 w-5 shrink-0" />{t('Płatność potwierdzona. Status opłaty i ostatnie wpłaty zostały zaktualizowane.','Payment confirmed. The charge status and recent payments have updated.')}</div><div className="rounded-lg border border-slate-200 p-3"><p className="flex items-center gap-2 font-semibold text-sm"><Receipt className="h-4 w-4 text-[#1e3a6e]" />{t('Dokument KsięgaI','KsięgaI document')}</p><p className="text-sm mt-2 font-mono">PW/DEMO/001</p><p className="text-xs text-slate-500 mt-1">{t('Przykładowy numer dokumentu · ewidencja opłaty','Sample document number · charge record')}</p></div><p className="text-xs text-slate-500">{t('Sposób: online','Method: online')} · {method==='BLIK'?'BLIK':t('karta','card')}</p></div>
              : linked ? <div className="space-y-3"><div className="rounded-lg border border-slate-200 bg-slate-50 p-3"><p className="font-semibold text-sm">{t('Link do zapłaty jest gotowy','Payment link is ready')}</p><p className="text-xs text-slate-500 mt-1">{t('Hodowca może zapłacić bez logowania.','The breeder can pay without logging in.')}</p></div><button type="button" onClick={()=>setStage('checkout')} className={button+' w-full'}>{t('Otwórz demo płatności','Open checkout demo')} <ArrowRight className="h-4 w-4" /></button></div>
              : <button type="button" onClick={()=>setLinked(true)} className={button+' w-full'}><Link2 className="h-4 w-4" />{t('Link do zapłaty online','Create online payment link')}</button>}
            </section>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto">
            <div className="flex gap-2 items-center mb-4"><div className="rounded-lg bg-[#1e3a6e] text-white font-bold p-2.5">TZ</div><div><h4 className="font-bold">{t('Twój związek','Your association')}</h4><p className="flex gap-1 items-center text-xs text-slate-500"><Lock className="h-3 w-3" />{t('Przykładowa strona płatności','Sample payment page')}</p></div></div>
            <div className="grid sm:grid-cols-2 rounded-xl bg-white border border-slate-200 overflow-hidden">
              <div className="bg-slate-50 p-5 space-y-5"><div><span className="text-xs font-semibold text-amber-800 bg-amber-100 px-2 py-1 rounded-full">{t('Do zapłaty','Due')}</span><h3 className="text-lg font-bold mt-4">{t('Opłata do zapłaty','Payment due')}</h3><p className="text-3xl font-bold mt-2">{money(60)}</p></div><div className="flex justify-between text-sm border-t border-slate-200 pt-4 gap-3"><span>{t('Składka członkowska','Membership fee')}</span><strong>{money(60)}</strong></div></div>
              <div className="p-5 space-y-4"><h3 className="font-bold text-lg">{t('Zapłać online','Pay online')}</h3><div className="grid grid-cols-2 gap-2">{(['BLIK','card'] as const).map(m=><button type="button" key={m} aria-pressed={method===m} onClick={()=>setMethod(m)} className={'flex items-center justify-center gap-2 border rounded-lg p-3 text-sm font-semibold '+(method===m?'border-[#1e3a6e] ring-1 ring-[#1e3a6e]':'border-slate-200')}>{m==='BLIK'?<span className="font-black">BLIK</span>:<><CreditCard className="h-4 w-4" />{t('Karta','Card')}</>}</button>)}</div><p className="text-sm text-slate-500">{t('W demonstracji nie podajesz kodu BLIK ani danych karty. Nie pobieramy pieniędzy.','The demo never asks for a BLIK code or card details. No money is charged.')}</p><button type="button" onClick={()=>{setStage('paid');trackAssociation('workflow_completed',{locale,module:'payments'});}} className={button+' w-full'}><Check className="h-4 w-4" />{t('Symuluj potwierdzenie płatności','Simulate payment confirmation')}</button><button type="button" onClick={()=>setStage('office')} className={outline+' w-full'}>{t('Wróć do biura','Back to office')}</button></div>
            </div><p className="mt-4 text-xs text-center text-slate-500">{t('W rzeczywistym systemie płatność obsługuje Stripe, a status potwierdza KsięgaI Pay.','In the real system Stripe processes the payment and KsięgaI Pay confirms its status.')}</p>
          </div>
        )}
      </div>
    </div>
  );
}
