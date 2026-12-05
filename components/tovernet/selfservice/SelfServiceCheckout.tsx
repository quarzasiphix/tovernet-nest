'use client';

// Self-service checkout (ksiegai docs/plans/tovernet/32-self-service-purchase.md § 4.3).
// Step 1 here: the company from the register (NIP or KRS) and the e-mail typed twice. Then the same
// Checkout as a personal offer (signatory, payment option, documents, Stripe), bound to
// tovernetSelfService.* instead of tovernetCheckout.*. No account or e-mail confirmation before paying:
// the server opens a passwordless account and the confirmation e-mail carries the access link.
// An address that already has a confirmed account signs in with the e-mailed code first.

import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import type { Session } from '@supabase/supabase-js';
import { Building2, Check, Mail } from 'lucide-react';
import { publicAction } from '@/lib/tovernet/api';
import { authClient } from '@/lib/tovernet/supabase';
import { sendLoginCode } from '@/lib/tovernet/auth';
import { analyticsId, identify, track as trackAnalytics } from '@/lib/tovernet/analytics';
import { cartAddons, type Cart } from '@/lib/tovernet/funnel';
import { DOCUMENT_VERSIONS } from '@/lib/legal/versions';
import { catalogDemo, cleanQuery, emailsMatch, type BuyerCompany, type Catalog, type EntryPoint } from '@/lib/tovernet/selfService';
import type { JourneyActions, PayResult, PaymentStart, SignatoryCheck } from '../funnel/Journey';
import { paymentMessage } from '../pay/PaymentForm';
import Checkout, { type AfterPayment } from '../studio/Checkout';
import s from '../studio/studio.module.css';

const code = (e: unknown) => (e instanceof Error ? e.message : '') || 'unknown';

type Lookup = { found: boolean; kind?: 'krs' | 'other'; name?: string; city?: string | null; krs?: string | null; nip?: string | null };

export default function SelfServiceCheckout({ catalog, cart, entryPoint, sample, onChange }: {
  catalog: Catalog;
  cart: Cart;
  entryPoint: EntryPoint;
  sample: { display_name: string; legal_name: string; city: string };
  onChange: () => void;
}) {
  const supabase = authClient();
  const [company, setCompany] = useState<BuyerCompany | null>(null);
  const [email, setEmail] = useState<string | null>(null);
  const [signInNeeded, setSignInNeeded] = useState(false);
  const [session, setSessionState] = useState<Session | null>(null);
  const sessionRef = useRef<Session | null>(null);
  const setSession = (x: Session | null) => { sessionRef.current = x; setSessionState(x); };
  const status = useRef<{ orderId: string; code: string } | null>(null);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
  }, [supabase]);

  const demo = useMemo(() => catalogDemo(catalog, company, sample), [catalog, company, sample]);
  const source = `${entryPoint === 'industry_page' ? 'landing' : 'cennik'}:${catalog.variant}`;

  const actions: JourneyActions = useMemo(() => ({
    // A typed address pays as a guest ("Konto bez hasła otworzymy przy płatności"); a confirmed
    // account signs in with the code first (Checkout shows its account step).
    inviteEmail: !session && email && !signInNeeded ? email : null,
    knownEmail: signInNeeded ? email : null,
    account: session?.user.email ?? null,
    track: (event, props = {}) => trackAnalytics(event, { entry_point: entryPoint, ...props }),
    openWithAccount: async () => ({ ok: true }),
    sendCode: async (address) => {
      if (!supabase) return { ok: false, code: 'auth_unavailable' };
      const sent = await sendLoginCode(supabase, address);
      return sent === 'sent' ? { ok: true } : { ok: false, code: sent };
    },
    verifyCode: async (address, otp) => {
      if (!supabase) return { ok: false, code: 'auth_unavailable' };
      const { data, error } = await supabase.auth.verifyOtp({ email: address, token: otp, type: 'email' });
      if (error || !data.session) { trackAnalytics('auth_failed', { method: 'email_code', stage: 'verify' }); return { ok: false, code: 'bad_code' }; }
      identify(data.session, 'email_code');
      setSession(data.session);
      setSignInNeeded(false);
      return { ok: true };
    },
    signOut: () => { void supabase?.auth.signOut({ scope: 'local' }); setSession(null); },
    checkSignatory: async (name, capacity) => {
      if (!company) return { ok: false, code: 'company_not_found' };
      try {
        const { check } = await publicAction<{ check: SignatoryCheck }>('tovernetSelfService.checkSignatory', { query: company.query, name, capacity });
        return { ok: true, check };
      } catch (e) {
        return { ok: false, code: code(e) };
      }
    },
    pay: async (c: Cart, order): Promise<PayResult> => {
      if (!company || !email) return { ok: false, code: 'company_not_found' };
      try {
        const r = await publicAction<PaymentStart & { statusCode: string }>('tovernetSelfService.checkout', {
          query: company.query, email, emailConfirm: email, variant: catalog.variant, entryPoint,
          package: c.pkg, plan: c.plan, addons: cartAddons(demo, c),
          paymentOption: c.payment ?? 'full', autopay: Boolean(c.autopay),
          documents: DOCUMENT_VERSIONS, signatory: order.signatory, consents: order.consents, professional: order.professional,
          analyticsId: analyticsId(),
        }, sessionRef.current?.access_token);
        status.current = { orderId: r.orderId, code: r.statusCode };
        return { ok: true, payment: r };
      } catch (e) {
        const reason = code(e);
        if (reason === 'sign_in_required') { setSignInNeeded(true); trackAnalytics('auth_existing_account', { entry_point: entryPoint }); }
        return { ok: false, code: reason };
      }
    },
    confirmPayment: async (orderId, paymentIntentId) => {
      const st = status.current;
      if (!st || st.orderId !== orderId) return { status: 'pending' };
      for (let i = 0; i < 8; i++) {
        try {
          const r = await publicAction<{ paymentStatus: string; order: { status: string } | null; error: string | null }>(
            'tovernetSelfService.confirm', { orderId, paymentIntentId, statusCode: st.code });
          if (r.order?.status === 'paid') return { status: 'paid' };
          if (r.order?.status === 'payment_review') return { status: 'pending' };
          if (r.paymentStatus === 'requires_payment_method' || r.paymentStatus === 'canceled') {
            return { status: 'failed', message: paymentMessage(r.error) };
          }
        } catch { /* retry */ }
        await new Promise((res) => setTimeout(res, i < 3 ? 1500 : 3000));
      }
      return { status: 'pending' };
    },
    ask: async (message, contact) => {
      try {
        await publicAction('tovernetLead.submit', {
          source, notes: message,
          ...(contact?.includes('@') ? { email: contact } : contact ? { phone: contact } : email ? { email } : {}),
        });
        return { ok: true };
      } catch (e) { return { ok: false, code: code(e) }; }
    },
  }), [session, email, signInNeeded, company, catalog.variant, entryPoint, demo, supabase, source]);

  // After paying: the order status page (the access link is in the e-mail). A signed-in buyer goes
  // to the panel as with a personal offer.
  const after: AfterPayment | undefined = session ? undefined : (orderId) => ({
    returnUrl: `/zamowienie/?nr=${orderId}#${status.current?.code ?? ''}`,
    action: { href: `/zamowienie/?nr=${orderId}#${status.current?.code ?? ''}`, label: 'Zobacz status zamówienia' },
    text: `Płatność jest potwierdzona. Na ${email} wysłaliśmy potwierdzenie zamówienia z linkiem do panelu klienta. Tam czeka krótka ankieta, od której zaczynamy. Firmę potwierdzimy przed rozpoczęciem prac.`,
  });

  if (!company || (!email && !session)) {
    return <BuyerStep entryPoint={entryPoint} signedIn={session?.user.email ?? null}
      onDone={(c, e) => { setCompany(c); setEmail(e); trackAnalytics('buyer_completed', { entry_point: entryPoint, register: c.kind }); }}
      onAsk={actions.ask} />;
  }
  return <Checkout demo={demo} cart={cart} actions={actions} onChange={onChange} after={after} />;
}

/** Company from the register by NIP/KRS, and the e-mail typed twice. Only what the order needs. */
function BuyerStep({ entryPoint, signedIn, onDone, onAsk }: {
  entryPoint: EntryPoint; signedIn: string | null;
  onDone: (c: BuyerCompany, email: string | null) => void;
  onAsk: JourneyActions['ask'];
}) {
  const [query, setQuery] = useState('');
  const [found, setFound] = useState<BuyerCompany | null>(null);
  const [missing, setMissing] = useState(false);
  const [email, setEmail] = useState('');
  const [again, setAgain] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [asked, setAsked] = useState(false);

  const lookup = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const q = cleanQuery(query);
    if (q.length !== 10) { setError('Wpisz 10 cyfr NIP albo numeru KRS.'); return; }
    setBusy(true); setError(''); setMissing(false);
    try {
      const r = await publicAction<Lookup>('tovernetStart.lookup', { query: q });
      if (r.found && r.name) {
        const c: BuyerCompany = { query: q, kind: r.kind === 'krs' ? 'krs' : 'other', name: r.name, city: r.city ?? null, krs: r.krs ?? null, nip: r.nip ?? null };
        setFound(c);
        trackAnalytics('company_looked_up', { entry_point: entryPoint, found: true, register: c.kind });
      } else {
        setMissing(true);
        trackAnalytics('company_looked_up', { entry_point: entryPoint, found: false });
      }
    } catch {
      setError('Rejestr nie odpowiada. Spróbuj za chwilę.');
    }
    setBusy(false);
  };

  const next = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!found) return;
    if (signedIn) { onDone(found, null); return; }
    if (!emailsMatch(email, again)) { setError(email.trim().toLowerCase() === again.trim().toLowerCase() ? 'Sprawdź adres e-mail.' : 'Adresy e-mail się różnią. Wpisz ten sam adres dwa razy.'); return; }
    setError('');
    onDone(found, email.trim().toLowerCase());
  };

  return (
    <div className={s.co}>
      <div className={s.coMain}>
        <h1 className={s.h1s}>Zamówienie strony</h1>
        <p className={s.sub}>Bez zakładania konta i bez hasła. Dane firmy pobierzemy z rejestru. Po płatności wyślemy potwierdzenie i link do panelu klienta.</p>

        <section className={`${s.card} ${found ? s.cardDone : s.cardNow}`}>
          <h2 className={s.cardHead}><span className={s.cardNum}>{found ? <Check size={14} strokeWidth={3} aria-hidden="true" /> : 1}</span>Firma</h2>
          {!found ? (
            <form onSubmit={lookup}>
              <label><span className={s.label}>NIP albo numer KRS</span>
                <input className={s.field} value={query} inputMode="numeric" autoComplete="off" maxLength={20} required
                       onChange={(e) => setQuery(e.target.value)} /></label>
              <button type="submit" className={s.ghost} disabled={busy}>{busy ? 'Szukamy w rejestrze…' : 'Pobierz dane firmy'}</button>
            </form>
          ) : (
            <div className={s.company}>
              <span className={s.companyIcon}><Building2 size={20} aria-hidden="true" /></span>
              <span><b>{found.name}</b><small>{[found.nip ? `NIP ${found.nip}` : null, found.krs ? `KRS ${found.krs}` : null, found.city].filter(Boolean).join(' · ')}</small></span>
              <button type="button" className={s.link} onClick={() => { setFound(null); setQuery(''); }}>Zmień</button>
            </div>
          )}
          {missing && !asked && (
            <div role="status">
              <p className={s.small}>Nie znaleźliśmy firmy o tym numerze. Zostaw adres, a przygotujemy zamówienie ręcznie.</p>
              <form onSubmit={async (e) => {
                e.preventDefault();
                const contact = String(new FormData(e.currentTarget).get('contact') ?? '').trim();
                const r = await onAsk(`Zakup strony ze strony tovernet.online; numer ${cleanQuery(query)} nie znaleziony w rejestrze.`, contact);
                if (r.ok) { setAsked(true); trackAnalytics('inquiry_sent', { source: 'self_service_not_found', entry_point: entryPoint }); }
              }}>
                <label><span className={s.label}>E-mail albo telefon</span><input name="contact" className={s.field} required maxLength={200} /></label>
                <button type="submit" className={s.ghost}>Wyślij</button>
              </form>
            </div>
          )}
          {asked && <p role="status" className={s.small}>Dziękujemy. Odezwiemy się w dniu roboczym.</p>}
        </section>

        {found && (
          <section className={`${s.card} ${s.cardNow}`}>
            <h2 className={s.cardHead}><span className={s.cardNum}>2</span>E-mail</h2>
            <form onSubmit={next}>
              {signedIn ? (
                <p className={s.orderAs}><Mail size={15} aria-hidden="true" /><span>Zamawiasz jako <b>{signedIn}</b>.</span></p>
              ) : (
                <>
                  <label><span className={s.label}>Adres e-mail</span>
                    <input className={s.field} type="email" required autoComplete="email" maxLength={254} value={email} onChange={(e) => setEmail(e.target.value)} /></label>
                  <label><span className={s.label}>Powtórz adres e-mail</span>
                    <input className={s.field} type="email" required autoComplete="off" maxLength={254} value={again} onChange={(e) => setAgain(e.target.value)} /></label>
                  <p className={s.small}>Na ten adres wyślemy potwierdzenie zamówienia, fakturę i link do panelu klienta.</p>
                </>
              )}
              <button type="submit" className={`${s.cta} ${s.payReady}`}>Dalej: osoba zamawiająca i płatność</button>
            </form>
          </section>
        )}
        {error && <p role="alert" className={s.err}>{error}</p>}
      </div>
    </div>
  );
}
