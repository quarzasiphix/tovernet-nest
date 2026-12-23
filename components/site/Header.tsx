'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import Logo from './Logo';
import { useSignedIn } from '@/components/tovernet/AccountLink';
import { primaryNav, secondaryNav, CONTACT_HREF, type Locale, type MenuGroup } from '@/lib/site/nav';
import { SELLER } from '@/lib/seller';

type Props = {
  locale: Locale;
  /** Key of the top item the page belongs to (aria-current). */
  current?: string;
  /** The page in the other language; omit when there is none (the home page is used). */
  altHref?: string | null;
};

/**
 * Site header: six items, dropdowns on desktop (click or keyboard, Escape closes),
 * a full-height sheet with accordions below 1024px.
 */
export default function Header({ locale, current, altHref }: Props) {
  const pl = locale === 'pl';
  const items = primaryNav(locale);
  const secondary = secondaryNav(locale);
  const [open, setOpen] = useState<string | null>(null);
  const [sheet, setSheet] = useState(false);
  const signedIn = useSignedIn();
  const root = useRef<HTMLDivElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);
  const sheetId = useId();
  const other: Locale = pl ? 'en' : 'pl';
  const langHref = altHref ?? `/${other}/`;

  useEffect(() => {
    if (!open && !sheet) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (sheet) { setSheet(false); menuBtn.current?.focus(); }
      const was = open; setOpen(null);
      if (was) root.current?.querySelector<HTMLButtonElement>(`[data-menu="${was}"]`)?.focus();
    };
    const onDown = (e: PointerEvent) => { if (open && !root.current?.contains(e.target as Node)) setOpen(null); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown); };
  }, [open, sheet]);

  useEffect(() => {
    document.documentElement.style.overflow = sheet ? 'hidden' : '';
    return () => { document.documentElement.style.overflow = ''; };
  }, [sheet]);

  const panelLabel = signedIn ? (pl ? 'Twój panel' : 'Your panel') : (pl ? 'Panel klienta' : 'Client panel');
  const talk = pl ? 'Porozmawiajmy' : "Let's talk";

  return (
    <header className="tn-hdr">
      <div ref={root} className="tn-container tn-hdr__in">
        <Logo href={`/${locale}/`} label={pl ? 'Tovernet: strona główna' : 'Tovernet: home'} />
        <nav aria-label={pl ? 'Menu główne' : 'Main menu'} className="tn-nav">
          {items.map((item) => item.groups ? (
            <div key={item.key} className="tn-nav__item">
              <button type="button" className="tn-nav__link" data-menu={item.key}
                      aria-expanded={open === item.key} aria-controls={`tn-menu-${item.key}`}
                      aria-current={current === item.key ? 'page' : undefined}
                      onClick={() => setOpen(open === item.key ? null : item.key)}>
                {item.label}<ChevronDown aria-hidden="true" />
              </button>
              <div id={`tn-menu-${item.key}`} hidden={open !== item.key}
                   className={`tn-menu${item.groups.length > 1 ? ' tn-menu--wide' : ''}`}>
                {item.groups.map((g, i) => <Group key={i} group={g} onPick={() => setOpen(null)} />)}
              </div>
            </div>
          ) : (
            <a key={item.key} href={item.href} className="tn-nav__link" aria-current={current === item.key ? 'page' : undefined}>{item.label}</a>
          ))}
        </nav>
        <div className="tn-hdr__end">
          <a href={langHref} className="tn-lang tn-hdr__desk" hrefLang={other} lang={other}
             aria-label={pl ? 'English version' : 'Wersja polska'}>{other.toUpperCase()}</a>
          <a href="/panel/" className="tn-nav__link tn-hdr__desk">{panelLabel}</a>
          <a href={CONTACT_HREF[locale]} className="tn-btn tn-btn--primary tn-btn--md tn-hdr__cta">{talk}</a>
          <button ref={menuBtn} type="button" className="tn-menu-btn" aria-expanded={sheet} aria-controls={sheetId}
                  aria-label={sheet ? (pl ? 'Zamknij menu' : 'Close menu') : (pl ? 'Otwórz menu' : 'Open menu')}
                  onClick={() => setSheet((v) => !v)}>
            {sheet ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div id={sheetId} className="tn-sheet" hidden={!sheet}>
        {items.filter((i) => i.groups).map((item) => (
          <details key={item.key}>
            <summary>{item.label}<ChevronDown aria-hidden="true" /></summary>
            <div className="tn-sheet__links">
              {item.groups!.flatMap((g) => g.links).map((l) => (
                <a key={l.href + l.label} href={l.href} onClick={() => setSheet(false)}>{l.label}</a>
              ))}
            </div>
          </details>
        ))}
        <div className="tn-sheet__top">
          {items.filter((i) => !i.groups).map((i) => <a key={i.key} href={i.href} onClick={() => setSheet(false)}>{i.label}</a>)}
          {secondary.map((l) => <a key={l.href} href={l.href} onClick={() => setSheet(false)}>{l.label}</a>)}
          <a href="/panel/">{panelLabel}</a>
          <a href={langHref} hrefLang={other} lang={other}>{pl ? 'English' : 'Polski'}</a>
        </div>
        <div className="tn-sheet__foot">
          <a href={CONTACT_HREF[locale]} className="tn-btn tn-btn--primary" onClick={() => setSheet(false)}>{talk}</a>
          <a href={SELLER.phoneHref} className="tn-btn tn-btn--secondary">{pl ? 'Zadzwoń' : 'Call'} {SELLER.phone}</a>
        </div>
      </div>
    </header>
  );
}

function Group({ group, onPick }: { group: MenuGroup; onPick: () => void }) {
  return (
    <div>
      {group.title && <p className="tn-menu__group-title">{group.title}</p>}
      {group.links.map((l) => (
        <a key={l.href + l.label} href={l.href} onClick={onPick}>
          <strong>{l.label}{l.status && <em className={`tn-status tn-status--${l.status}`} style={{ fontStyle: 'normal' }}>{l.statusText}</em>}</strong>
          {l.note && <span>{l.note}</span>}
        </a>
      ))}
    </div>
  );
}
