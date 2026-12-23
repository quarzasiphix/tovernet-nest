'use client';

import { openConsentSettings } from '@/lib/consent';

export default function CookieSettingsButton({ label }: { label: string }) {
  return <button type="button" className="tn-ftr__btn" onClick={openConsentSettings}>{label}</button>;
}
