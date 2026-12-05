'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { Menu, X, UserRound, ArrowRight } from 'lucide-react';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { useSignedIn } from '@/components/tovernet/AccountLink';

export type NavItem = { href: string; label: string; primary?: boolean };

/**
 * Header dropdown below the lg breakpoint: the site links, the client panel and contact.
 * Closes on Escape, on a click outside and on following a link.
 */
export default function SiteMenu({ items, contact, pl }: { items: NavItem[]; contact: { href: string; label: string }; pl: boolean }) {
  const [open, setOpen] = useState(false);
  const signedIn = useSignedIn();
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const primary = items.find((i) => i.primary);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(false); button.current?.focus(); } };
    const onDown = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown); };
  }, [open]);

  return (
    <div ref={root} className="flex items-center gap-3 lg:hidden">
      {primary && (
        <a href={primary.href} className="text-sm font-semibold text-white hover:text-tovernet-300 transition-colors">{primary.label}</a>
      )}
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={open ? (pl ? 'Zamknij menu' : 'Close menu') : (pl ? 'Otwórz menu' : 'Open menu')}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-gray-200 hover:bg-white/10 hover:text-white transition-colors"
      >
        {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
      </button>

      <div
        id={id}
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-white/10 bg-slate-950/95 backdrop-blur shadow-2xl"
      >
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <ul className="grid gap-1 sm:grid-cols-2">
            {items.map((i) => (
              <li key={i.href}>
                <a href={i.href} onClick={() => setOpen(false)}
                   className={`block rounded-lg px-3 py-3 text-base transition-colors hover:bg-white/5 ${i.primary ? 'font-semibold text-white' : 'text-gray-300 hover:text-white'}`}>
                  {i.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-3 grid gap-2 border-t border-white/10 pt-4 sm:grid-cols-2">
            <a href="/panel/" onClick={() => setOpen(false)}
               className="flex items-center gap-3 rounded-lg border border-tovernet-400/40 px-3 py-3 text-white hover:bg-white/5 transition-colors">
              <UserRound className="h-5 w-5 flex-none text-tovernet-300" aria-hidden="true" />
              <span className="flex flex-col">
                <span className="font-semibold">{signedIn ? (pl ? 'Twój panel' : 'Your panel') : (pl ? 'Panel klienta' : 'Client panel')}</span>
                <span className="text-xs text-gray-400">
                  {signedIn?.email || (pl ? 'Zaloguj się: projekt, płatności, wiadomości' : 'Sign in: project, payments, messages')}
                </span>
              </span>
            </a>
            <a href={contact.href} onClick={() => setOpen(false)}
               className="flex items-center justify-center gap-2 rounded-lg bg-tovernet-gradient px-4 py-3 font-semibold text-white hover:opacity-90 transition-opacity">
              {contact.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-4 flex items-center justify-between text-sm text-gray-400">
            <span>{pl ? 'Język' : 'Language'}</span>
            <LanguageSwitcher />
          </div>
        </div>
      </div>
    </div>
  );
}
