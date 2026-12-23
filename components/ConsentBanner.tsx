'use client';

import { useEffect, useState } from 'react';
import { CONSENT_OPEN_EVENT, readConsent, saveConsent } from '@/lib/consent';

// Two equal choices, nothing pre-ticked, no analytics until "Zgadzam się".
export default function ConsentBanner({ initiallyOpen }: { initiallyOpen: boolean }) {
  const [open, setOpen] = useState(false);
  useEffect(() => { if (initiallyOpen) setOpen(true); }, [initiallyOpen]);
  useEffect(() => {
    const show = () => setOpen(true);
    window.addEventListener(CONSENT_OPEN_EVENT, show);
    return () => window.removeEventListener(CONSENT_OPEN_EVENT, show);
  }, []);
  if (!open) return null;

  const choose = (analytics: boolean) => { saveConsent(analytics); setOpen(false); };
  const current = typeof window !== 'undefined' ? readConsent() : null;

  // Compact (2026-11-06): on a phone the full-height card covered the offer's main button.
  // Text matches PostHogProvider: every page is recorded, inputs masked. [lawyer] confirm wording.
  // Restyled 2026-12-23 for the design system (light surface, 44px controls). Wording unchanged.
  return (
    <div role="dialog" aria-modal="false" aria-labelledby="consent-title" className="tn-consent">
      <div className="tn-consent__box">
        <p className="tn-consent__text">
          <span id="consent-title" className="tn-consent__title">Statystyki odwiedzin. </span>
          Za Twoją zgodą PostHog (serwery w UE) liczy odwiedziny i nagrywa sesje, żebyśmy wiedzieli, co na stronie działa. Wpisywane dane są ukryte.
          Bez zgody strona działa tak samo; zmienisz to w stopce, „Ustawienia cookie”.{' '}
          <a href="/pl/polityka-prywatnosci/">Polityka prywatności</a>
          {current && <span className="tn-consent__current">Obecny wybór: {current.analytics ? 'zgoda na statystyki' : 'tylko niezbędne'}.</span>}
        </p>
        <div className="tn-consent__actions">
          <button type="button" onClick={() => choose(true)} className="tn-btn tn-btn--secondary tn-btn--md">Zgadzam się</button>
          <button type="button" onClick={() => choose(false)} className="tn-btn tn-btn--secondary tn-btn--md">Tylko niezbędne</button>
        </div>
      </div>
    </div>
  );
}
