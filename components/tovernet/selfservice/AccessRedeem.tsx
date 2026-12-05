'use client';

// /dostep/#<code>: the single-use link from the order confirmation (32-self-service-purchase.md § 4.4).
// Redeemed only after a click, so a mail scanner opening the link cannot use it up. Signing in
// through it confirms the buyer's e-mail address; then the panel opens.

import { useEffect, useState, type FormEvent } from 'react';
import { publicAction } from '@/lib/tovernet/api';
import { authClient } from '@/lib/tovernet/supabase';
import { identify, track } from '@/lib/tovernet/analytics';
import { brandFonts } from '@/lib/tovernet/brand';
import b from '../brand.module.css';

export default function AccessRedeem() {
  const [code, setCode] = useState<string | null>(null);
  const [state, setState] = useState<'ready' | 'busy' | 'invalid' | 'error'>('ready');

  useEffect(() => {
    const c = window.location.hash.replace(/^#/, '').toLowerCase();
    setCode(/^[0-9a-f]{64}$/.test(c) ? c : null);
  }, []);

  const open = async () => {
    const supabase = authClient();
    if (!code || !supabase) { setState('invalid'); return; }
    setState('busy');
    try {
      const r = await publicAction<{ access_token: string; refresh_token: string; orderId: string }>('tovernetSelfService.redeem', { code });
      const { data } = await supabase.auth.setSession({ access_token: r.access_token, refresh_token: r.refresh_token });
      if (!data.session) throw new Error('access_unavailable');
      identify(data.session, 'order_link');
      track('order_link_opened', { order_id: r.orderId });
      // Drop the used code from the address bar and history.
      window.history.replaceState(null, '', '/dostep/');
      window.location.assign(`/panel/?zamowienie=${encodeURIComponent(r.orderId)}`);
    } catch (e) {
      setState(e instanceof Error && e.message === 'access_invalid' ? 'invalid' : 'error');
    }
  };

  return (
    <main lang="pl" className={`${brandFonts} ${b.tv} mx-auto max-w-xl px-5 py-16`}>
      <a href="/pl/" className={b.word}>tovernet</a>
      <h1 className="mt-10 text-3xl font-extrabold tracking-tight">Twoje zamówienie</h1>
      {state === 'invalid' || (code === null && state === 'ready') ? (
        <>
          <p className="mt-4 text-lg">Ten link już zadziałał albo wygasł. Wyślemy nowy na adres z zamówienia.</p>
          <Resend />
        </>
      ) : (
        <>
          <p className="mt-4 text-lg">Otwórz panel klienta. Tam zobaczysz zamówienie i fakturę, wypełnisz krótką ankietę i prześlesz materiały.</p>
          <button type="button" onClick={() => void open()} disabled={state === 'busy' || !code}
                  className="mt-6 px-5 py-3 font-bold" style={{ background: '#15161A', color: '#FAFAF7' }}>
            {state === 'busy' ? 'Otwieramy…' : 'Otwórz panel klienta'}
          </button>
          {state === 'error' && <p role="alert" className="mt-4 text-red-700">Nie udało się otworzyć panelu. Spróbuj ponownie za chwilę.</p>}
        </>
      )}
    </main>
  );
}

/** Same answer whether or not the address has an order (tovernetSelfService.resendLink). */
export function Resend({ initialEmail = '' }: { initialEmail?: string }) {
  const [email, setEmail] = useState(initialEmail);
  const [state, setState] = useState<'idle' | 'busy' | 'sent' | 'limited' | 'error'>('idle');
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); setState('busy');
    try {
      await publicAction('tovernetSelfService.resendLink', { email: email.trim() });
      setState('sent'); track('order_link_resent', {});
    } catch (err) {
      setState(err instanceof Error && err.message === 'rate_limited' ? 'limited' : 'error');
    }
  };
  if (state === 'sent') return <p role="status" className="mt-4">Jeśli pod tym adresem jest opłacone zamówienie, link już do Ciebie leci. Sprawdź też folder spam.</p>;
  return (
    <form onSubmit={submit} className="mt-4 flex flex-wrap items-end gap-3">
      <label className="text-sm font-semibold">E-mail z zamówienia
        <input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 block border px-3 py-2 font-normal" /></label>
      <button type="submit" disabled={state === 'busy'} className="px-4 py-2 font-bold" style={{ background: '#15161A', color: '#FAFAF7' }}>
        {state === 'busy' ? 'Wysyłamy…' : 'Wyślij nowy link'}</button>
      {state === 'limited' && <p role="alert" className="w-full text-sm">Link został już wysłany. Spróbuj za kilka minut.</p>}
      {state === 'error' && <p role="alert" className="w-full text-sm">Nie udało się wysłać. Spróbuj ponownie.</p>}
    </form>
  );
}
