// Run: node --test lib/tovernet/offers/offers.test.mjs  (Node 23.5+/24: type stripping, no deps)
// Templates, overrides, service-v1 pricing and schedules, lifecycle, permissions, analytics,
// and backward compatibility with the live Fortuna per Bella offer.
import { registerHooks } from 'node:module';
import { test } from 'node:test';
import assert from 'node:assert/strict';

registerHooks({
  resolve(spec, ctx, next) {
    try { return next(spec, ctx); } catch (e) {
      if (spec.startsWith('.') && !spec.endsWith('.ts')) return next(`${spec}.ts`, ctx);
      throw e;
    }
  },
});

const { TEMPLATES } = await import('./templates/index.ts');
const { resolveOffer, mergeOverrides, latestTemplate, validateServiceOffer } = await import('./resolve.ts');
const { priceServiceOffer, arrangementAmounts, subscriptionStartDate, trialStatus, describeServiceOffer } = await import('./service.ts');
const { transition, canAccept, actorMay, OFFER_STATES } = await import('./lifecycle.ts');
const { offerEventProps, OFFER_EVENTS } = await import('./events.ts');
const { wzhzOffer } = await import('./instances/wzhz.ts');
const { fortunaPerBellaOffer } = await import('./instances/fortuna-per-bella.ts');
const { fortunaPerBellaV2, fortunaPerBellaV2Content } = await import('../quotes/fortuna-per-bella-v2.ts');
const { priceQuote } = await import('../quotes/pricing.ts');
const { QUOTES } = await import('../quotes/registry.ts');

const zl = (n) => n * 100;
const sum = (a) => a.reduce((s, x) => s + x, 0);
const wzhz = () => resolveOffer(TEMPLATES, wzhzOffer).definition;
const sel = (arrangementKey) => ({ packageKey: 'wdrozenie', services: {}, arrangementKey, planKey: 'platforma' });

// ── Templates ────────────────────────────────────────────────────────────────

test('every template version is unique and its defaults match its engine', () => {
  const ids = TEMPLATES.map((t) => `${t.key}@${t.version}`);
  assert.equal(new Set(ids).size, ids.length);
  for (const t of TEMPLATES) assert.equal(t.defaults.engine, t.engine, t.key);
  assert.deepEqual([...new Set(TEMPLATES.map((t) => t.productLine))].sort(), ['breeders', 'custom', 'websites', 'zwiazki']);
});

test('templates without customer data cannot be resolved (required overrides)', () => {
  for (const t of TEMPLATES) {
    assert.throws(() => resolveOffer(TEMPLATES, { offerId: 'x', templateKey: t.key, templateVersion: t.version, overrides: {} }), /missing/, t.key);
  }
});

// ── Overrides ────────────────────────────────────────────────────────────────

test('merge: objects deep, keyed arrays by key, _remove drops, other arrays replace, template untouched', () => {
  const base = { a: { b: 1, c: 2 }, list: [{ key: 'x', v: 1, w: 1 }, { key: 'y', v: 2 }], tags: ['p', 'q'] };
  const before = JSON.stringify(base);
  const out = mergeOverrides(base, { a: { c: 3 }, list: [{ key: 'y', _remove: true }, { key: 'x', v: 9 }, { key: 'z', v: 3 }], tags: ['r'] });
  assert.deepEqual(out, { a: { b: 1, c: 3 }, list: [{ key: 'x', v: 9, w: 1 }, { key: 'z', v: 3 }], tags: ['r'] });
  assert.equal(JSON.stringify(base), before);
  assert.deepEqual(mergeOverrides({ trial: { days: 1 } }, { trial: null }), { trial: null });
});

test('engine cannot be switched by an override', () => {
  const o = { ...wzhzOffer, overrides: { ...wzhzOffer.overrides, engine: 'quote-v1' } };
  assert.throws(() => resolveOffer(TEMPLATES, o), /engine/);
});

test('customer price override flows into every arrangement', () => {
  const o = { ...wzhzOffer, overrides: { ...wzhzOffer.overrides, packages: [...wzhzOffer.overrides.packages, { key: 'wdrozenie', priceMinor: zl(8000) }] } };
  const d = resolveOffer(TEMPLATES, o).definition;
  for (const a of d.arrangements) {
    const p = priceServiceOffer(d, sel(a.key));
    assert.equal(p.totalMinor, zl(8000));
    assert.equal(sum(p.payments.map((x) => x.amountMinor)), zl(8000), a.key);
  }
});

test('invalid configuration is refused before publishing', () => {
  const d = wzhz();
  assert.deepEqual(validateServiceOffer(d), []);
  assert.ok(validateServiceOffer({ ...d, recommendedArrangement: 'nope' }).length);
  assert.ok(validateServiceOffer({ ...d, trial: { ...d.trial, automaticCharges: true } }).length);
  assert.ok(validateServiceOffer({ ...d, packages: [{ ...d.packages[0], priceMinor: 12.5 }] }).length);
  assert.ok(validateServiceOffer({ ...d, packages: [{ ...d.packages[0], benefits: [{ title: 'x', text: 'y', status: 'roadmap' }] }] }).length, 'roadmap never included');
  assert.ok(validateServiceOffer({ ...d, arrangements: [{ ...d.arrangements[0], upfront: { minor: 100 }, instalments: 0 }] }).length);
});

// ── Template versioning ──────────────────────────────────────────────────────

test('a new template version never changes an offer issued from the old one', () => {
  const v1 = TEMPLATES.find((t) => t.key === 'zwiazki' && t.version === 1);
  const v2 = { ...v1, version: 2, defaults: mergeOverrides(v1.defaults, { packages: [{ key: 'wdrozenie', priceMinor: zl(9900) }] }) };
  const all = [...TEMPLATES, v2];
  const issued = resolveOffer(all, wzhzOffer);
  assert.equal(issued.templateVersion, 1);
  assert.equal(issued.definition.packages[0].priceMinor, zl(7000));
  assert.equal(latestTemplate(all, 'zwiazki').version, 2);
  assert.equal(v1.defaults.packages[0].priceMinor, zl(7000), 'v1 object not mutated');
});

// ── WZHZ: pricing and schedules ──────────────────────────────────────────────

test('WZHZ resolves from the association template with the self-service package removed', () => {
  const r = resolveOffer(TEMPLATES, wzhzOffer);
  assert.equal(r.productLine, 'zwiazki');
  assert.equal(r.definition.id, 'wzhz-zwiazki-2026-12');
  assert.deepEqual(r.definition.packages.map((p) => p.key), ['wdrozenie']);
  assert.equal(r.definition.packages[0].priceMinor, zl(7000));
  assert.ok(r.definition.roadmap.length >= 3);
  // Nothing not built is promised as included.
  for (const b of r.definition.packages[0].benefits) assert.notEqual(b.status, 'roadmap', b.title);
});

test('WZHZ arrangements: 7 000 / 2 000 + 5 × 1 000 / 1 400 + 8 × 700, all exactly 7 000 zł', () => {
  const d = wzhz();
  const amounts = (k) => priceServiceOffer(d, sel(k)).payments.map((p) => p.amountMinor / 100);
  assert.deepEqual(amounts('jednorazowo'), [7000]);
  assert.deepEqual(amounts('etapowo'), [2000, 1000, 1000, 1000, 1000, 1000]);
  assert.deepEqual(amounts('elastycznie'), [1400, 700, 700, 700, 700, 700, 700, 700, 700]);
  for (const a of d.arrangements) assert.equal(priceServiceOffer(d, sel(a.key)).totalMinor, zl(7000));
  assert.equal(d.recommendedArrangement, 'etapowo');
});

test('schedule: upfront at signing, then monthly; subscription separate, after 3 free months from production', () => {
  const p = priceServiceOffer(wzhz(), sel('elastycznie'));
  assert.deepEqual(p.payments.map((x) => x.monthOffset), [0, 1, 2, 3, 4, 5, 6, 7, 8]);
  assert.equal(p.payments[0].when, 'przy podpisaniu umowy');
  assert.deepEqual(p.subscription, { planKey: 'platforma', planName: 'Abonament platformy', monthlyMinor: zl(99), from: true, freeMonths: 3, startsAt: 'production_activation' });
  assert.ok(!p.lines.some((l) => l.key === 'platforma'), 'subscription never in the one-off total');
});

test('arrangement amounts: remainder on the last payment, sum exact, impossible splits refused', () => {
  for (const total of [zl(7000), 699999, zl(1), zl(12345)]) {
    for (const a of [{ upfront: { percent: 20 }, instalments: 8 }, { upfront: { minor: 0 }, instalments: 7 }, { upfront: { percent: 100 }, instalments: 0 }]) {
      if (total === zl(1) && a.instalments > 0) continue;
      assert.equal(sum(arrangementAmounts(total, a)), total, `${total} ${JSON.stringify(a)}`);
    }
  }
  assert.deepEqual(arrangementAmounts(zl(1000), { upfront: { minor: 0 }, instalments: 3 }), [zl(333), zl(333), zl(334)]);
  assert.throws(() => arrangementAmounts(zl(1000), { upfront: { minor: zl(2000) }, instalments: 2 }), /upfront/);
  assert.throws(() => arrangementAmounts(zl(1000), { upfront: { minor: zl(500) }, instalments: 0 }), /single/);
  assert.throws(() => arrangementAmounts(zl(1000), { upfront: { percent: 100 }, instalments: 2 }), /nothing left/);
  assert.deepEqual(arrangementAmounts(0, { upfront: { percent: 100 }, instalments: 0 }), [0]);
});

test('optional services: priced ones add to the total, individually priced ones never do', () => {
  const d = wzhz();
  const p = priceServiceOffer(d, { ...sel('etapowo'), services: { szablon: 2, rozwoj: 1 } });
  assert.equal(p.totalMinor, zl(7400));
  assert.deepEqual(p.individuallyPriced, ['rozwoj']);
  assert.equal(sum(p.payments.map((x) => x.amountMinor)), zl(7400));
  assert.throws(() => priceServiceOffer(d, { ...sel('etapowo'), services: { szablon: 11 } }), /quantity/);
  assert.throws(() => priceServiceOffer(d, { ...sel('etapowo'), services: { nope: 1 } }), /unknown service/);
  assert.throws(() => priceServiceOffer(d, sel('nope')), /unknown arrangement/);
  assert.throws(() => priceServiceOffer(d, { ...sel('etapowo'), planKey: 'nope' }), /unknown plan/);
});

test('subscription start date: activation + free months, day clamped to month end', () => {
  assert.equal(subscriptionStartDate('2027-01-02', 3), '2027-04-02');
  assert.equal(subscriptionStartDate('2026-11-30', 3), '2027-02-28');
  assert.equal(subscriptionStartDate('2027-11-30', 3), '2028-02-29');
  assert.equal(subscriptionStartDate('2027-01-15', 0), '2027-01-15');
  assert.throws(() => subscriptionStartDate('15.01.2027', 3));
});

// ── Trial ────────────────────────────────────────────────────────────────────

test('testing environment: limits from the template, exceeding never charges', () => {
  const d = wzhz();
  assert.equal(d.trial.days, null);
  assert.deepEqual(d.trial.limits, { animals: 100, breeders: 10 });
  assert.deepEqual(trialStatus(d.trial.limits, { animals: 100, breeders: 10 }), { withinLimits: true, exceeded: [], activationAvailable: false, automaticCharge: false });
  const over = trialStatus(d.trial.limits, { animals: 101, breeders: 3 });
  assert.deepEqual(over.exceeded, ['animals']);
  assert.equal(over.activationAvailable, true);
  assert.equal(over.automaticCharge, false);
});

// ── Lifecycle and permissions ────────────────────────────────────────────────

test('lifecycle happy path, engagement never moves back, acceptance only while open', () => {
  let s = 'draft';
  for (const a of ['publish', 'view', 'select_package', 'accept', 'prepare_contract', 'sign_contract', 'complete_first_payment', 'activate_production']) {
    const r = transition(s, a);
    assert.equal(r.ok, true, `${a} from ${s}`);
    s = r.state;
  }
  assert.equal(s, 'production_active');
  assert.deepEqual(transition('accepted', 'view'), { ok: true, state: 'accepted', changed: false });
  assert.equal(transition('draft', 'accept').ok, false);
  assert.equal(transition('withdrawn', 'accept').ok, false);
  assert.equal(transition('accepted', 'withdraw').ok, false, 'an accepted offer is not withdrawn, it is archived');
  assert.equal(transition('archived', 'archive').ok, false);
  assert.equal(transition('draft', 'view').ok, false, 'a draft is never visible');
  for (const st of OFFER_STATES) if (st !== 'archived') assert.equal(transition(st, 'archive').ok, true, st);
});

test('who may accept: open, not expired, signed in as the recipient', () => {
  const base = { state: 'viewed', validUntil: '2026-12-31', today: '2026-12-10', sessionEmail: 'Zarzad@WZHZ.pl ', recipientEmail: 'zarzad@wzhz.pl' };
  assert.deepEqual(canAccept(base), { ok: true });
  assert.equal(canAccept({ ...base, today: '2027-01-01' }).reason, 'offer_expired');
  assert.equal(canAccept({ ...base, sessionEmail: null }).reason, 'sign_in_required');
  assert.equal(canAccept({ ...base, sessionEmail: 'other@x.pl' }).reason, 'not_recipient');
  assert.equal(canAccept({ ...base, state: 'withdrawn' }).reason, 'offer_not_open');
  assert.equal(actorMay('customer', 'accept'), true);
  for (const a of ['publish', 'withdraw', 'archive', 'prepare_contract', 'activate_production', 'complete_first_payment']) assert.equal(actorMay('customer', a), false, a);
  assert.equal(actorMay('system', 'publish'), false);
});

// ── Analytics ────────────────────────────────────────────────────────────────

test('analytics: every event carries the offer reference and no personal data', () => {
  const ref = { offerId: 'wzhz-zwiazki-2026-12', templateKey: 'zwiazki', templateVersion: 1, productLine: 'zwiazki' };
  const p = offerEventProps(ref, { arrangement: 'etapowo', email: 'a@b.pl', contact_name: 'Ewa', nip: '123', phone: '1', message: 'x', total_minor: 700000, offer_id: 'spoof' });
  assert.deepEqual(p, { offer_id: 'wzhz-zwiazki-2026-12', template_id: 'zwiazki', template_version: 1, product_line: 'zwiazki', arrangement: 'etapowo', total_minor: 700000 });
  assert.equal(Object.keys(OFFER_EVENTS).length, 9);
});

// ── Backward compatibility: Fortuna per Bella ────────────────────────────────

test('breeders template + Fortuna overrides reproduce the live v2 offer exactly', () => {
  const r = resolveOffer(TEMPLATES, fortunaPerBellaOffer);
  assert.equal(r.engine, 'quote-v1');
  assert.deepEqual(r.definition.definition, JSON.parse(JSON.stringify(fortunaPerBellaV2)));
  assert.deepEqual(r.definition.content, JSON.parse(JSON.stringify(fortunaPerBellaV2Content)));
});

test('Fortuna links, definitions and prices are unchanged', () => {
  assert.deepEqual(Object.keys(QUOTES).sort(), ['fortuna-per-bella-test-2a617510', 'fortuna-per-bella-w7k3qx']);
  assert.equal(QUOTES['fortuna-per-bella-w7k3qx'].def.version, 1);
  assert.equal(QUOTES['fortuna-per-bella-test-2a617510'].def, fortunaPerBellaV2);
  const p = priceQuote(fortunaPerBellaV2, { packageKey: 'kompletna', addedFeatures: [], extras: {}, extraRounds: 0, buyerType: 'consumer', payment: 'instalments', planKey: 'spokojna-glowa' });
  assert.equal(p.totalMinor, zl(4490));
  assert.deepEqual(p.payments.map((x) => x.amountMinor / 100), [700, 421, 421, 421, 421, 421, 421, 421, 421, 422]);
});

test('a new breeder offer needs no code: overrides only, prices from the template', () => {
  const r = resolveOffer(TEMPLATES, {
    offerId: 'hodowla-testowa', templateKey: 'breeders', templateVersion: 1,
    overrides: {
      definition: { validUntil: '2027-01-31', customer: { kennel: 'Z Testowej Doliny', breed: 'Beagle', greetingName: 'Pani Anno' },
        packages: [{ key: 'kompletna', priceMinor: zl(3990), facts: ['8 zaprojektowanych podstron', 'Rabat dla hodowli założycielskiej'] }] },
      content: { hero: { title: 'Strona dla Z Testowej Doliny', greeting: 'Dzień dobry, Pani Anno,' }, request: { verdict: 'Polecamy Kompletną stronę hodowli.' }, panel: { demo: { kennel: 'Z Testowej Doliny' } } },
    },
  });
  const d = r.definition.definition;
  assert.equal(d.id, 'hodowla-testowa');
  const p = priceQuote(d, { packageKey: 'kompletna', addedFeatures: [], extras: {}, extraRounds: 0, buyerType: 'business', payment: 'instalments', planKey: 'spokojna-glowa' });
  assert.equal(p.totalMinor, zl(3990));
  assert.equal(sum(p.payments.map((x) => x.amountMinor)), zl(3990));
  assert.equal(d.packages.find((x) => x.key === 'wizytowka').priceMinor, zl(2990), 'other packages keep template prices');
});

test('staff summary names the arrangement and the subscription start', () => {
  const d = wzhz();
  const s = sel('etapowo');
  const text = describeServiceOffer(d, s, priceServiceOffer(d, s), (m) => `${m / 100} zł`);
  assert.match(text, /Razem jednorazowo: 7000 zł/);
  assert.match(text, /Etapowo/);
  assert.match(text, /pierwsze 3 mies\. bez opłat od uruchomienia produkcyjnego/);
});
