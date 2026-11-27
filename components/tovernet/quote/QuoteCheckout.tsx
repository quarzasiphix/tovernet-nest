'use client';

// Final step of a personal offer: buyer details, then the first payment in Stripe's Payment
// Element (BLIK or card). The server prices the selection again and refuses any difference;
// see ksiegai public-api domains/tovernet/quote.actions.ts. Staff is notified when it is paid.

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Lock, ShieldCheck } from 'lucide-react';
import { functionAction } from '@/lib/tovernet/api';
import { money } from '@/lib/tovernet/money';
import { track } from '@/lib/tovernet/analytics';
import PayModal, { type ConfirmResult } from '@/components/tovernet/pay/PayModal';
import { paymentMessage } from '@/components/tovernet/pay/PaymentForm';
import type { BuyerType, QuoteDefinition, QuotePrice, QuoteSelection } from '@/lib/tovernet/quotes/pricing';
import s from './quote.module.css';

const ERRORS: Record<string, string> = {
  quote_changed: 'Oferta została zaktualizowana. Odśwież stronę i sprawdź wybór.',
  price_changed: 'Cena się zmieniła. Odśwież stronę i sprawdź wybór.',
  quote_unavailable: 'Ta oferta jest niedostępna dla tego konta. Otwórz ją z linku w e-mailu od nas.',
  quote_already_paid: 'Ta oferta jest już opłacona. Dziękujemy!',
  invalid_nip: 'Sprawdź NIP i nazwę firmy.',
  invalid_buyer: 'Uzupełnij imię i nazwisko oraz pełny adres (kod pocztowy w formacie 00-000).',
  terms_not_accepted: 'Zaznacz akceptację warunków oferty.',
  invalid_selection: 'Coś jest nie tak z wybraną konfiguracją. Odśwież stronę.',
  rate_limited: 'Za dużo prób w krótkim czasie. Spróbuj za kilka minut.',
  checkout_disabled: 'Płatności są chwilowo wyłączone. Napisz do nas, a dokończymy zamówienie inaczej.',
  'Not authenticated': 'Sesja wygasła. Otwórz ofertę ponownie z linku w e-mailu.',
};
const errorText = (e: unknown) => {
  const code = e instanceof Error ? e.message : '';
  return ERRORS[code] ?? 'Nie udało się przygotować płatności. Spróbuj ponownie albo napisz do nas.';
};

/** Same checksum as the server (quote-buyer.ts). */
const validNip = (nip: string) =>
  /^\d{10}$/.test(nip) && [6, 5, 7, 2, 3, 4, 5, 6, 7].reduce((sum, w, i) => sum + w * Number(nip[i]), 0) % 11 === Number(nip[9]);

type Form = { name: string; phone: string; street: string; postalCode: string; city: string; company: string; nip: string; offer: boolean; earlyStart: boolean };
const EMPTY: Form = { name: '', phone: '', street: '', postalCode: '', city: '', company: '', nip: '', offer: false, earlyStart: false };
const formKey = (def: QuoteDefinition) => `tv-quote-buyer:${def.id}`;

type Props = {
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

export default function QuoteCheckout({ def, slug, sel, price, email, accessToken, props, onBuyerType, onBack, onPaid }: Props) {
  const [f, setF] = useState<Form>(EMPTY);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [pay, setPay] = useState<{ orderId: string; clientSecret: string } | null>(null);
  const paid = useRef(false);
  const top = useRef<HTMLDivElement>(null);
  const business = sel.buyerType === 'business';
  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((x) => ({ ...x, [k]: v }));

  useEffect(() => {
    top.current?.scrollIntoView({ block: 'start' });
    try {
      const saved = window.localStorage.getItem(formKey(def));
      if (saved) setF({ ...EMPTY, ...JSON.parse(saved), offer: false, earlyStart: false });
    } catch { /* fine */ }
  }, [def]);
  useEffect(() => {
    // Remember typed details on this device only (not consents).
    try { window.localStorage.setItem(formKey(def), JSON.stringify({ ...f, offer: undefined, earlyStart: undefined })); } catch { /* fine */ }
  }, [def, f]);

  const nip = f.nip.replace(/[\s-]/g, '');
  const postalOk = /^\d{2}-\d{3}$/.test(f.postalCode.trim());
  const ready = f.name.trim().length >= 3 && f.street.trim() && postalOk && f.city.trim() && f.offer
    && (!business || (f.company.trim() && validNip(nip)));
  const first = price.payments[0];
  const later = price.payments.slice(1);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ready || busy) return;
    setBusy(true); setError('');
    track('quote_checkout_submitted', props);
    try {
      const res = await functionAction<{ orderId: string; clientSecret: string }>('tovernetQuote.checkout', {
        slug,
        version: def.version,
        selection: sel,
        expectedFirstMinor: first.amountMinor,
        expectedTotalMinor: price.totalMinor,
        buyer: { name: f.name, phone: f.phone, street: f.street, postalCode: f.postalCode.trim(), city: f.city, company: f.company, nip },
        consents: { offer: f.offer, earlyStart: !business && f.earlyStart },
      }, (await accessToken()) ?? undefined);
      try { window.sessionStorage.setItem(`tv-quote-order:${def.id}`, res.orderId); } catch { /* fine */ }
      setPay(res);
      track('quote_payment_opened', { ...props, amount_minor: first.amountMinor });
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

  return (
    <div ref={top} className={s.checkout}>
      <button type="button" className={s.back} onClick={onBack}><ArrowLeft size={16} aria-hidden /> Wróć do konfiguracji</button>
      <p className={s.kicker}>Zamówienie · {def.customer.kennel}</p>
      <h1 className={s.h1}>Ostatni krok: dane i pierwsza płatność</h1>
      <p className={s.body}>Po płatności od razu zaczynamy. W ciągu 1 dnia roboczego odezwiemy się, żeby ustalić materiały i termin pierwszego podglądu.</p>

      <div className={s.coLayout}>
        <form className={s.coForm} onSubmit={submit} noValidate>
          <div className={s.seg} role="radiogroup" aria-label="Kupuję jako">
            {([['consumer', 'Kupuję prywatnie'], ['business', 'Kupuję jako firma']] as [BuyerType, string][]).map(([k, label]) => (
              <button key={k} type="button" role="radio" aria-checked={sel.buyerType === k} onClick={() => onBuyerType(k)}>{label}</button>
            ))}
          </div>
          {sel.payment === 'instalments' && (
            <p className={s.sumSmall}>{business ? 'Firma: 10 równych płatności.' : `Prywatnie: ${money(def.instalments.consumerFirstMinor)} na start, potem 9 płatności.`} Pierwsza płatność obok się zaktualizowała.</p>
          )}

          <p className={s.signedAs}>Zamówienie dla konta <b>{email}</b></p>

          <div className={s.form}>
            {business && (
              <>
                <label className={s.wide}>Nazwa firmy<input value={f.company} onChange={(e) => set('company', e.target.value)} autoComplete="organization" /></label>
                <label>NIP<input value={f.nip} onChange={(e) => set('nip', e.target.value)} inputMode="numeric" aria-invalid={nip.length > 0 && !validNip(nip)} />
                  {nip.length >= 10 && !validNip(nip) && <small className={s.err}>Ten NIP się nie zgadza.</small>}</label>
              </>
            )}
            <label className={business ? '' : s.wide}>Imię i nazwisko<input value={f.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" /></label>
            <label>Telefon <small>(opcjonalnie)</small><input type="tel" value={f.phone} onChange={(e) => set('phone', e.target.value)} autoComplete="tel" /></label>
            <label className={s.wide}>Ulica i numer<input value={f.street} onChange={(e) => set('street', e.target.value)} autoComplete="street-address" /></label>
            <label>Kod pocztowy<input value={f.postalCode} onChange={(e) => set('postalCode', e.target.value)} autoComplete="postal-code" placeholder="00-000" inputMode="numeric"
              aria-invalid={f.postalCode.length >= 6 && !postalOk} /></label>
            <label>Miejscowość<input value={f.city} onChange={(e) => set('city', e.target.value)} autoComplete="address-level2" /></label>

            <label className={`${s.wide} ${s.check}`}>
              <input type="checkbox" checked={f.offer} onChange={(e) => set('offer', e.target.checked)} />
              <span>Zamawiam stronę w wybranej konfiguracji i akceptuję zakres, cenę ({money(price.totalMinor)}), harmonogram płatności oraz zasady Gwarancji zadowolenia z tej oferty.</span>
            </label>
            {!business && (
              <>
                <label className={`${s.wide} ${s.check}`}>
                  <input type="checkbox" checked={f.earlyStart} onChange={(e) => set('earlyStart', e.target.checked)} />
                  <span>Proszę o rozpoczęcie prac od razu, przed upływem 14 dni na odstąpienie od umowy. <small>(opcjonalnie)</small></span>
                </label>
                <p className={`${s.wide} ${s.sumSmall}`}>Kupując prywatnie, możesz odstąpić od umowy w ciągu 14 dni bez podania przyczyny. Jeśli poprosisz o wcześniejszy start i odstąpisz, zapłacisz tylko za wykonaną część. Bez zaznaczenia zaczynamy po 14 dniach.</p>
              </>
            )}
          </div>

          {error && <p className={s.err} role="alert">{error}</p>}
          <button type="submit" className={s.cta} disabled={!ready || busy}>
            <Lock size={16} aria-hidden style={{ marginRight: 8 }} />
            {busy ? 'Przygotowujemy płatność…' : `Zapłać ${money(first.amountMinor)} i zaczynamy`}
          </button>
          <p className={s.sumSmall} style={{ textAlign: 'center' }}>BLIK albo karta. Płatność obsługuje Stripe, nie widzimy danych Twojej karty.</p>
        </form>

        <aside className={s.coSummary} aria-label="Twoje zamówienie">
          <h2 className={s.sumH}>Twoja strona</h2>
          <ul className={s.lines}>{price.lines.map((l) => <li key={l.key}><span>{l.label}</span><span>{money(l.amountMinor)}</span></li>)}</ul>
          <p className={s.sumRow}><span>Razem za stronę</span><b>{money(price.totalMinor)}</b></p>
          <h2 className={s.sumH}>Płacisz teraz</h2>
          <p className={s.sumRow}><span>Płatność 1 z {price.payments.length}</span><b className={s.big}>{money(first.amountMinor)}</b></p>
          {later.length > 0 && <p className={s.sumSmall}>{later.length === 1 ? `Potem ${money(later[0].amountMinor)} ${later[0].when}.` : `Potem ${later.length} płatności po ok. ${money(later[0].amountMinor)}, co miesiąc od miesiąca po akceptacji strony.`}</p>}
          <h2 className={s.sumH}>Po publikacji</h2>
          <p className={s.sumRow}><span>Plan {price.plan.name}</span><b>{money(price.plan.monthlyMinor)}/mies.</b></p>
          <p className={s.sumSmall}>Osobno, od dnia publikacji. Nie płacisz go teraz.</p>
          <p className={s.coGuarantee}><ShieldCheck size={18} aria-hidden /> Nie spodoba się po rundach poprawek? Oddajemy wpłaty za stronę.</p>
        </aside>
      </div>

      <PayModal
        open={pay !== null}
        onClose={() => { setPay(null); if (paid.current) onPaid(); }}
        kicker={def.customer.kennel}
        title={`Płatność 1 z ${price.payments.length}`}
        todayAmount={money(first.amountMinor)}
        lines={price.lines.map((l) => ({ label: l.label, amount: money(l.amountMinor) }))}
        future={later.length > 0 ? <p>Razem za stronę {money(price.totalMinor)}. Kolejne płatności dopiero po akceptacji strony.</p> : undefined}
        note="BLIK albo karta. Bez odsetek i dodatkowych opłat."
        clientSecret={pay?.clientSecret ?? null}
        submitLabel={`Zapłać ${money(first.amountMinor)}`}
        returnUrl={typeof window !== 'undefined' ? `${window.location.origin}/oferta-dla/${slug}/?platnosc=${pay?.orderId ?? ''}` : ''}
        confirm={confirm}
        onMethod={(type) => track('quote_payment_method_selected', { ...props, method: type })}
        email={email}
        success={{
          title: 'Zaczynamy!',
          text: `Płatność przyjęta. W ciągu 1 dnia roboczego napiszemy na ${email}, żeby ustalić materiały i termin pierwszego podglądu. Dokument sprzedaży wyślemy e-mailem.`,
          action: { label: 'Gotowe', onClick: () => { setPay(null); onPaid(); } },
        }}
      />
    </div>
  );
}
