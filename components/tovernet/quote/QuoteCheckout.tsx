'use client';

// Final step of a personal offer: buyer details, then the first payment in Stripe's Payment
// Element (BLIK or card). The server prices the selection again and refuses any difference;
// see ksiegai public-api domains/tovernet/quote.actions.ts. Staff is notified when it is paid.

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Check, Copy, Landmark, Lock, ShieldCheck } from 'lucide-react';
import { functionAction } from '@/lib/tovernet/api';
import { money } from '@/lib/tovernet/money';
import { track } from '@/lib/tovernet/analytics';
import PayModal, { type ConfirmResult } from '@/components/tovernet/pay/PayModal';
import { paymentMessage } from '@/components/tovernet/pay/PaymentForm';
import type { BuyerType, QuoteDefinition, QuotePrice, QuoteSelection } from '@/lib/tovernet/quotes/pricing';
import { CHECKOUT_COPY, type CheckoutVoice } from '@/lib/tovernet/quotes/copy';
import s from './quote.module.css';

/** Same checksum as the server (quote-buyer.ts). */
const validNip = (nip: string) =>
  /^\d{10}$/.test(nip) && [6, 5, 7, 2, 3, 4, 5, 6, 7].reduce((sum, w, i) => sum + w * Number(nip[i]), 0) % 11 === Number(nip[9]);

type Form = { name: string; phone: string; street: string; postalCode: string; city: string; company: string; nip: string; offer: boolean; earlyStart: boolean };
const EMPTY: Form = { name: '', phone: '', street: '', postalCode: '', city: '', company: '', nip: '', offer: false, earlyStart: false };
const formKey = (def: QuoteDefinition) => `tv-quote-buyer:${def.id}`;

type Transfer = { reference: string; amount_minor: number; recipient: string; recipient_address: string; account: string; bank: string | null };
/** Polish NRB in the usual groups: 12 3456 7890 1234 5678 9012 3456. */
const nrb = (a: string) => `${a.slice(0, 2)} ${a.slice(2).replace(/(.{4})/g, '$1 ').trim()}`;

type Props = {
  /** Form of address; 'ty' for offers without content (first design). */
  voice?: CheckoutVoice;
  def: QuoteDefinition;
  slug: string;
  sel: QuoteSelection;
  price: QuotePrice;
  email: string;
  accessToken: () => Promise<string | null>;
  props: Record<string, unknown>;
  onBuyerType: (t: BuyerType) => void;
  onBack: () => void;
  onPaid: () => void;
};

export default function QuoteCheckout({ voice = 'ty', def, slug, sel, price, email, accessToken, props, onBuyerType, onBack, onPaid }: Props) {
  const t = CHECKOUT_COPY[voice];
  const errorText = (e: unknown) => t.errors[e instanceof Error ? e.message : ''] ?? t.errors.fallback;
  const [f, setF] = useState<Form>(EMPTY);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [pay, setPay] = useState<{ orderId: string; clientSecret: string } | null>(null);
  const [method, setMethod] = useState<'stripe' | 'transfer' | null>(null);
  const [transfer, setTransfer] = useState<{ orderId: string; details: Transfer } | null>(null);
  const [declared, setDeclared] = useState(false);
  const [declaring, setDeclaring] = useState(false);
  const [copied, setCopied] = useState('');
  const paid = useRef(false);
  const top = useRef<HTMLDivElement>(null);
  const business = sel.buyerType === 'business';
  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((x) => ({ ...x, [k]: v }));

  const [prefilled, setPrefilled] = useState(false);
  useEffect(() => {
    top.current?.scrollIntoView({ block: 'start' });
    try {
      const saved = window.localStorage.getItem(formKey(def));
      if (saved) setF({ ...EMPTY, ...JSON.parse(saved), offer: false, earlyStart: false });
    } catch { /* fine */ }
    // Details staff stored for this recipient (server only, never in the page bundle): fill empty fields.
    let cancelled = false;
    void (async () => {
      try {
        const r = await functionAction<{ prefill: Partial<Record<'name' | 'phone' | 'street' | 'postalCode' | 'city' | 'company' | 'nip', string>> | null }>(
          'tovernetQuote.prefill', { slug }, (await accessToken()) ?? undefined);
        if (cancelled || !r.prefill) return;
        const p = r.prefill;
        setF((cur) => {
          const next = { ...cur };
          (['name', 'phone', 'street', 'postalCode', 'city', 'company', 'nip'] as const).forEach((k) => { if (!next[k].trim() && p[k]) next[k] = p[k]!; });
          return next;
        });
        setPrefilled(true);
        track('quote_checkout_prefilled', props);
      } catch { /* optional */ }
    })();
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [def, slug]);
  useEffect(() => {
    // Remember typed details on this device only (not consents).
    try { window.localStorage.setItem(formKey(def), JSON.stringify({ ...f, offer: undefined, earlyStart: undefined })); } catch { /* fine */ }
  }, [def, f]);

  const nip = f.nip.replace(/[\s-]/g, '');
  const postalOk = /^\d{2}-\d{3}$/.test(f.postalCode.trim());
  const ready = method !== null && f.name.trim().length >= 3 && f.street.trim() && postalOk && f.city.trim() && f.offer
    && (!business || (f.company.trim() && validNip(nip)));
  const first = price.payments[0];
  const later = price.payments.slice(1);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ready || busy) return;
    setBusy(true); setError('');
    track('quote_checkout_submitted', props);
    try {
      const res = await functionAction<{ orderId: string; clientSecret?: string; transfer?: Transfer }>('tovernetQuote.checkout', {
        slug,
        channel: method,
        version: def.version,
        selection: sel,
        expectedFirstMinor: first.amountMinor,
        expectedTotalMinor: price.totalMinor,
        buyer: { name: f.name, phone: f.phone, street: f.street, postalCode: f.postalCode.trim(), city: f.city, company: f.company, nip },
        consents: { offer: f.offer, earlyStart: !business && f.earlyStart },
      }, (await accessToken()) ?? undefined);
      try { window.sessionStorage.setItem(`tv-quote-order:${def.id}`, res.orderId); } catch { /* fine */ }
      if (res.transfer) {
        setTransfer({ orderId: res.orderId, details: res.transfer });
        track('quote_transfer_shown', { ...props, amount_minor: first.amountMinor });
        top.current?.scrollIntoView({ block: 'start' });
      } else if (res.clientSecret) {
        setPay({ orderId: res.orderId, clientSecret: res.clientSecret });
        track('quote_payment_opened', { ...props, amount_minor: first.amountMinor });
      }
    } catch (err) {
      setError(errorText(err));
      track('quote_checkout_error', { ...props, code: err instanceof Error ? err.message : 'unknown' });
    } finally {
      setBusy(false);
    }
  };

  const confirm = async (intentId: string): Promise<ConfirmResult> => {
    if (!pay) return { status: 'failed', message: paymentMessage(null) };
    try {
      const r = await functionAction<{ paymentStatus: string; status: string; error: string | null }>('tovernetQuote.confirm',
        { orderId: pay.orderId, paymentIntentId: intentId }, (await accessToken()) ?? undefined);
      if (r.status === 'paid') {
        track('quote_payment_succeeded', { ...props, amount_minor: first.amountMinor }, { beforeNavigation: true });
        paid.current = true; // the page switches to its paid view when the dialog closes
        return { status: 'paid' };
      }
      if (r.paymentStatus === 'processing' || r.paymentStatus === 'succeeded') return { status: 'pending' };
      track('quote_payment_failed', { ...props, code: r.error });
      return { status: 'failed', message: paymentMessage(r.error) };
    } catch {
      // The webhook settles it anyway; tell the buyer not to pay twice.
      return { status: 'pending' };
    }
  };

  const copy = async (key: string, value: string) => {
    try { await navigator.clipboard.writeText(value); setCopied(key); window.setTimeout(() => setCopied(''), 1800); } catch { /* fine */ }
    track('quote_transfer_copied', { ...props, field: key });
  };
  const declare = async () => {
    if (!transfer || declaring) return;
    setDeclaring(true); setError('');
    try {
      await functionAction('tovernetQuote.transferDeclare', { orderId: transfer.orderId }, (await accessToken()) ?? undefined);
      setDeclared(true);
      track('quote_transfer_declared', { ...props, amount_minor: first.amountMinor }, { beforeNavigation: true });
    } catch (err) {
      setError(errorText(err));
      track('quote_checkout_error', { ...props, code: err instanceof Error ? err.message : 'unknown', step: 'transfer_declare' });
    } finally {
      setDeclaring(false);
    }
  };

  if (transfer) {
    const d = transfer.details;
    const proof = `mailto:contact@tovernet.online?subject=${encodeURIComponent(`Potwierdzenie przelewu ${d.reference}`)}&body=${encodeURIComponent(`Dzień dobry,\n\nw załączniku potwierdzenie przelewu ${money(d.amount_minor)} za stronę dla hodowli ${def.customer.kennel} (tytuł: ${d.reference}).\n\n${f.name}`)}`;
    const rows: [string, string, string][] = [
      ['amount', t.transfer.rows.amount, money(d.amount_minor)],
      ['recipient', t.transfer.rows.recipient, d.recipient],
      ['account', t.transfer.rows.account, nrb(d.account)],
      ['reference', t.transfer.rows.reference, d.reference],
    ];
    return (
      <div ref={top} className={s.checkout}>
        {!declared && <button type="button" className={s.back} onClick={() => setTransfer(null)}><ArrowLeft size={16} aria-hidden /> {t.backShort}</button>}
        <p className={s.kicker}>{t.kicker(def.customer.kennel)}</p>
        {declared ? (
          <section className={`${s.step} ${s.done}`}>
            <h1 className={s.h1}>{t.transfer.doneTitle}</h1>
            <p className={s.body}>{t.transfer.done(email)}</p>
            <p className={s.body}>{t.transfer.faster}</p>
            <a className={s.cta} href={proof} onClick={() => track('quote_transfer_proof_clicked', props)}>{t.transfer.proof}</a>
            <p className={s.sumSmall}>{t.transfer.proofAlt(d.reference)}</p>
          </section>
        ) : (
          <>
            <h1 className={s.h1}>{t.transfer.title}</h1>
            <p className={s.body}>{t.transfer.lead(money(d.amount_minor), money(price.totalMinor))}</p>
            <dl className={s.transfer}>
              {rows.map(([k, label, value]) => (
                <div key={k}>
                  <dt>{label}</dt>
                  <dd><span>{value}</span>
                    {k !== 'recipient' && (
                      <button type="button" onClick={() => void copy(k, k === 'account' ? d.account : k === 'amount' ? (d.amount_minor / 100).toFixed(2).replace('.', ',') : value)}
                        aria-label={t.transfer.copy(label)}>{copied === k ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}</button>
                    )}
                  </dd>
                </div>
              ))}
              <div><dt>{t.transfer.rows.address}</dt><dd><span>{d.recipient_address}</span></dd></div>
            </dl>
            <p className={s.sumSmall}>{t.transfer.important(d.reference)}</p>
            {error && <p className={s.err} role="alert">{error}</p>}
            <button type="button" className={s.cta} onClick={() => void declare()} disabled={declaring}>
              <Landmark size={16} aria-hidden style={{ marginRight: 8 }} />{declaring ? t.transfer.declaring : t.transfer.declare}
            </button>
          </>
        )}
      </div>
    );
  }

  return (
    <div ref={top} className={s.checkout}>
      <button type="button" className={s.back} onClick={onBack}><ArrowLeft size={16} aria-hidden /> {t.back}</button>
      <p className={s.kicker}>{t.kicker(def.customer.kennel)}</p>
      <h1 className={s.h1}>{t.title}</h1>
      <p className={s.body}>{t.lead}</p>

      <div className={s.coLayout}>
        <form className={s.coForm} onSubmit={submit} noValidate>
          <div className={s.seg} role="radiogroup" aria-label={t.buyerAria}>
            {(['consumer', 'business'] as BuyerType[]).map((k) => (
              <button key={k} type="button" role="radio" aria-checked={sel.buyerType === k} onClick={() => onBuyerType(k)}>{t.buyerTypes[k]}</button>
            ))}
          </div>
          {sel.payment === 'instalments' && (
            <p className={s.sumSmall}>{t.instalmentNote(business, money(def.instalments.consumerFirstMinor))}</p>
          )}

          <p className={s.signedAs}>{t.signedAs} <b>{email}</b></p>
          {prefilled && <p className={s.sumSmall}>{t.prefilled}</p>}

          <div className={s.form}>
            {business && (
              <>
                <label className={s.wide}>{t.fields.company}<input value={f.company} onChange={(e) => set('company', e.target.value)} autoComplete="organization" /></label>
                <label>{t.fields.nip}<input value={f.nip} onChange={(e) => set('nip', e.target.value)} inputMode="numeric" aria-invalid={nip.length > 0 && !validNip(nip)} />
                  {nip.length >= 10 && !validNip(nip) && <small className={s.err}>{t.fields.nipBad}</small>}</label>
              </>
            )}
            <label className={business ? '' : s.wide}>{t.fields.name}<input value={f.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" /></label>
            <label>{t.fields.phone} <small>{t.fields.optional}</small><input type="tel" value={f.phone} onChange={(e) => set('phone', e.target.value)} autoComplete="tel" /></label>
            <label className={s.wide}>{t.fields.street}<input value={f.street} onChange={(e) => set('street', e.target.value)} autoComplete="street-address" /></label>
            <label>{t.fields.postalCode}<input value={f.postalCode} onChange={(e) => set('postalCode', e.target.value)} autoComplete="postal-code" placeholder="00-000" inputMode="numeric"
              aria-invalid={f.postalCode.length >= 6 && !postalOk} /></label>
            <label>{t.fields.city}<input value={f.city} onChange={(e) => set('city', e.target.value)} autoComplete="address-level2" /></label>

            <label className={`${s.wide} ${s.check}`}>
              <input type="checkbox" checked={f.offer} onChange={(e) => set('offer', e.target.checked)} />
              <span>{t.consent(money(price.totalMinor))}</span>
            </label>
            {!business && (
              <>
                <label className={`${s.wide} ${s.check}`}>
                  <input type="checkbox" checked={f.earlyStart} onChange={(e) => set('earlyStart', e.target.checked)} />
                  <span>{t.earlyStart} <small>{t.fields.optional}</small></span>
                </label>
                <p className={`${s.wide} ${s.sumSmall}`}>{t.withdrawal}</p>
              </>
            )}
          </div>

          <h2 className={s.h3}>{t.methodTitle(money(first.amountMinor))}</h2>
          <div className={s.payGrid2} role="radiogroup" aria-label={t.methodAria}>
            {(['stripe', 'transfer'] as const).map((k) => [k, ...t.methods[k]] as const).map(([k, label, hint]) => (
              <button key={k} type="button" role="radio" aria-checked={method === k}
                onClick={() => { setMethod(k); track('quote_payment_channel_selected', { ...props, channel: k }); }}
                className={`${s.card} ${s.payCard} ${method === k ? s.cardOn : ''}`}>
                <span className={s.cardHead}><b>{label}</b><span className={`${s.radio} ${method === k ? s.radioOn : ''}`} aria-hidden><Check size={14} /></span></span>
                <span className={s.raty}>{hint}</span>
              </button>
            ))}
          </div>
          {error && <p className={s.err} role="alert">{error}</p>}
          <button type="submit" className={s.cta} disabled={!ready || busy}>
            {method === 'transfer' ? <Landmark size={16} aria-hidden style={{ marginRight: 8 }} /> : <Lock size={16} aria-hidden style={{ marginRight: 8 }} />}
            {busy ? t.preparing : method === 'transfer' ? t.submitTransfer(money(first.amountMinor)) : t.submitStripe(money(first.amountMinor))}
          </button>
          <p className={s.sumSmall} style={{ textAlign: 'center' }}>{method === 'transfer' ? t.submitHintTransfer : t.submitHintStripe}</p>
        </form>

        <aside className={s.coSummary} aria-label={t.summaryAria}>
          <h2 className={s.sumH}>{t.summaryWebsite}</h2>
          <ul className={s.lines}>{price.lines.map((l) => <li key={l.key}><span>{l.label}</span><span>{money(l.amountMinor)}</span></li>)}</ul>
          <p className={s.sumRow}><span>{t.summaryTotal}</span><b>{money(price.totalMinor)}</b></p>
          <h2 className={s.sumH}>{t.summaryNow}</h2>
          <p className={s.sumRow}><span>{t.paymentOf(price.payments.length)}</span><b className={s.big}>{money(first.amountMinor)}</b></p>
          {later.length > 0 && <p className={s.sumSmall}>{t.summaryLater(later.length, money(later[0].amountMinor), later[0].when)}</p>}
          <h2 className={s.sumH}>{t.summaryAfter}</h2>
          <p className={s.sumRow}><span>{t.summaryPlan(price.plan.name)}</span><b>{money(price.plan.monthlyMinor)}/mies.</b></p>
          <p className={s.sumSmall}>{t.summaryPlanNote}</p>
          <p className={s.coGuarantee}><ShieldCheck size={18} aria-hidden /> {t.summaryGuarantee}</p>
        </aside>
      </div>

      <PayModal
        open={pay !== null}
        onClose={() => { setPay(null); if (paid.current) onPaid(); }}
        kicker={def.customer.kennel}
        title={t.paymentOf(price.payments.length)}
        todayAmount={money(first.amountMinor)}
        lines={price.lines.map((l) => ({ label: l.label, amount: money(l.amountMinor) }))}
        future={later.length > 0 ? <p>{t.modal.future(money(price.totalMinor))}</p> : undefined}
        note={t.modal.note}
        clientSecret={pay?.clientSecret ?? null}
        submitLabel={t.modal.pay(money(first.amountMinor))}
        returnUrl={typeof window !== 'undefined' ? `${window.location.origin}/oferta-dla/${slug}/?platnosc=${pay?.orderId ?? ''}` : ''}
        confirm={confirm}
        onMethod={(type) => track('quote_payment_method_selected', { ...props, method: type })}
        email={email}
        success={{
          title: t.modal.successTitle,
          text: t.modal.success(email),
          action: { label: t.modal.done, onClick: () => { setPay(null); onPaid(); } },
        }}
      />
    </div>
  );
}
