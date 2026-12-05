'use client';

// /zamowienie/?nr=<order id>#<status code>: where a self-service buyer lands after paying (also the
// Stripe return URL). No session: the status code from checkout reads the order for 24 hours.

import { useEffect, useState } from 'react';
import { publicAction } from '@/lib/tovernet/api';
import { brandFonts } from '@/lib/tovernet/brand';
import { Resend } from './AccessRedeem';
import b from '../brand.module.css';

type Status = { status: string; requires_review: boolean; payment_option: string | null };

export default function OrderStatus() {
  const [status, setStatus] = useState<Status | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'unknown'>('loading');

  useEffect(() => {
    const orderId = new URLSearchParams(window.location.search).get('nr') ?? '';
    const statusCode = window.location.hash.replace(/^#/, '');
    let tries = 0;
    let timer: ReturnType<typeof setTimeout>;
    const poll = async () => {
      try {
        const r = await publicAction<{ order: Status }>('tovernetSelfService.status', { orderId, statusCode });
        setStatus(r.order); setState('ready');
        // The webhook may need a few seconds after a redirect-based payment.
        if (r.order.status === 'pending_payment' && ++tries < 10) timer = setTimeout(poll, 3000);
      } catch {
        setState('unknown');
      }
    };
    void poll();
    return () => clearTimeout(timer);
  }, []);

  const paid = status?.status === 'paid';
  return (
    <main lang="pl" className={`${brandFonts} ${b.tv} mx-auto max-w-xl px-5 py-16`}>
      <a href="/pl/" className={b.word}>tovernet</a>
      <h1 className="mt-10 text-3xl font-extrabold tracking-tight">
        {state === 'loading' ? 'Sprawdzamy płatność…' : paid ? 'Dziękujemy. Zamówienie jest opłacone.' : state === 'ready' ? 'Czekamy na potwierdzenie płatności' : 'Twoje zamówienie'}
      </h1>
      {paid && (
        <ol className="mt-6 list-decimal space-y-3 pl-5 text-lg">
          <li>Na Twój e-mail wysłaliśmy potwierdzenie zamówienia, dokumenty i link do panelu klienta. Link działa raz, przez 14 dni.</li>
          <li>W panelu wypełnisz krótką ankietę i prześlesz materiały.</li>
          <li>Przed rozpoczęciem prac potwierdzimy dane firmy i osobę zamawiającą.</li>
        </ol>
      )}
      {state === 'ready' && !paid && <p className="mt-4 text-lg">Bank jeszcze nie potwierdził płatności. Ta strona odświeży się sama; potwierdzenie przyjdzie też e-mailem.</p>}
      {state === 'unknown' && <p className="mt-4 text-lg">Nie możemy pokazać statusu z tego linku. Jeśli zapłaciłeś, potwierdzenie z linkiem do panelu jest w Twojej skrzynce.</p>}
      <h2 className="mt-10 text-lg font-bold">Nie widzisz e-maila?</h2>
      <Resend />
    </main>
  );
}
