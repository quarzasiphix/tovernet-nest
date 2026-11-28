'use client';

// Personal offer page, second design (offers with OfferContent; ksiegai docs/plans/tovernet/
// 30-custom-offers.md § 6c). Order follows the customer's questions: what will I get and can I
// trust it, which version, what can I add, how is it designed, what happens after publication,
// how do I pay, what next. Prices come from pricing.ts only; copy from copy.ts and the content.
// Offers without content still use QuotePage (first design).

import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { ArrowUpRight, Check, ChevronDown, Minus, Pause, Plus, ShieldCheck } from 'lucide-react';
import { functionAction, publicAction } from '@/lib/tovernet/api';
import { money as zl } from '@/lib/tovernet/money';
import { TOVERNET_PHONE } from '@/lib/tovernet/brand';
import { track } from '@/lib/tovernet/analytics';
import { studioFonts } from '@/components/tovernet/studio/fonts';
import {
  describeQuote, findPackage, instalmentAmounts, priceQuote, schedule,
  type BuyerType, type PaymentOption, type QuoteDefinition, type QuotePrice, type QuoteSelection,
} from '@/lib/tovernet/quotes/pricing';
import { OFFER_COPY, fmtDate, type OfferCopy } from '@/lib/tovernet/quotes/copy';
import type { OfferContent } from '@/lib/tovernet/quotes/offer';
import QuoteCheckout from './QuoteCheckout';
import { useQuoteSession } from './useQuoteSession';
import s from './quote.module.css';
import o from './offer.module.css';

type Props = Record<string, unknown>;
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

export default function OfferPage({ def, content, slug }: { def: QuoteDefinition; content: OfferContent; slug: string }) {
  const c = OFFER_COPY[content.voice];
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
  // PostHog context on every quote event (lib/tovernet/analytics prefixes tovernet_).
  const props = {
    quote: def.id, quote_version: def.version, quote_design: 2, quote_package: sel.packageKey, quote_payment: sel.payment,
    quote_buyer_type: sel.buyerType, quote_plan: sel.planKey, quote_total_minor: price.totalMinor,
    quote_first_minor: price.payments[0].amountMinor, quote_rounds: price.revisionRounds, quote_signed_in: signedIn,
  };
  const propsRef = useRef(props);
  propsRef.current = props;
  const update = (patch: Partial<QuoteSelection>, event?: string, extra: Props = {}) => {
    setSel((cur) => ({ ...cur, ...patch }));
    if (event) track(event, { ...propsRef.current, ...extra });
  };
  const trackOnce = useRef<Record<string, boolean>>({});
  const trackFirst = (event: string, extra: Props = {}) => {
    const key = `${event}:${JSON.stringify(extra)}`;
    if (trackOnce.current[key]) return;
    trackOnce.current[key] = true;
    track(event, { ...propsRef.current, ...extra });
  };

  // One view event per visit, once we know whether the personal link signed the visitor in.
  const viewed = useRef(false);
  useEffect(() => {
    if (session.state === 'loading' || viewed.current) return;
    viewed.current = true;
    track('quote_viewed', { ...propsRef.current, quote_signed_in: session.state === 'signed_in', quote_link_failed: session.state === 'anonymous' && session.linkFailed });
  }, [session]);

  // How far people read: one event per section, the first time a third of it is on screen.
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const seen: Record<string, boolean> = {};
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      const id = (e.target as HTMLElement).id;
      if (!e.isIntersecting || seen[id]) return;
      seen[id] = true;
      track('quote_section_viewed', { ...propsRef.current, section: id });
    }), { threshold: 0.33 });
    document.querySelectorAll('[data-offer-section]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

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

  const validUntil = fmtDate(def.validUntil);

  return (
    <div className={`${s.root} ${studioFonts}`}>
      <header className={s.bar}>
        <a className={s.logo} href="/"><i aria-hidden />Tovernet</a>
        <span className={s.barNote}>{c.nav.validUntil(validUntil)}</span>
      </header>

      {view === 'checkout' && session.state === 'signed_in' && (
        <main className={s.main}>
          <QuoteCheckout voice={content.voice} def={def} slug={slug} sel={sel} price={price} email={session.email} accessToken={session.accessToken}
            props={props} onBuyerType={(t) => update({ buyerType: t }, 'quote_buyer_type_selected', { quote_buyer_type: t, step: 'checkout' })}
            onBack={() => setView('configure')} onPaid={() => setView('paid')} />
        </main>
      )}
      {view === 'paid' && (
        <main className={s.main}>
          <section className={`${s.step} ${s.done}`}>
            <h1 className={s.h1}>{c.paid.title}</h1>
            <p className={s.body}>{c.paid.text}</p>
            <p className={s.body}>{c.paid.contact} <a href={TOVERNET_PHONE.href}>{TOVERNET_PHONE.label}</a> {c.paid.or} <a href="mailto:contact@tovernet.online">contact@tovernet.online</a>.</p>
          </section>
        </main>
      )}

      <main className={s.main} hidden={view !== 'configure'}>
        <Hero c={c} content={content} def={def} />
        <Guarantee c={c} rounds={price.revisionRounds} onOpen={() => trackFirst('quote_terms_opened', { part: 'guarantee' })} />

        <div className={s.layout}>
          <div className={s.steps}>
            <Request content={content} />
            {content.panel && <Panel content={content} def={def} price={price} />}
            <Packages c={c} def={def} content={content} sel={sel} onChoose={choosePackage} />
            <Customise c={c} def={def} sel={sel} price={price} update={update} onOpen={() => trackFirst('quote_addons_opened')} />
            <Design c={c} content={content} kennel={def.customer.kennel} dirs={content.packages[sel.packageKey]?.designDirections ?? 1}
              onPortfolio={(name) => track('quote_portfolio_clicked', { ...propsRef.current, project: name })} />
            <Process c={c} def={def} />
            <Plans c={c} def={def} sel={sel} onChoose={(k) => update({ planKey: k }, 'quote_plan_selected', { quote_plan: k })} />
            <Payments c={c} def={def} sel={sel} price={price}
              onBuyer={(t) => update({ buyerType: t }, 'quote_buyer_type_selected', { quote_buyer_type: t })}
              onPayment={(p) => update({ payment: p }, 'quote_payment_selected', { quote_payment: p })}
              onSchedule={() => trackFirst('quote_schedule_expanded')} />

            {signedIn ? (
              <section id="zamowienie" data-offer-section className={`${s.step} ${s.ready}`}>
                <p className={o.kicker}>{c.next.kicker}</p>
                <h2 className={s.h2}>{c.next.signedIn.title}</h2>
                <p className={s.stepNote}>{c.next.signedIn.text(zl(price.payments[0].amountMinor))}</p>
                <button type="button" className={s.cta} onClick={openCheckout}>{c.next.signedIn.cta}</button>
              </section>
            ) : (
              <Inquiry c={c} def={def} sel={sel} price={price} linkFailed={session.state === 'anonymous' && session.linkFailed} props={props} />
            )}

            <Terms c={c} def={def} content={content} onOpen={(part) => trackFirst('quote_terms_opened', { part })} />
          </div>

          <Summary c={c} price={price} sel={sel} signedIn={signedIn} open={summaryOpen}
            onToggle={() => setSummaryOpen((x) => !x)} onCheckout={openCheckout} onClose={() => setSummaryOpen(false)} />
        </div>
      </main>

      <footer className={s.footer}>
        <p>Tovernet Sp. z o.o., KRS 0001211630, NIP 7322228540 · <a href={TOVERNET_PHONE.href}>{TOVERNET_PHONE.label}</a> · <a href="mailto:contact@tovernet.online">contact@tovernet.online</a></p>
      </footer>
    </div>
  );
}

// ---------------------------------------------------------------------------------------------

function Section({ id, kicker, title, intro, children, className = '' }: { id: string; kicker?: string; title: string; intro?: ReactNode; children?: ReactNode; className?: string }) {
  return (
    <section id={id} data-offer-section className={`${o.section} ${className}`} aria-labelledby={`${id}-h`}>
      {kicker && <p className={o.kicker}>{kicker}</p>}
      <h2 id={`${id}-h`} className={o.h2}>{title}</h2>
      {intro && <p className={o.intro}>{intro}</p>}
      {children}
    </section>
  );
}

function Radio({ on }: { on: boolean }) {
  return <span className={`${s.radio} ${on ? s.radioOn : ''}`} aria-hidden><Check size={14} /></span>;
}

function Hero({ c, content, def }: { c: OfferCopy; content: OfferContent; def: QuoteDefinition }) {
  const cheapest = Math.min(...def.packages.map((p) => p.priceMinor));
  return (
    <section id="start" data-offer-section className={o.hero}>
      <p className={o.kicker}>{content.hero.kicker}</p>
      <h1 className={s.h1}>{content.hero.title}</h1>
      <p className={s.lead}>{content.hero.greeting}</p>
      {content.hero.paragraphs.map((p) => <p key={p} className={s.body}>{p}</p>)}
      <ul className={o.pills}>
        {c.reassurance.map((r) => <li key={r}><Check size={15} aria-hidden />{r}</li>)}
      </ul>
      <nav className={o.jump} aria-label="Spis treści">
        <a href="#wersje">Wersje i ceny</a>
        <a href="#projekt">Projekt</a>
        <a href="#opieka">Opieka</a>
        <a href="#platnosc">Płatność</a>
        <a href="#warunki">Warunki</a>
      </nav>
      <p className={o.heroPrice}>Strona od <b>{zl(cheapest)}</b>, jednorazowo albo w 10 płatnościach.</p>
    </section>
  );
}

function Guarantee({ c, rounds, onOpen }: { c: OfferCopy; rounds: number; onOpen: () => void }) {
  return (
    <section id="gwarancja" data-offer-section className={s.guarantee} aria-labelledby="gwarancja-h">
      <ShieldCheck size={34} aria-hidden className={s.gIcon} />
      <div>
        <h2 id="gwarancja-h" className={s.gH}>{c.guarantee.title}</h2>
        <p>{c.guarantee.lead}</p>
        <p>{c.guarantee.refund(rounds)}</p>
        <details className={s.small} onToggle={(e) => (e.currentTarget as HTMLDetailsElement).open && onOpen()}>
          <summary>{c.guarantee.termsTitle}</summary>
          <ul>{c.guarantee.terms.map((t) => <li key={t}>{t}</li>)}</ul>
        </details>
      </div>
    </section>
  );
}

function Request({ content }: { content: OfferContent }) {
  return (
    <Section id="zapytanie" kicker={OFFER_COPY[content.voice].request.kicker} title={content.request.title}>
      <ul className={o.request}>
        {content.request.items.map((i) => (
          <li key={i.asked}><Check size={18} aria-hidden /><div><b>{i.asked}</b><span>{i.answer}</span></div></li>
        ))}
      </ul>
      <p className={o.verdict}>{content.request.verdict}</p>
    </Section>
  );
}

function Panel({ content, def, price }: { content: OfferContent; def: QuoteDefinition; price: QuotePrice }) {
  const panel = content.panel!;
  const firstWith = (feature: string) => def.packages.find((p) => p.includes.includes(feature));
  return (
    <Section id="panel" kicker="Panel" title={panel.title} intro={panel.intro}>
      <div className={o.panelGrid}>
        <ul className={o.abilities}>
          {panel.abilities.map((a) => {
            const on = !a.feature || price.features.includes(a.feature);
            const pkg = a.feature ? firstWith(a.feature) : undefined;
            return (
              <li key={a.title} className={on ? '' : o.off}>
                <span className={o.abIcon} aria-hidden>{on ? <Check size={15} /> : <Plus size={15} />}</span>
                <div>
                  <b>{a.title}</b>
                  <span>{a.text}</span>
                  {!on && pkg && <em>W wersji {pkg.name} albo jako dodatek</em>}
                </div>
              </li>
            );
          })}
        </ul>
        <figure className={o.demo} aria-label="Przykładowy wygląd panelu">
          <div className={o.demoBar}><i /><i /><i /><span>Panel · {panel.demo.kennel}</span></div>
          <div className={o.demoBody}>
            <p className={o.demoH}>Psy i mioty <span>+ Dodaj</span></p>
            {panel.demo.rows.map((r) => (
              <div key={r.name} className={o.demoRow}>
                <span className={o.demoAvatar} aria-hidden />
                <div><b>{r.name}</b><small>{r.meta}</small></div>
                <em>{r.status}</em>
              </div>
            ))}
          </div>
          <figcaption>{panel.note}</figcaption>
        </figure>
      </div>
    </Section>
  );
}

function Packages({ c, def, content, sel, onChoose }: { c: OfferCopy; def: QuoteDefinition; content: OfferContent; sel: QuoteSelection; onChoose: (k: string) => void }) {
  const names = new Map(def.features.map((f) => [f.key, f.name]));
  return (
    <Section id="wersje" kicker={c.packages.kicker} title={c.packages.title} intro={c.packages.intro}>
      <div className={o.pkgs} role="radiogroup" aria-label={c.packages.title}>
        {def.packages.map((p, i) => {
          const on = p.key === sel.packageKey;
          const story = content.packages[p.key];
          const a = instalmentAmounts(p.priceMinor, sel.buyerType, def.instalments.count, def.instalments.consumerFirstMinor);
          const consumer = sel.buyerType === 'consumer';
          const rest = consumer ? a.slice(1) : a;
          const exact = rest.every((x) => x === rest[0]);
          const prev = i > 0 ? def.packages[i - 1] : null;
          const added = prev ? p.includes.filter((k) => !prev.includes.includes(k)) : p.includes;
          return (
            <button key={p.key} type="button" role="radio" aria-checked={on} onClick={() => onChoose(p.key)} className={`${s.card} ${o.pkg} ${on ? s.cardOn : ''}`}>
              {p.recommended && <span className={s.badge}>{c.packages.recommended}</span>}
              <span className={s.cardHead}><b>{p.name}</b><Radio on={on} /></span>
              <span className={s.cardHeadline}>{p.headline}</span>
              <span className={s.price}>{zl(p.priceMinor)}</span>
              <span className={s.raty}>{consumer
                ? c.packages.instalmentLine.consumer(zl(a[0]), zl(rest[0]), exact)
                : c.packages.instalmentLine.business(zl(rest[0]), exact)}</span>
              {story && <span className={o.forWhom}>{story.forWhom}</span>}
              <ul className={s.facts}>
                {story && <li><Check size={15} aria-hidden />{c.packages.designedPages(story.designedPages)}</li>}
                {story && <li><Check size={15} aria-hidden />{c.packages.directions(story.designDirections)}</li>}
                {story && <li><Check size={15} aria-hidden />{c.packages.languages(story.languages)}</li>}
                <li><Check size={15} aria-hidden />{c.packages.rounds(p.revisionRounds)}</li>
                <li><Check size={15} aria-hidden />{c.packages.unlimited}</li>
              </ul>
              <span className={o.adds}>
                {prev ? <>Wszystko z wersji {prev.name}, a do tego: </> : <>{c.packages.included}: </>}
                {added.map((k) => names.get(k) ?? k).join(', ')}
              </span>
            </button>
          );
        })}
      </div>
      <p className={o.fine}>{c.packages.instalmentNote[sel.buyerType]} Dokładne kwoty w części <a href="#platnosc">Płatność</a>.</p>
    </Section>
  );
}

function Customise({ c, def, sel, price, update, onOpen }: {
  c: OfferCopy; def: QuoteDefinition; sel: QuoteSelection; price: QuotePrice;
  update: (patch: Partial<QuoteSelection>, event?: string, extra?: Props) => void; onOpen: () => void;
}) {
  const pkg = findPackage(def, sel.packageKey);
  const addons = def.features.filter((f) => !pkg.includes.includes(f.key) && f.addonMinor !== null);
  const chosen = price.lines.filter((l) => l.kind !== 'package').length;
  const toggle = (key: string) => {
    const on = !sel.addedFeatures.includes(key);
    update({ addedFeatures: on ? [...sel.addedFeatures, key] : sel.addedFeatures.filter((k) => k !== key) }, 'quote_feature_toggled', { feature: key, on });
  };
  return (
    <section id="dodatki" data-offer-section className={o.section}>
      <details className={o.customise} open={chosen > 0 || undefined} onToggle={(e) => (e.currentTarget as HTMLDetailsElement).open && onOpen()}>
        <summary>
          <span><b>{c.customise.title}</b><small>{c.customise.intro}</small></span>
          <ChevronDown size={18} aria-hidden />
        </summary>
        {addons.length > 0 && (
          <>
            <h3 className={s.h3}>{c.customise.features}</h3>
            <ul className={s.features}>
              {addons.map((f) => (
                <li key={f.key} className={s.feature}>
                  <div><b>{f.name}</b><span>{f.description}</span></div>
                  <label className={s.toggle}>
                    <input type="checkbox" checked={sel.addedFeatures.includes(f.key)} onChange={() => toggle(f.key)} />
                    <span>+ {zl(f.addonMinor!)}</span>
                  </label>
                </li>
              ))}
            </ul>
          </>
        )}
        <h3 className={s.h3}>{c.customise.extras}</h3>
        <ul className={s.features}>
          {def.extras.map((e) => (
            <li key={e.key} className={s.feature}>
              <div><b>{e.name}</b><span>{e.description} {zl(e.unitMinor)}{e.unit ? ` ${e.unit}` : ''}.</span></div>
              <Stepper c={c} value={sel.extras[e.key] ?? 0} max={e.maxQuantity} label={e.name}
                onChange={(q) => update({ extras: { ...sel.extras, [e.key]: q } }, 'quote_extra_changed', { extra: e.key, quantity: q })} />
            </li>
          ))}
          <li className={s.feature}>
            <div><b>{c.customise.extraRounds}</b><span>{c.customise.extraRoundsText(pkg.revisionRounds, zl(def.roundPriceMinor))}</span></div>
            <Stepper c={c} value={sel.extraRounds} max={def.maxExtraRounds} label={c.customise.extraRounds}
              onChange={(q) => update({ extraRounds: q }, 'quote_rounds_changed', { extra_rounds: q })} />
          </li>
        </ul>
      </details>
    </section>
  );
}

function Stepper({ c, value, max, onChange, label }: { c: OfferCopy; value: number; max: number; onChange: (v: number) => void; label: string }) {
  return (
    <span className={s.stepper}>
      <button type="button" onClick={() => onChange(Math.max(0, value - 1))} disabled={value === 0} aria-label={c.customise.less(label)}><Minus size={15} /></button>
      <output aria-live="polite">{value}</output>
      <button type="button" onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} aria-label={c.customise.more(label)}><Plus size={15} /></button>
    </span>
  );
}

function Design({ c, content, kennel, dirs, onPortfolio }: { c: OfferCopy; content: OfferContent; kennel: string; dirs: number; onPortfolio: (name: string) => void }) {
  return (
    <Section id="projekt" kicker={c.design.kicker} title={c.design.title} intro={c.design.intro}>
      <ol className={o.designSteps}>
        {c.design.steps.map((st) => (
          <li key={st.title}><b>{st.title}</b><span>{typeof st.text === 'function' ? st.text(dirs) : st.text}</span></li>
        ))}
      </ol>
      {content.portfolio && (
        <>
          <h3 className={s.h3}>{content.portfolio.title}</h3>
          <p className={o.fine}>{content.portfolio.intro}</p>
          <div className={o.portfolio}>
            {content.portfolio.items.map((p) => (
              <a key={p.name} href={p.href} target="_blank" rel="noopener noreferrer" onClick={() => onPortfolio(p.name)}>
                <img src={p.image} width={p.width} height={p.height} alt={`Strona hodowli ${p.name}`} loading="lazy" decoding="async" />
                <b>{p.name} <ArrowUpRight size={15} aria-hidden /></b>
                <span>{p.caption}</span>
              </a>
            ))}
          </div>
          <p className={o.fine}>{c.design.portfolioNote(kennel)}</p>
        </>
      )}
    </Section>
  );
}

function Process({ c, def }: { c: OfferCopy; def: QuoteDefinition }) {
  const k = c.rounds.kinds;
  return (
    <Section id="wspolpraca" kicker={c.process.kicker} title={c.process.title}>
      <ol className={s.process}>
        {c.process.steps.map((st) => <li key={st.title}><b>{st.title}</b><span>{st.text}</span></li>)}
      </ol>
      <div className={o.rounds}>
        <h3 className={s.h3}>{c.rounds.title}</h3>
        <p className={o.roundLead}>{c.rounds.lead}</p>
        <p className={o.fine}>{c.rounds.example}</p>
        <div className={o.kinds}>
          <div><b>{k.ours.title}</b><span>{k.ours.text}</span></div>
          <div><b>{k.round.title}</b><span>{k.round.text(zl(def.roundPriceMinor))}</span></div>
          <div><b>{k.feature.title}</b><span>{k.feature.text}</span></div>
        </div>
        <p className={s.note}>{c.rounds.pause}</p>
      </div>
    </Section>
  );
}

function Plans({ c, def, sel, onChoose }: { c: OfferCopy; def: QuoteDefinition; sel: QuoteSelection; onChoose: (k: string) => void }) {
  return (
    <Section id="opieka" kicker={c.plans.kicker} title={c.plans.title} intro={c.plans.intro}>
      <div className={o.plans} role="radiogroup" aria-label={c.plans.title}>
        {def.plans.map((p) => {
          const on = p.key === sel.planKey;
          return (
            <button key={p.key} type="button" role="radio" aria-checked={on} onClick={() => onChoose(p.key)} className={`${s.card} ${on ? s.cardOn : ''}`}>
              {p.recommended && <span className={s.badge}>{c.plans.recommended}</span>}
              <span className={s.cardHead}><b>{p.name}</b><Radio on={on} /></span>
              <span className={s.price}>{zl(p.monthlyMinor)}<small>{c.plans.month}</small></span>
              <span className={o.forWhom}>{p.tagline}</span>
              <ul className={s.facts}>{p.points.map((x) => <li key={x}><Check size={15} aria-hidden />{x}</li>)}</ul>
            </button>
          );
        })}
        <div className={o.pause}>
          <span className={s.cardHead}><b><Pause size={16} aria-hidden /> {c.plans.pause.title}</b><span className={o.pausePrice}>{c.plans.pause.price}</span></span>
          <span className={o.forWhom}>{c.plans.pause.lead}</span>
          <ul>{c.plans.pause.points.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      </div>
      <p className={o.fine}>{c.plans.minimum}</p>
      <p className={s.note}>{c.plans.independence}</p>
    </Section>
  );
}

function Payments({ c, def, sel, price, onBuyer, onPayment, onSchedule }: {
  c: OfferCopy; def: QuoteDefinition; sel: QuoteSelection; price: QuotePrice;
  onBuyer: (t: BuyerType) => void; onPayment: (p: PaymentOption) => void; onSchedule: () => void;
}) {
  const [open, setOpen] = useState(false);
  const total = price.totalMinor;
  const plan = (k: PaymentOption) => schedule(total, { buyerType: sel.buyerType, payment: k }, def);
  const ins = plan('instalments').map((p) => p.amountMinor);
  const consumer = sel.buyerType === 'consumer';
  const rest = consumer ? ins.slice(1) : ins;
  const last = rest[rest.length - 1] !== rest[0] ? zl(rest[rest.length - 1]) : null;
  const split = plan('split');
  const hints: Record<PaymentOption, string> = {
    instalments: consumer ? c.payments.options.instalments.consumer(zl(ins[0]), zl(rest[0]), last) : c.payments.options.instalments.business(zl(rest[0]), last),
    split: c.payments.options.split.hint(zl(split[0].amountMinor), zl(split[1].amountMinor)),
    full: c.payments.options.full.hint(zl(total)),
  };
  const labels: Record<PaymentOption, string> = { instalments: c.payments.options.instalments.label, split: c.payments.options.split.label, full: c.payments.options.full.label };
  const later = price.payments.slice(1);
  const facts = sel.payment === 'instalments'
    ? [...(consumer ? [c.payments.facts.consumerFirst(zl(def.instalments.consumerFirstMinor))] : []), ...c.payments.facts.instalments]
    : c.payments.facts[sel.payment];
  const shown = open ? price.payments : price.payments.slice(0, 3);

  return (
    <Section id="platnosc" kicker={c.payments.kicker} title={c.payments.title} intro={c.payments.intro}>
      <p className={o.label}>{c.payments.buyer}</p>
      <div className={s.seg} role="radiogroup" aria-label={c.payments.buyer}>
        {(['consumer', 'business'] as BuyerType[]).map((k) => (
          <button key={k} type="button" role="radio" aria-checked={sel.buyerType === k} onClick={() => onBuyer(k)}>{c.payments.buyerTypes[k]}</button>
        ))}
      </div>
      <div className={s.payGrid} role="radiogroup" aria-label={c.payments.title}>
        {(['instalments', 'split', 'full'] as PaymentOption[]).map((k) => (
          <button key={k} type="button" role="radio" aria-checked={sel.payment === k} onClick={() => onPayment(k)} className={`${s.card} ${s.payCard} ${sel.payment === k ? s.cardOn : ''}`}>
            <span className={s.cardHead}><b>{labels[k]}</b><Radio on={sel.payment === k} /></span>
            <span className={s.raty}>{hints[k]}</span>
          </button>
        ))}
      </div>

      <dl className={o.timeline}>
        <div><dt>{c.payments.timeline.today}</dt><dd>{zl(price.payments[0].amountMinor)}</dd></div>
        {later.length > 0 && (
          <div><dt>{c.payments.timeline.afterApproval}</dt>
            <dd>{later.length === 1 ? zl(later[0].amountMinor) : c.payments.timeline.monthly(later.length, zl(later[0].amountMinor))}
              {later.length > 1 && later[later.length - 1].amountMinor !== later[0].amountMinor && <small> (ostatnia {zl(later[later.length - 1].amountMinor)})</small>}</dd></div>
        )}
        <div className={o.tlTotal}><dt>{c.payments.timeline.total}</dt><dd>{zl(total)}</dd></div>
        <div className={o.tlPlan}><dt>{c.payments.timeline.plan}</dt><dd>{price.plan.name}, {zl(price.plan.monthlyMinor)}{c.plans.month}</dd></div>
      </dl>

      <ul className={o.facts}>
        {facts.map((f) => <li key={f}><Check size={15} aria-hidden />{f}</li>)}
        <li><Check size={15} aria-hidden />{c.payments.facts.plan(price.plan.name, zl(price.plan.monthlyMinor))}</li>
      </ul>

      {price.payments.length > 1 && (
        <div className={s.schedule}>
          <ol>{shown.map((p) => <li key={p.seq}><span>{p.seq}. {p.when}</span><b>{zl(p.amountMinor)}</b></li>)}</ol>
          {price.payments.length > 3 && (
            <button type="button" className={s.linkBtn} onClick={() => { setOpen((x) => !x); onSchedule(); }}>
              {open ? c.payments.schedule.hide : c.payments.schedule.show(price.payments.length)}
            </button>
          )}
        </div>
      )}
    </Section>
  );
}

function Summary({ c, price, sel, signedIn, open, onToggle, onCheckout, onClose }: {
  c: OfferCopy; price: QuotePrice; sel: QuoteSelection; signedIn: boolean; open: boolean;
  onToggle: () => void; onCheckout: () => void; onClose: () => void;
}) {
  const today = price.payments[0];
  const later = price.payments.slice(1);
  return (
    <aside className={`${s.summary} ${open ? s.summaryOpen : ''}`} aria-label={c.summary.title}>
      <button type="button" className={s.summaryToggle} onClick={onToggle} aria-expanded={open}>
        <span>{c.summary.toggleToday} <b>{zl(today.amountMinor)}</b></span>
        <span className={s.summaryTotal}>{c.summary.toggleTotal} {zl(price.totalMinor)}<ChevronDown size={16} aria-hidden /></span>
      </button>
      <div className={s.summaryBody}>
        <h2 className={s.sumH}>{c.summary.title}</h2>
        <ul className={s.lines}>
          {price.lines.map((l) => <li key={l.key}><span>{l.label}</span><span>{zl(l.amountMinor)}</span></li>)}
        </ul>
        <p className={s.sumRow}><span>{c.summary.total}</span><b>{zl(price.totalMinor)}</b></p>
        <p className={s.sumSmall}>{c.packages.rounds(price.revisionRounds)}. {c.summary.totalNote}</p>

        <h2 className={s.sumH}>{c.summary.today}</h2>
        <p className={s.sumRow}><span>{c.payments.options[sel.payment].label}</span><b className={s.big}>{zl(today.amountMinor)}</b></p>
        {later.length > 0 && <p className={s.sumSmall}>{c.summary.later(later.length, zl(later[0].amountMinor))}</p>}

        <h2 className={s.sumH}>{c.summary.plan}</h2>
        <p className={s.sumRow}><span>{price.plan.name}</span><b>{zl(price.plan.monthlyMinor)}{c.plans.month}</b></p>
        <p className={s.sumSmall}>{c.summary.planNote}</p>

        {signedIn
          ? <button type="button" className={s.cta} onClick={onCheckout}>{c.next.signedIn.cta}</button>
          : <a className={s.cta} href="#zamowienie" onClick={onClose}>{c.next.anonymous.title}</a>}
      </div>
    </aside>
  );
}

function Terms({ c, def, content, onOpen }: { c: OfferCopy; def: QuoteDefinition; content: OfferContent; onOpen: (part: string) => void }) {
  const page = def.extras.find((e) => e.key === 'page');
  const items: [string, string, ReactNode][] = [
    ['always', c.terms.always, <ul key="a">{def.alwaysIncluded.map((x) => <li key={x}>{x}</li>)}</ul>],
    ['pages', c.terms.pages, <ul key="p">{c.terms.pagesText(content.pageExamples, content.generatedPages, page ? zl(page.unitMinor) : '').filter((x, i) => page || i < 3).map((x) => <li key={x}>{x}</li>)}</ul>],
    ['guarantee', c.terms.guarantee, <ul key="g">{c.guarantee.terms.map((x) => <li key={x}>{x}</li>)}</ul>],
    ['rounds', c.terms.rounds, <ul key="r"><li>{c.rounds.lead}</li><li><b>{c.rounds.kinds.ours.title}:</b> {c.rounds.kinds.ours.text}</li><li><b>{c.rounds.kinds.round.title}:</b> {c.rounds.kinds.round.text(zl(def.roundPriceMinor))}</li><li><b>{c.rounds.kinds.feature.title}:</b> {c.rounds.kinds.feature.text}</li><li>{c.rounds.pause}</li></ul>],
    ['payments', c.terms.payments, <ul key="pay">{c.terms.paymentsText.map((x) => <li key={x}>{x}</li>)}</ul>],
    ['plans', c.terms.plans, <ul key="pl"><li>{c.plans.minimum}</li><li>{c.plans.independence}</li>{c.plans.pause.points.map((x) => <li key={x}>{c.plans.pause.title}: {x}</li>)}</ul>],
    ['withdrawal', c.terms.withdrawal, <p key="w">{c.terms.withdrawalText}</p>],
    ['validity', c.terms.validity, <p key="v">{c.terms.validityText(fmtDate(def.validUntil))}</p>],
  ];
  return (
    <Section id="warunki" title={c.terms.title} intro={c.terms.intro}>
      <div className={o.terms}>
        {items.map(([key, title, body]) => (
          <details key={key} onToggle={(e) => (e.currentTarget as HTMLDetailsElement).open && onOpen(key)}>
            <summary>{title}<ChevronDown size={16} aria-hidden /></summary>
            <div>{body}</div>
          </details>
        ))}
      </div>
    </Section>
  );
}

type InquiryForm = { name: string; email: string; phone: string; message: string; agree: boolean };
const EMPTY_INQUIRY: InquiryForm = { name: '', email: '', phone: '', message: '', agree: false };

/** Visitors without the personal link: a non-binding enquiry with the chosen configuration. */
function Inquiry({ c, def, sel, price, linkFailed, props }: { c: OfferCopy; def: QuoteDefinition; sel: QuoteSelection; price: QuotePrice; linkFailed: boolean; props: Props }) {
  const t = c.next.anonymous;
  const [f, setF] = useState<InquiryForm>(EMPTY_INQUIRY);
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const set = <K extends keyof InquiryForm>(k: K, v: InquiryForm[K]) => setF((x) => ({ ...x, [k]: v }));
  const ready = f.name.trim().length >= 2 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim()) && f.agree;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ready || state === 'sending') return;
    setState('sending');
    const notes = [describeQuote(def, sel, price, zl), '', `Kupujący: ${sel.buyerType === 'consumer' ? 'osoba prywatna' : 'firma'}`, f.message.trim() && `Wiadomość: ${f.message.trim()}`].filter(Boolean).join('\n');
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
      <section id="zamowienie" data-offer-section className={`${s.step} ${s.done}`}>
        <p className={s.body}>{t.sent(f.email.trim())}</p>
      </section>
    );
  }
  return (
    <section id="zamowienie" data-offer-section className={s.step}>
      <p className={o.kicker}>{c.next.kicker}</p>
      <h2 className={s.h2}>{t.title}</h2>
      <p className={s.stepNote}>{linkFailed ? t.linkFailed : t.text}</p>
      <form className={s.form} onSubmit={submit} noValidate>
        <label>{t.name}<input value={f.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" required /></label>
        <label>{t.email}<input type="email" value={f.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" required /></label>
        <label className={s.wide}>{t.phone} <small>{t.optional}</small><input type="tel" value={f.phone} onChange={(e) => set('phone', e.target.value)} autoComplete="tel" /></label>
        <label className={s.wide}>{t.message} <small>{t.optional}</small><textarea rows={3} value={f.message} onChange={(e) => set('message', e.target.value)} placeholder={t.messagePlaceholder} /></label>
        <label className={`${s.wide} ${s.check}`}>
          <input type="checkbox" checked={f.agree} onChange={(e) => set('agree', e.target.checked)} />
          <span>{t.consent} (<a href="/pl/polityka-prywatnosci/" target="_blank" rel="noreferrer">{t.privacy}</a>).</span>
        </label>
        <button type="submit" className={`${s.cta} ${s.wide}`} disabled={!ready || state === 'sending'}>{state === 'sending' ? t.sending : t.submit}</button>
        {state === 'error' && <p className={`${s.wide} ${s.err}`}>{t.error} <a href="mailto:contact@tovernet.online">contact@tovernet.online</a>.</p>}
      </form>
    </section>
  );
}
