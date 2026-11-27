'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronDown, Minus, Plus, ShieldCheck } from 'lucide-react';
import { functionAction, publicAction } from '@/lib/tovernet/api';
import { money } from '@/lib/tovernet/money';
import { TOVERNET_PHONE } from '@/lib/tovernet/brand';
import { track } from '@/lib/tovernet/analytics';
import { studioFonts } from '@/components/tovernet/studio/fonts';
import {
  describeQuote, findPackage, priceQuote,
  type BuyerType, type PaymentOption, type QuoteDefinition, type QuoteSelection,
} from '@/lib/tovernet/quotes/pricing';
import QuoteCheckout from './QuoteCheckout';
import { useQuoteSession } from './useQuoteSession';
import s from './quote.module.css';

const zl = (minor: number) => money(minor);
/** 1 runda, 2–4 rundy, 5+ rund (12–14 rund). */
const rundy = (n: number) => `${n} ${n === 1 ? 'runda' : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? 'rundy' : 'rund'} poprawek`;
const storageKey = (def: QuoteDefinition) => `tv-quote:${def.id}:v${def.version}`;

function initialSelection(def: QuoteDefinition): QuoteSelection {
  return {
    packageKey: (def.packages.find((p) => p.recommended) ?? def.packages[0]).key,
    addedFeatures: [],
    extras: {},
    extraRounds: 0,
    buyerType: 'consumer',
    payment: 'instalments',
    planKey: (def.plans.find((p) => p.recommended) ?? def.plans[0]).key,
  };
}

function loadSelection(def: QuoteDefinition): QuoteSelection | null {
  try {
    const raw = window.localStorage.getItem(storageKey(def));
    if (!raw) return null;
    const sel = JSON.parse(raw) as QuoteSelection;
    priceQuote(def, sel); // drop anything the current definition refuses
    return sel;
  } catch {
    return null;
  }
}

export default function QuotePage({ def, slug }: { def: QuoteDefinition; slug: string }) {
  const [sel, setSel] = useState<QuoteSelection>(() => initialSelection(def));
  const [summaryOpen, setSummaryOpen] = useState(false);
  const [view, setView] = useState<'configure' | 'checkout' | 'paid'>('configure');
  const session = useQuoteSession(slug);
  const signedIn = session.state === 'signed_in';

  useEffect(() => {
    const saved = loadSelection(def);
    if (saved) setSel(saved);
  }, [def]);
  useEffect(() => {
    try { window.localStorage.setItem(storageKey(def), JSON.stringify(sel)); } catch { /* private mode: fine */ }
  }, [def, sel]);

  const price = useMemo(() => priceQuote(def, sel), [def, sel]);
  const pkg = findPackage(def, sel.packageKey);
  // PostHog context on every quote event (lib/tovernet/analytics prefixes tovernet_).
  const props = {
    quote: def.id, quote_version: def.version, quote_package: sel.packageKey, quote_payment: sel.payment,
    quote_buyer_type: sel.buyerType, quote_plan: sel.planKey, quote_total_minor: price.totalMinor,
    quote_first_minor: price.payments[0].amountMinor, quote_rounds: price.revisionRounds, quote_signed_in: signedIn,
  };
  const propsRef = useRef(props);
  propsRef.current = props;
  const update = (patch: Partial<QuoteSelection>, event?: string, extra: Record<string, unknown> = {}) => {
    setSel((cur) => ({ ...cur, ...patch }));
    if (event) track(event, { ...propsRef.current, ...extra });
  };

  // One view event per visit, once we know whether the personal link signed the visitor in.
  const viewed = useRef(false);
  useEffect(() => {
    if (session.state === 'loading' || viewed.current) return;
    viewed.current = true;
    track('quote_viewed', { ...propsRef.current, quote_signed_in: session.state === 'signed_in', quote_link_failed: session.state === 'anonymous' && session.linkFailed });
  }, [session]);

  // Back from a payment method that redirected (rare for BLIK and card): settle and show the result.
  useEffect(() => {
    if (session.state !== 'signed_in') return;
    const q = new URLSearchParams(window.location.search);
    const orderId = q.get('platnosc');
    const pi = q.get('payment_intent');
    if (!orderId || !pi) return;
    window.history.replaceState(null, '', window.location.pathname);
    void (async () => {
      try {
        const r = await functionAction<{ status: string }>('tovernetQuote.confirm', { orderId, paymentIntentId: pi }, (await session.accessToken()) ?? undefined);
        if (r.status === 'paid') { track('quote_payment_succeeded', { ...propsRef.current, via: 'redirect' }); setView('paid'); }
      } catch { /* the webhook settles it; staff sees it */ }
    })();
  }, [session]);

  const openCheckout = () => {
    track('quote_checkout_opened', props);
    setSummaryOpen(false);
    setView('checkout');
  };

  const choosePackage = (key: string) => {
    const next = findPackage(def, key);
    // Add-ons that the new package already includes are dropped, so they are never charged twice.
    update({ packageKey: key, addedFeatures: sel.addedFeatures.filter((f) => !next.includes.includes(f)) }, 'quote_package_selected', { quote_package: key });
  };
  const toggleFeature = (key: string) => {
    const on = !sel.addedFeatures.includes(key);
    update({ addedFeatures: on ? [...sel.addedFeatures, key] : sel.addedFeatures.filter((k) => k !== key) }, 'quote_feature_toggled', { feature: key, on });
  };
  const setExtra = (key: string, qty: number) => update({ extras: { ...sel.extras, [key]: qty } }, 'quote_extra_changed', { extra: key, quantity: qty });

  const validUntil = new Date(`${def.validUntil}T12:00:00`).toLocaleDateString('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' });
  const today = price.payments[0];
  const later = price.payments.slice(1);

  return (
    <div className={`${s.root} ${studioFonts}`}>
      <header className={s.bar}>
        <a className={s.logo} href="/"><i aria-hidden />Tovernet</a>
        <span className={s.barNote}>Oferta ważna do {validUntil}</span>
      </header>

      {view === 'checkout' && session.state === 'signed_in' && (
        <main className={s.main}>
          <QuoteCheckout def={def} slug={slug} sel={sel} price={price} email={session.email} accessToken={session.accessToken}
            props={props} onBuyerType={(t) => update({ buyerType: t }, 'quote_buyer_type_selected', { quote_buyer_type: t, step: 'checkout' })}
            onBack={() => setView('configure')} onPaid={() => setView('paid')} />
        </main>
      )}
      {view === 'paid' && (
        <main className={s.main}>
          <section className={`${s.step} ${s.done}`}>
            <h1 className={s.h1}>Dziękujemy, zaczynamy!</h1>
            <p className={s.body}>Pierwsza płatność jest opłacona. W ciągu 1 dnia roboczego odezwiemy się, żeby ustalić materiały i termin pierwszego podglądu strony.</p>
            <p className={s.body}>Pytania? Zadzwoń: <a href={TOVERNET_PHONE.href}>{TOVERNET_PHONE.label}</a> albo napisz: <a href="mailto:contact@tovernet.online">contact@tovernet.online</a>.</p>
          </section>
        </main>
      )}
      <main className={s.main} hidden={view !== 'configure'}>
        <section className={s.hero}>
          <p className={s.kicker}>Oferta dla hodowli {def.customer.kennel}</p>
          <h1 className={s.h1}>Strona, na której Twoje Westie wyglądają tak dobrze jak na wystawie</h1>
          <p className={s.lead}>Dzień dobry, {def.customer.greetingName}.</p>
          {def.intro.map((p) => <p key={p} className={s.body}>{p}</p>)}
        </section>

        <Guarantee rounds={price.revisionRounds} />

        <div className={s.layout}>
          <div className={s.steps}>
            <Step n={1} title="Wybierz wersję strony">
              <div className={s.pkgs} role="radiogroup" aria-label="Wersja strony">
                {def.packages.map((p) => {
                  const on = p.key === sel.packageKey;
                  return (
                    <button key={p.key} type="button" role="radio" aria-checked={on} onClick={() => choosePackage(p.key)}
                      className={`${s.card} ${on ? s.cardOn : ''}`}>
                      {p.recommended && <span className={s.badge}>Polecamy</span>}
                      <span className={s.cardHead}><b>{p.name}</b><Radio on={on} /></span>
                      <span className={s.cardHeadline}>{p.headline}</span>
                      <span className={s.price}>{zl(p.priceMinor)}</span>
                      <span className={s.raty}>albo w 10 płatnościach · bez odsetek</span>
                      <ul className={s.facts}>
                        {p.facts.map((f) => <li key={f}><Check size={15} aria-hidden />{f}</li>)}
                        <li><Check size={15} aria-hidden />{rundy(p.revisionRounds)}</li>
                      </ul>
                    </button>
                  );
                })}
              </div>
            </Step>

            <Step n={2} title="Dopasuj do swojej hodowli" note="Wszystko w zaznaczonej wersji jest już w cenie. Resztę możesz dodać.">
              <ul className={s.features}>
                {def.features.map((f) => {
                  const included = pkg.includes.includes(f.key);
                  const added = sel.addedFeatures.includes(f.key);
                  const canAdd = !included && f.addonMinor !== null;
                  if (!included && !canAdd) return null;
                  return (
                    <li key={f.key} className={`${s.feature} ${included ? s.featureIn : ''}`}>
                      <div>
                        <b>{f.name}</b>
                        <span>{f.description}</span>
                      </div>
                      {included ? (
                        <span className={s.inPrice}><Check size={15} aria-hidden />w cenie</span>
                      ) : (
                        <label className={s.toggle}>
                          <input type="checkbox" checked={added} onChange={() => toggleFeature(f.key)} />
                          <span>+ {zl(f.addonMinor!)}</span>
                        </label>
                      )}
                    </li>
                  );
                })}
              </ul>

              <h3 className={s.h3}>Dodatki</h3>
              <ul className={s.features}>
                {def.extras.map((e) => (
                  <li key={e.key} className={s.feature}>
                    <div>
                      <b>{e.name}</b>
                      <span>{e.description} {zl(e.unitMinor)}{e.unit ? ` ${e.unit}` : ''}.</span>
                    </div>
                    <Stepper value={sel.extras[e.key] ?? 0} max={e.maxQuantity} onChange={(q) => setExtra(e.key, q)} label={e.name} />
                  </li>
                ))}
                <li className={s.feature}>
                  <div>
                    <b>Dodatkowe rundy poprawek</b>
                    <span>W cenie masz {pkg.revisionRounds}. Każda kolejna {zl(def.roundPriceMinor)}. Możesz też dokupić ją później.</span>
                  </div>
                  <Stepper value={sel.extraRounds} max={def.maxExtraRounds} onChange={(q) => update({ extraRounds: q }, 'quote_rounds_changed', { extra_rounds: q })} label="Dodatkowe rundy poprawek" />
                </li>
              </ul>

              <details className={s.always}>
                <summary>Zawsze w cenie, w każdej wersji <ChevronDown size={16} aria-hidden /></summary>
                <ul>{def.alwaysIncluded.map((a) => <li key={a}><Check size={15} aria-hidden />{a}</li>)}</ul>
              </details>
            </Step>

            <Step n={3} title="Jak chcesz zapłacić za stronę" note="Cena strony jest ta sama przy każdej formie płatności. Bez odsetek i bez dodatkowych opłat.">
              <div className={s.seg} role="radiogroup" aria-label="Kupuję jako">
                {([['consumer', 'Kupuję prywatnie'], ['business', 'Kupuję jako firma']] as [BuyerType, string][]).map(([k, label]) => (
                  <button key={k} type="button" role="radio" aria-checked={sel.buyerType === k} onClick={() => update({ buyerType: k }, 'quote_buyer_type_selected', { quote_buyer_type: k })}>{label}</button>
                ))}
              </div>
              <div className={s.payGrid} role="radiogroup" aria-label="Forma płatności">
                {([
                  ['instalments', 'W 10 płatnościach', sel.buyerType === 'consumer'
                    ? `${zl(def.instalments.consumerFirstMinor)} na start, potem 9 płatności co miesiąc`
                    : '10 równych płatności co miesiąc'],
                  ['split', 'Połowa teraz, połowa po akceptacji', 'Drugą część płacisz, gdy strona Ci się podoba'],
                  ['full', 'Całość od razu', 'Jedna płatność przy zamówieniu'],
                ] as [PaymentOption, string, string][]).map(([k, label, hint]) => (
                  <button key={k} type="button" role="radio" aria-checked={sel.payment === k} onClick={() => update({ payment: k }, 'quote_payment_selected', { quote_payment: k })}
                    className={`${s.card} ${s.payCard} ${sel.payment === k ? s.cardOn : ''}`}>
                    <span className={s.cardHead}><b>{label}</b><Radio on={sel.payment === k} /></span>
                    <span className={s.raty}>{hint}</span>
                  </button>
                ))}
              </div>
              {sel.payment === 'instalments' && (
                <p className={s.note}>Kolejne płatności zaczynają się dopiero miesiąc po tym, jak zaakceptujesz gotową stronę. Resztę możesz spłacić w każdej chwili, bez opłat. To płatność za stronę, nie abonament: po 10 płatnościach strona jest w pełni opłacona.</p>
              )}
              <Schedule payments={price.payments} />
            </Step>

            <Step n={4} title="Opieka po publikacji" note="Osobna, miesięczna usługa. Zaczyna się w dniu publikacji strony. Możesz ją zmienić albo zawiesić, a płatności za stronę biegną niezależnie.">
              <div className={s.pkgs} role="radiogroup" aria-label="Plan po publikacji">
                {def.plans.map((p) => {
                  const on = p.key === sel.planKey;
                  return (
                    <button key={p.key} type="button" role="radio" aria-checked={on} onClick={() => update({ planKey: p.key }, 'quote_plan_selected', { quote_plan: p.key })}
                      className={`${s.card} ${on ? s.cardOn : ''}`}>
                      {p.recommended && <span className={s.badge}>Polecamy</span>}
                      <span className={s.cardHead}><b>{p.name}</b><Radio on={on} /></span>
                      <span className={s.price}>{zl(p.monthlyMinor)}<small>/mies.</small></span>
                      <span className={s.cardHeadline}>{p.tagline}</span>
                      <ul className={s.facts}>{p.points.map((x) => <li key={x}><Check size={15} aria-hidden />{x}</li>)}</ul>
                    </button>
                  );
                })}
              </div>
              <p className={s.note}><b>Przerwa:</b> jeśli kiedyś zechcesz zrobić przerwę, plan możesz zawiesić za 0 zł. Strona jest wtedy wyłączona, ale konto, dane i domena czekają na Ciebie przez 12 miesięcy.</p>
            </Step>

            <Process />
            {signedIn ? (
              <section id="akceptacja" className={`${s.step} ${s.ready}`}>
                <h2 className={s.h2}>Gotowe? Zamów stronę</h2>
                <p className={s.stepNote}>Podasz dane do zamówienia i zapłacisz pierwszą płatność, {zl(price.payments[0].amountMinor)}. Potem od razu zaczynamy.</p>
                <button type="button" className={s.cta} onClick={openCheckout}>Przejdź do zamówienia</button>
              </section>
            ) : (
              <Accept def={def} sel={sel} price={price} linkFailed={session.state === 'anonymous' && session.linkFailed} props={props} />
            )}
          </div>

          <aside className={`${s.summary} ${summaryOpen ? s.summaryOpen : ''}`} aria-label="Podsumowanie">
            <button type="button" className={s.summaryToggle} onClick={() => setSummaryOpen((o) => !o)} aria-expanded={summaryOpen}>
              <span>Dziś <b>{zl(today.amountMinor)}</b></span>
              <span className={s.summaryTotal}>Strona {zl(price.totalMinor)}<ChevronDown size={16} aria-hidden /></span>
            </button>
            <div className={s.summaryBody}>
              <h2 className={s.sumH}>Twoja strona</h2>
              <ul className={s.lines}>
                {price.lines.map((l) => <li key={l.key}><span>{l.label}</span><span>{zl(l.amountMinor)}</span></li>)}
              </ul>
              <p className={s.sumRow}><span>Razem za stronę</span><b>{zl(price.totalMinor)}</b></p>
              <p className={s.sumSmall}>{rundy(price.revisionRounds)} · cena końcowa, bez VAT (zwolnienie podmiotowe)</p>

              <h2 className={s.sumH}>Jak płacisz</h2>
              <p className={s.sumRow}><span>Dziś</span><b className={s.big}>{zl(today.amountMinor)}</b></p>
              {later.length > 0 && (
                <p className={s.sumSmall}>
                  {later.length === 1
                    ? `Potem ${zl(later[0].amountMinor)} ${later[0].when}.`
                    : `Potem ${later.length} płatności co miesiąc, od miesiąca po akceptacji strony.`}
                </p>
              )}

              <h2 className={s.sumH}>Plan po publikacji</h2>
              <p className={s.sumRow}><span>{price.plan.name}</span><b>{zl(price.plan.monthlyMinor)}/mies.</b></p>
              <p className={s.sumSmall}>Osobno od płatności za stronę. Od dnia publikacji.</p>

              {signedIn
                ? <button type="button" className={s.cta} onClick={openCheckout}>Przejdź do zamówienia</button>
                : <a className={s.cta} href="#akceptacja" onClick={() => setSummaryOpen(false)}>Wybieram tę wersję</a>}
            </div>
          </aside>
        </div>
      </main>

      <footer className={s.footer}>
        <p>Tovernet Sp. z o.o., KRS 0001211630, NIP 7322228540 · Pytania: <a href={TOVERNET_PHONE.href}>{TOVERNET_PHONE.label}</a> · <a href="mailto:contact@tovernet.online">contact@tovernet.online</a></p>
      </footer>
    </div>
  );
}

function Step({ n, title, note, children }: { n: number; title: string; note?: string; children: React.ReactNode }) {
  return (
    <section className={s.step}>
      <h2 className={s.h2}><span className={s.stepN}>{n}</span>{title}</h2>
      {note && <p className={s.stepNote}>{note}</p>}
      {children}
    </section>
  );
}

function Radio({ on }: { on: boolean }) {
  return <span className={`${s.radio} ${on ? s.radioOn : ''}`} aria-hidden><Check size={14} /></span>;
}

function Stepper({ value, max, onChange, label }: { value: number; max: number; onChange: (v: number) => void; label: string }) {
  return (
    <span className={s.stepper}>
      <button type="button" onClick={() => onChange(Math.max(0, value - 1))} disabled={value === 0} aria-label={`${label}: mniej`}><Minus size={15} /></button>
      <output aria-live="polite">{value}</output>
      <button type="button" onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label={`${label}: więcej`}><Plus size={15} /></button>
    </span>
  );
}

function Schedule({ payments }: { payments: { seq: number; amountMinor: number; when: string }[] }) {
  const [open, setOpen] = useState(false);
  const shown = open ? payments : payments.slice(0, 3);
  return (
    <div className={s.schedule}>
      <ol>
        {shown.map((p) => <li key={p.seq}><span>{p.seq}. {p.when}</span><b>{zl(p.amountMinor)}</b></li>)}
      </ol>
      {payments.length > 3 && (
        <button type="button" className={s.linkBtn} onClick={() => setOpen((o) => !o)}>
          {open ? 'Zwiń harmonogram' : `Pokaż wszystkie ${payments.length} płatności`}
        </button>
      )}
    </div>
  );
}

function Guarantee({ rounds }: { rounds: number }) {
  return (
    <section className={s.guarantee} aria-labelledby="gwarancja">
      <ShieldCheck size={34} aria-hidden className={s.gIcon} />
      <div>
        <h2 id="gwarancja" className={s.gH}>Gwarantujemy, że Twoja strona będzie Ci się podobać</h2>
        <p>Zanim cokolwiek opublikujemy, zobaczysz prawdziwą stronę: działający podgląd na telefonie i komputerze, z Twoimi psami i zdjęciami. Uwagi zbierasz w jednym miejscu, my je wprowadzamy i pokazujemy nową wersję. W tej konfiguracji masz {rundy(rounds)}.</p>
        <p>Jeśli po wykorzystaniu rund strona nadal nie będzie taka, jak ustaliliśmy, możesz zrezygnować przed publikacją. Oddajemy wtedy wszystkie wpłaty za stronę w ciągu 14 dni. Kolejne płatności zaczynają się dopiero po Twojej akceptacji.</p>
        <details className={s.small}>
          <summary>Dokładne zasady gwarancji</summary>
          <ul>
            <li>Gwarancja działa do akceptacji strony do publikacji.</li>
            <li>Rundę uważamy za wykorzystaną także wtedy, gdy przez 14 dni od udostępnienia podglądu nie zgłosisz uwag.</li>
            <li>Nie obejmuje kosztów, które ponieśliśmy za Twoją zgodą u innych firm (np. rejestracji domeny na Ciebie), ani dodatkowo zamówionych nowych funkcji.</li>
            <li>Po zwrocie nie publikujemy strony, a projekt zostaje u nas. Twoje zdjęcia i materiały oddajemy albo usuwamy.</li>
            <li>Z gwarancji można skorzystać raz. Nie ogranicza ona Twoich praw wynikających z przepisów.</li>
          </ul>
        </details>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className={s.step}>
      <h2 className={s.h2}>Jak wygląda współpraca</h2>
      <ol className={s.process}>
        <li><b>Materiały</b><span>Wysyłasz zdjęcia i informacje o psach w panelu klienta. Pomożemy, jeśli czegoś brakuje.</span></li>
        <li><b>Podgląd</b><span>Pokazujemy działającą stronę pod roboczym adresem, na telefonie i komputerze.</span></li>
        <li><b>Rundy poprawek</b><span>Zbierasz wszystkie uwagi, zrzuty ekranu i pomysły w jedno zgłoszenie. Wprowadzamy je i publikujemy nowy podgląd.</span></li>
        <li><b>Akceptacja i publikacja</b><span>Gdy strona Ci się podoba, akceptujesz ją, a my publikujemy ją pod Twoją domeną.</span></li>
      </ol>
      <div className={s.kinds}>
        <p><b>Poprawka</b> – zrobiliśmy coś inaczej, niż ustaliliśmy. Naprawiamy bezpłatnie, nie zużywa rundy.</p>
        <p><b>Runda poprawek</b> – zmiany w ustalonym zakresie: kolory, układ, teksty, zdjęcia, kolejność.</p>
        <p><b>Nowa funkcja</b> – coś spoza ustalonego zakresu. Wyceniamy osobno, zanim cokolwiek zrobimy.</p>
      </div>
    </section>
  );
}

type Form = { name: string; email: string; phone: string; company: string; nip: string; address: string; message: string; agree: boolean };
const EMPTY: Form = { name: '', email: '', phone: '', company: '', nip: '', address: '', message: '', agree: false };

function Accept({ def, sel, price, linkFailed, props }: { def: QuoteDefinition; sel: QuoteSelection; price: ReturnType<typeof priceQuote>; linkFailed: boolean; props: Record<string, unknown> }) {
  const [f, setF] = useState<Form>(EMPTY);
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((x) => ({ ...x, [k]: v }));
  const business = sel.buyerType === 'business';
  const nipOk = !business || /^\d{10}$/.test(f.nip.replace(/[\s-]/g, ''));
  const ready = f.name.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim()) && f.address.trim() && nipOk && (!business || f.company.trim()) && f.agree;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ready || state === 'sending') return;
    setState('sending');
    const buyer = business
      ? `Kupujący: firma ${f.company.trim()}, NIP ${f.nip.replace(/[\s-]/g, '')}, ${f.address.trim()}`
      : `Kupujący: osoba prywatna, ${f.name.trim()}, ${f.address.trim()}`;
    const notes = [describeQuote(def, sel, price, money), '', buyer, f.message.trim() && `Wiadomość: ${f.message.trim()}`].filter(Boolean).join('\n');
    try {
      await publicAction('tovernetLead.submit', {
        source: `quote:${def.id}:v${def.version}`,
        kennelName: def.customer.kennel,
        breed: def.customer.breed,
        contactName: f.name.trim(),
        email: f.email.trim(),
        phone: f.phone.trim(),
        notes,
      });
      setState('sent');
      track('quote_inquiry_sent', props);
    } catch {
      setState('error');
      track('quote_inquiry_failed', props);
    }
  };

  if (state === 'sent') {
    return (
      <section id="akceptacja" className={`${s.step} ${s.done}`}>
        <h2 className={s.h2}>Dziękujemy!</h2>
        <p className={s.body}>Mamy Twój wybór. W ciągu 1 dnia roboczego wyślemy na {f.email.trim()} umowę do akceptacji i link do pierwszej płatności ({zl(price.payments[0].amountMinor)}). Do tego czasu nic nie płacisz.</p>
      </section>
    );
  }

  return (
    <section id="akceptacja" className={s.step}>
      <h2 className={s.h2}>Wybieram tę wersję</h2>
      <p className={s.stepNote}>{linkFailed
        ? 'Ten osobisty link wygasł albo oferta jest już opłacona. Wyślij nam swój wybór, a odezwiemy się z nowym linkiem.'
        : 'Zamówić i zapłacić możesz z osobistego linku w e-mailu od nas. Możesz też wysłać nam swój wybór i pytania, nic nie płacisz.'}</p>
      <form className={s.form} onSubmit={submit} noValidate>
        <label>Imię i nazwisko<input value={f.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" required /></label>
        <label>E-mail<input type="email" value={f.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" required /></label>
        <label>Telefon <small>(opcjonalnie)</small><input type="tel" value={f.phone} onChange={(e) => set('phone', e.target.value)} autoComplete="tel" /></label>
        {business && (
          <>
            <label>Nazwa firmy<input value={f.company} onChange={(e) => set('company', e.target.value)} autoComplete="organization" required /></label>
            <label>NIP<input value={f.nip} onChange={(e) => set('nip', e.target.value)} inputMode="numeric" required aria-invalid={!nipOk && f.nip.length > 0} />
              {!nipOk && f.nip.length > 0 && <small className={s.err}>NIP ma 10 cyfr.</small>}</label>
          </>
        )}
        <label className={s.wide}>{business ? 'Adres firmy' : 'Adres (do umowy i faktury)'}<input value={f.address} onChange={(e) => set('address', e.target.value)} autoComplete="street-address" required /></label>
        <label className={s.wide}>Wiadomość <small>(opcjonalnie)</small><textarea rows={3} value={f.message} onChange={(e) => set('message', e.target.value)} placeholder="Np. termin, na którym Ci zależy, albo pytanie" /></label>
        <label className={`${s.wide} ${s.check}`}>
          <input type="checkbox" checked={f.agree} onChange={(e) => set('agree', e.target.checked)} />
          <span>Proszę o przygotowanie umowy dla wybranej konfiguracji. Dane przetwarzamy, żeby odpowiedzieć na to zgłoszenie (<a href="/pl/polityka-prywatnosci/" target="_blank" rel="noreferrer">polityka prywatności</a>).</span>
        </label>
        {!business && <p className={`${s.wide} ${s.sumSmall}`}>Jako osoba prywatna możesz odstąpić od umowy w ciągu 14 dni, zgodnie z przepisami. Szczegóły będą w umowie.</p>}
        <button type="submit" className={`${s.cta} ${s.wide}`} disabled={!ready || state === 'sending'}>
          {state === 'sending' ? 'Wysyłam…' : `Wybieram: ${findPackage(def, sel.packageKey).name}, ${zl(price.totalMinor)}`}
        </button>
        {state === 'error' && (
          <p className={`${s.wide} ${s.err}`}>Nie udało się wysłać. Spróbuj ponownie albo napisz na <a href="mailto:contact@tovernet.online">contact@tovernet.online</a>.</p>
        )}
      </form>
    </section>
  );
}
