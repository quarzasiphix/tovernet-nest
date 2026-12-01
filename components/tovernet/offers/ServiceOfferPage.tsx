'use client';

// Customer page for service-v1 offers (Tovernet Związki, custom offers). Written for a management
// board: what changes for the organisation, what is included today and what is set up for them,
// how to test it, three ways to pay the same amount, when the subscription starts, how to accept.
// Prices come from lib/tovernet/offers/service.ts only; all wording comes from the definition.
// Visual language: the Fortuna offer (quote.module.css + offer.module.css).

import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { ArrowUpRight, Check, ChevronDown, Clock, ShieldCheck } from 'lucide-react';
import { functionAction } from '@/lib/tovernet/api';
import { money as zl } from '@/lib/tovernet/money';
import { TOVERNET_PHONE } from '@/lib/tovernet/brand';
import { track } from '@/lib/tovernet/analytics';
import { studioFonts } from '@/components/tovernet/studio/fonts';
import { fmtDate } from '@/lib/tovernet/quotes/copy';
import { priceServiceOffer, type ServicePrice, type ServiceSelection } from '@/lib/tovernet/offers/service';
import { OFFER_EVENTS, offerEventProps, type OfferRef } from '@/lib/tovernet/offers/events';
import type { DeliveryStatus, ServiceOfferDefinition } from '@/lib/tovernet/offers/types';
import { useQuoteSession } from '@/components/tovernet/quote/useQuoteSession';
import s from '@/components/tovernet/quote/quote.module.css';
import o from '@/components/tovernet/quote/offer.module.css';
import v from './service.module.css';

type Props = { def: ServiceOfferDefinition; slug: string; offer: OfferRef; preview?: boolean; alreadyAccepted?: boolean };

const STATUS_LABEL: Record<DeliveryStatus, string> = {
  existing: 'Działa dziś',
  implementation: 'W ramach wdrożenia',
  roadmap: 'Na zamówienie',
};

const STATUS_CLASS: Record<DeliveryStatus, string> = { existing: v.existing, implementation: v.implementation, roadmap: v.planned };

function initialSelection(def: ServiceOfferDefinition): ServiceSelection {
  return {
    packageKey: (def.packages.find((p) => p.recommended) ?? def.packages[0]).key,
    services: {},
    arrangementKey: def.recommendedArrangement,
    planKey: def.subscription ? (def.subscription.plans.find((p) => p.recommended) ?? def.subscription.plans[0]).key : null,
  };
}

export default function ServiceOfferPage({ def, slug, offer, preview = false, alreadyAccepted = false }: Props) {
  const [sel, setSel] = useState<ServiceSelection>(() => initialSelection(def));
  const [accepted, setAccepted] = useState(alreadyAccepted);
  const session = useQuoteSession(slug);
  const price = useMemo(() => priceServiceOffer(def, sel), [def, sel]);
  const ev = (name: string, extra: Record<string, unknown> = {}) => {
    if (preview) return;
    track(name, offerEventProps(offer, extra));
  };
  const serverEvent = (action: 'view' | 'select_package') => {
    if (preview) return;
    void functionAction('tovernetQuote.event', { slug, action }).catch(() => undefined);
  };

  const opened = useRef(false);
  useEffect(() => {
    if (opened.current) return;
    opened.current = true;
    ev(OFFER_EVENTS.opened, { packages: def.packages.length, has_trial: Boolean(def.trial), has_demo: Boolean(def.demo) });
    serverEvent('view');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Package viewed: the first time the package section is on screen.
  useEffect(() => {
    const el = document.getElementById('zakres');
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { ev(OFFER_EVENTS.packageViewed, { package: sel.packageKey }); io.disconnect(); }
    }, { threshold: 0.25 });
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const choosePackage = (key: string) => {
    if (key === sel.packageKey) return;
    setSel((c) => ({ ...c, packageKey: key }));
    ev(OFFER_EVENTS.packageSelected, { package: key });
    serverEvent('select_package');
  };
  const chooseArrangement = (key: string) => {
    if (key === sel.arrangementKey) return;
    setSel((c) => ({ ...c, arrangementKey: key }));
    ev(OFFER_EVENTS.arrangementSelected, { arrangement: key });
  };
  const setService = (key: string, qty: number) => setSel((c) => ({ ...c, services: { ...c.services, [key]: qty } }));

  const pkg = def.packages.find((p) => p.key === sel.packageKey)!;
  const validUntil = fmtDate(def.validUntil);

  return (
    <div className={`${s.root} ${studioFonts}`}>
      <header className={s.bar}>
        <a className={s.logo} href="/"><i aria-hidden />Tovernet</a>
        <span className={s.barNote}>{preview ? 'Podgląd dla Tovernet' : `Oferta ważna do ${validUntil}`}</span>
      </header>

      <main className={s.main}>
        <Hero def={def} />

        {def.trial && (
          <Section id="test" kicker="Krok pierwszy, bez opłat" title="Najpierw sprawdzą Państwo system w praktyce"
            intro="Środowisko testowe działa od razu i nie wymaga decyzji zakupowej.">
            <ul className={o.pills}>{def.trial.points.map((p) => <li key={p}><Check size={15} aria-hidden />{p}</li>)}</ul>
            <dl className={v.limits}>
              {def.trial.days === null && <div><dt>Czas</dt><dd>bez limitu</dd></div>}
              {Object.entries(def.trial.limits).map(([k, n]) => (
                <div key={k}><dt>Do</dt><dd>{n} {def.trial!.limitLabels[k] ?? k}</dd></div>
              ))}
              <div><dt>Opłaty</dt><dd>żadnych</dd></div>
            </dl>
            {def.demo && (
              <p className={v.demo}>
                <a className={s.cta} href={def.demo.url} target="_blank" rel="noopener" onClick={() => ev(OFFER_EVENTS.demoOpened)}>
                  {def.demo.label} <ArrowUpRight size={16} aria-hidden />
                </a>
                <span>{def.demo.note}</span>
              </p>
            )}
          </Section>
        )}

        <Section id="zakres" kicker="Zakres" title={def.packages.length > 1 ? 'Jak chcą Państwo zacząć' : pkg.name} intro={def.packages.length > 1 ? undefined : pkg.headline}>
          {def.packages.length > 1 && (
            <div className={v.pkgChoice} role="radiogroup" aria-label="Wariant">
              {def.packages.map((p) => (
                <button key={p.key} type="button" role="radio" aria-checked={p.key === sel.packageKey}
                  className={`${s.card} ${p.key === sel.packageKey ? s.cardOn : ''}`} onClick={() => choosePackage(p.key)}>
                  {p.recommended && <span className={s.badge}>Polecamy</span>}
                  <span className={s.cardHead}><b>{p.name}</b></span>
                  <span className={s.cardHeadline}>{p.headline}</span>
                  <span className={s.price}>{p.priceMinor === 0 ? 'bez opłaty wdrożeniowej' : zl(p.priceMinor)}</span>
                </button>
              ))}
            </div>
          )}
          <ul className={v.benefits}>
            {pkg.benefits.map((b) => (
              <li key={b.title}>
                <span className={v.tick} aria-hidden><Check size={14} /></span>
                <div><b>{b.title}</b><span>{b.text}</span></div>
                <em className={STATUS_CLASS[b.status]}>{STATUS_LABEL[b.status]}</em>
              </li>
            ))}
          </ul>
          <p className={o.fine}>„Działa dziś” to funkcje dostępne już teraz w systemie. „W ramach wdrożenia” to praca, którą wykonujemy dla Państwa przed uruchomieniem.</p>
        </Section>

        {def.roadmap.length > 0 && (
          <Section id="rozwoj" kicker="Dla jasności" title="Czego ta oferta nie obejmuje"
            intro="Te funkcje są w planie rozwoju systemu. Nie mają ustalonego terminu i nie są częścią ceny. Możemy je wycenić osobno.">
            <ul className={v.later}>{def.roadmap.map((r) => <li key={r.title}><b>{r.title}</b><span>{r.text}</span></li>)}</ul>
          </Section>
        )}

        <Section id="platnosc" kicker="Płatność" title="Jedna cena, trzy sposoby zapłaty"
          intro={<>Każdy wariant to razem dokładnie <b>{zl(price.totalMinor)}</b>. Bez odsetek i bez dopłat za raty.</>}>
          <div className={v.arrGrid} role="radiogroup" aria-label="Sposób płatności">
            {def.arrangements.map((a) => {
              const p = priceServiceOffer(def, { ...sel, arrangementKey: a.key });
              const on = a.key === sel.arrangementKey;
              const rest = p.payments.slice(1);
              return (
                <button key={a.key} type="button" role="radio" aria-checked={on} className={`${s.card} ${on ? s.cardOn : ''}`} onClick={() => chooseArrangement(a.key)}>
                  {a.key === def.recommendedArrangement && <span className={s.badge}>Polecamy</span>}
                  <span className={s.cardHead}><b>{a.name}</b></span>
                  <span className={s.price}>{zl(p.payments[0].amountMinor)}<small> {a.upfrontWhen}</small></span>
                  <span className={s.raty}>{rest.length ? `potem ${rest.length} × ${zl(rest[0].amountMinor)}${rest[rest.length - 1].amountMinor !== rest[0].amountMinor ? ` (ostatnia ${zl(rest[rest.length - 1].amountMinor)})` : ''} co miesiąc` : 'bez kolejnych płatności'}</span>
                  <span className={s.cardHeadline}>{a.tagline}</span>
                </button>
              );
            })}
          </div>
          <Schedule def={def} price={price} />
        </Section>

        {def.services.length > 0 && (
          <Section id="uslugi" kicker="Opcjonalnie" title="Usługi dodatkowe" intro="Nie są potrzebne do startu. Można je dodać teraz albo później.">
            <ul className={v.services}>
              {def.services.map((sv) => (
                <li key={sv.key}>
                  <div><b>{sv.name}</b><span>{sv.description}</span></div>
                  {sv.unitMinor === null ? <em>wycena indywidualna</em> : (
                    <span className={s.stepper}>
                      <button type="button" aria-label={`Mniej: ${sv.name}`} disabled={!sel.services[sv.key]} onClick={() => setService(sv.key, (sel.services[sv.key] ?? 0) - 1)}>−</button>
                      <output>{sel.services[sv.key] ?? 0}</output>
                      <button type="button" aria-label={`Więcej: ${sv.name}`} disabled={(sel.services[sv.key] ?? 0) >= sv.maxQuantity} onClick={() => setService(sv.key, (sel.services[sv.key] ?? 0) + 1)}>+</button>
                      <small>{zl(sv.unitMinor)}{sv.unit ? ` ${sv.unit}` : ''}</small>
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </Section>
        )}

        {def.stages.length > 0 && (
          <Section id="przebieg" kicker="Przebieg" title="Jak przebiega wdrożenie">
            <ol className={v.stages}>
              {def.stages.map((st, i) => (
                <li key={st.title}><i>{i + 1}</i><div><b>{st.title}</b>{st.when && <small>{st.when}</small>}<span>{st.text}</span></div></li>
              ))}
            </ol>
          </Section>
        )}

        {def.risk.length > 0 && (
          <Section id="bezpiecznie" kicker="Bez ryzyka" title="Co Państwa chroni">
            <ul className={o.pills}>{def.risk.map((r) => <li key={r}><ShieldCheck size={15} aria-hidden />{r}</li>)}</ul>
          </Section>
        )}

        {def.faq.length > 0 && (
          <Section id="pytania" kicker="Pytania" title="Najczęstsze pytania zarządu">
            <div className={o.terms}>
              {def.faq.map((f) => (
                <details key={f.q}><summary>{f.q}<ChevronDown size={18} aria-hidden /></summary><div><p>{f.a}</p></div></details>
              ))}
            </div>
          </Section>
        )}

        <Accept def={def} slug={slug} sel={sel} price={price} session={session} preview={preview} accepted={accepted} onAlready={() => setAccepted(true)}
          onAccepted={() => { setAccepted(true); ev(OFFER_EVENTS.accepted, { package: sel.packageKey, arrangement: sel.arrangementKey, total_minor: price.totalMinor }); }} />

        <Section id="warunki" kicker="Warunki" title="Najważniejsze warunki">
          <ul className={v.terms}>{def.terms.map((t) => <li key={t}>{t}</li>)}</ul>
          <p className={o.fine}>{def.priceNote} Oferta ważna do {validUntil}.</p>
        </Section>
      </main>

      <footer className={s.footer}>
        <p>Tovernet Sp. z o.o., KRS 0001211630, NIP 7322228540 · <a href={TOVERNET_PHONE.href}>{TOVERNET_PHONE.label}</a> · <a href="mailto:contact@tovernet.online">contact@tovernet.online</a></p>
      </footer>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------

function Section({ id, kicker, title, intro, children }: { id: string; kicker?: string; title: string; intro?: ReactNode; children?: ReactNode }) {
  return (
    <section id={id} className={o.section} aria-labelledby={`${id}-h`}>
      {kicker && <p className={o.kicker}>{kicker}</p>}
      <h2 id={`${id}-h`} className={o.h2}>{title}</h2>
      {intro && <p className={o.intro}>{intro}</p>}
      {children}
    </section>
  );
}

function Hero({ def }: { def: ServiceOfferDefinition }) {
  const paid = def.packages.filter((p) => p.priceMinor > 0);
  const lowestStart = paid.length
    ? Math.min(...def.arrangements.flatMap((a) => paid.map((p) => priceServiceOffer({ ...def, packages: [p] }, { packageKey: p.key, services: {}, arrangementKey: a.key, planKey: null }).payments[0].amountMinor)))
    : null;
  const jumps: [string, string][] = [
    ...(def.trial ? [['test', 'Wersja testowa'] as [string, string]] : []),
    ['zakres', 'Zakres'], ['platnosc', 'Płatność'],
    ...(def.stages.length ? [['przebieg', 'Przebieg'] as [string, string]] : []),
    ['akceptacja', 'Akceptacja'],
  ];
  return (
    <section id="start" className={o.hero}>
      <p className={o.kicker}>{def.hero.kicker}</p>
      <h1 className={s.h1}>{def.hero.title}</h1>
      <p className={s.lead}>{def.customer.greeting}</p>
      <p className={s.body}>{def.hero.lead}</p>
      <ul className={o.pills}>{def.hero.outcomes.map((r) => <li key={r}><Check size={15} aria-hidden />{r}</li>)}</ul>
      {paid.length > 0 && (
        <p className={o.heroPrice}>
          Wdrożenie <b>{zl(Math.min(...paid.map((p) => p.priceMinor)))}</b>
          {lowestStart !== null && <> · na start od <b>{zl(lowestStart)}</b></>}
          {def.subscription && <> · abonament {def.subscription.plans[0].from ? 'od ' : ''}<b>{zl(Math.min(...def.subscription.plans.map((p) => p.monthlyMinor)))}</b>/mies., pierwsze {def.subscription.freeMonths} mies. w cenie</>}
        </p>
      )}
      <nav className={o.jump} aria-label="Spis treści">{jumps.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
    </section>
  );
}

function Schedule({ def, price }: { def: ServiceOfferDefinition; price: ServicePrice }) {
  const sub = price.subscription;
  return (
    <div className={v.schedule}>
      <h3 className={s.h3}>Harmonogram płatności</h3>
      <ol>
        {price.payments.map((p) => <li key={p.seq}><span>{p.seq}. {p.when}</span><b>{zl(p.amountMinor)}</b></li>)}
        <li className={v.total}><span>Razem za wdrożenie</span><b>{zl(price.totalMinor)}</b></li>
      </ol>
      {sub && def.subscription && (
        <p className={v.subNote}>
          <Clock size={16} aria-hidden />
          <span>
            Abonament jest osobną płatnością: {sub.from ? 'od ' : ''}<b>{zl(sub.monthlyMinor)}/mies.</b>, pierwsza opłata{' '}
            {sub.freeMonths > 0 ? <>po {sub.freeMonths} miesiącach bez opłat, liczonych od {sub.startsAt === 'production_activation' ? 'uruchomienia produkcyjnego' : 'akceptacji'}</> : 'od uruchomienia produkcyjnego'}.
            {' '}Wersja testowa nie uruchamia abonamentu.
          </span>
        </p>
      )}
      {def.subscription && (
        <ul className={v.fineList}>
          {def.subscription.included.map((t) => <li key={t}>{t}</li>)}
          {def.subscription.separate.map((t) => <li key={t}>Osobno: {t}</li>)}
        </ul>
      )}
    </div>
  );
}

type SessionLike = ReturnType<typeof useQuoteSession>;

function Accept({ def, slug, sel, price, session, preview, accepted, onAccepted, onAlready }: {
  def: ServiceOfferDefinition; slug: string; sel: ServiceSelection; price: ServicePrice; session: SessionLike;
  preview: boolean; accepted: boolean; onAccepted: () => void; onAlready: () => void;
}) {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [note, setNote] = useState('');
  const [agree, setAgree] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const arr = def.arrangements.find((a) => a.key === sel.arrangementKey)!;

  if (accepted) {
    return (
      <section id="akceptacja" className={`${o.section} ${s.step} ${s.done}`}>
        <h2 className={o.h2}>Dziękujemy, oferta zaakceptowana</h2>
        <p className={s.body}>Nic nie zostało pobrane. Przygotujemy umowę według wybranego wariantu ({arr.name}) i prześlemy ją do zatwierdzenia przez {def.customer.audience || 'Państwa'} w ciągu 2 dni roboczych.</p>
        <p className={s.body}>Pytania: <a href={TOVERNET_PHONE.href}>{TOVERNET_PHONE.label}</a> lub <a href="mailto:contact@tovernet.online">contact@tovernet.online</a>.</p>
      </section>
    );
  }

  const submit = async () => {
    if (session.state !== 'signed_in') return;
    setBusy(true); setError(null);
    try {
      await functionAction('tovernetQuote.accept', {
        slug, version: def.version, selection: sel, expectedTotalMinor: price.totalMinor,
        acceptedBy: { name: name.trim(), role: role.trim() }, note: note.trim() || null, consent: agree,
      }, (await session.accessToken()) ?? undefined);
      onAccepted();
    } catch (e) {
      const msg = e instanceof Error ? e.message : '';
      if (msg === 'offer_already_accepted') { onAlready(); return; }
      setError(msg === 'offer_changed' ? 'Oferta została zaktualizowana. Odśwież stronę, aby zobaczyć aktualną wersję.'
        : msg === 'not_recipient' ? 'Ta oferta jest przypisana do innego adresu e-mail. Otwórz link z wiadomości od nas.'
        : msg === 'offer_expired' ? 'Termin ważności oferty minął. Napisz do nas, przygotujemy aktualną.'
        : 'Nie udało się zapisać akceptacji. Spróbuj ponownie albo zadzwoń do nas.');
    } finally { setBusy(false); }
  };

  return (
    <section id="akceptacja" className={`${o.section} ${s.step} ${s.ready}`} aria-labelledby="akceptacja-h">
      <p className={o.kicker}>Następny krok</p>
      <h2 id="akceptacja-h" className={o.h2}>Akceptacja bez kolejnego spotkania</h2>
      <p className={s.stepNote}>
        Wybrany wariant: <b>{def.packages.find((p) => p.key === sel.packageKey)?.name}</b>, płatność <b>{arr.name}</b>, razem <b>{zl(price.totalMinor)}</b>.
        Akceptacja niczego nie pobiera: na jej podstawie przygotujemy umowę do zatwierdzenia przez Zarząd.
      </p>
      {preview ? <p className={o.fine}>Podgląd: akceptacja jest wyłączona.</p>
        : session.state !== 'signed_in' ? (
          <p className={o.fine}>
            {session.state === 'loading' ? 'Sprawdzamy dostęp…' : 'Akceptacja działa z osobistego linku z wiadomości od nas. Jeśli link wygasł, napisz do nas, wyślemy nowy.'}
            {' '}<a href="mailto:contact@tovernet.online">contact@tovernet.online</a>
          </p>
        ) : (
          <form className={s.form} onSubmit={(e) => { e.preventDefault(); void submit(); }}>
            <label>Imię i nazwisko<input required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" maxLength={120} /></label>
            <label>Funkcja w Związku<input required value={role} onChange={(e) => setRole(e.target.value)} placeholder="np. Prezes Zarządu" maxLength={80} /></label>
            <label>Uwagi do umowy <small>(opcjonalnie)</small><textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} maxLength={2000} /></label>
            <label className={s.check}><input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} required />
              <span>Akceptuję warunki handlowe tej oferty i proszę o przygotowanie umowy. Rozumiem, że akceptacja nie powoduje płatności.</span></label>
            <p className={o.fine}>Zalogowano jako {session.email}.</p>
            {error && <p className={s.err} role="alert">{error}</p>}
            <button className={s.cta} type="submit" disabled={busy || !agree || !name.trim() || !role.trim()}>{busy ? 'Zapisujemy…' : 'Akceptuję ofertę'}</button>
          </form>
        )}
    </section>
  );
}
