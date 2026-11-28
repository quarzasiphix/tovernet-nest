// Run: node --test lib/tovernet/quotes/offer.test.mjs  (Node 23.5+/24: type stripping, no deps)
// Checks the v2 offer: same money as v1, consistent definition, and content that matches it.
import { registerHooks } from 'node:module';
import { test } from 'node:test';
import assert from 'node:assert/strict';

// App modules import siblings without the .ts extension (bundler resolution); add it for Node.
registerHooks({
  resolve(spec, ctx, next) {
    try { return next(spec, ctx); } catch (e) {
      if (spec.startsWith('.') && !spec.endsWith('.ts')) return next(`${spec}.ts`, ctx);
      throw e;
    }
  },
});

const { instalmentAmounts, priceQuote } = await import('./pricing.ts');
const { fortunaPerBella: v1 } = await import('./fortuna-per-bella.ts');
const { fortunaPerBellaV2: v2, fortunaPerBellaV2Content: content } = await import('./fortuna-per-bella-v2.ts');
const { QUOTES } = await import('./registry.ts');
const { OFFER_COPY, CHECKOUT_COPY, plural } = await import('./copy.ts');

const sel = (over = {}) => ({ packageKey: 'kompletna', addedFeatures: [], extras: {}, extraRounds: 0, buyerType: 'consumer', payment: 'instalments', planKey: 'spokojna-glowa', ...over });

test('v2 keeps every v1 amount: packages, add-ons, extras, rounds, plans, instalment rule', () => {
  assert.deepEqual(v2.packages.map((p) => [p.priceMinor, p.revisionRounds, p.includes]), v1.packages.map((p) => [p.priceMinor, p.revisionRounds, p.includes]));
  const addons = (d) => Object.fromEntries(d.features.map((f) => [f.key, f.addonMinor]));
  assert.deepEqual(addons(v2), addons(v1));
  const extras = (d) => Object.fromEntries(d.extras.map((e) => [e.key, [e.unitMinor, e.maxQuantity]]));
  assert.deepEqual(extras(v2), extras(v1));
  assert.deepEqual(v2.plans.map((p) => p.monthlyMinor), v1.plans.map((p) => p.monthlyMinor));
  assert.equal(v2.roundPriceMinor, v1.roundPriceMinor);
  assert.equal(v2.maxExtraRounds, v1.maxExtraRounds);
  assert.deepEqual(v2.instalments, v1.instalments);
  assert.ok(v2.version > v1.version, 'scope and copy changed: version must be higher');
});

test('v2 definition is consistent', () => {
  const keys = new Set(v2.features.map((f) => f.key));
  for (const p of v2.packages) for (const k of p.includes) assert.ok(keys.has(k), `${p.key} includes unknown ${k}`);
  assert.equal(v2.packages.filter((p) => p.recommended).length, 1);
  assert.equal(v2.plans.filter((p) => p.recommended).length, 1);
  assert.equal(new Set(v2.packages.map((p) => p.key)).size, v2.packages.length);
  for (const p of v2.packages) assert.ok(!/\bdo \d+ profili\b/i.test(p.facts.join(' ')), 'no dog limits in v2');
});

test('the recommended package answers the enquiry without add-ons', () => {
  const rec = v2.packages.find((p) => p.recommended);
  for (const k of ['panel', 'gallery', 'pedigrees', 'dogs', 'english']) assert.ok(rec.includes.includes(k), `missing ${k}`);
  const price = priceQuote(v2, sel({ packageKey: rec.key }));
  assert.equal(price.lines.length, 1);
  assert.equal(price.totalMinor, 449000);
});

test('advertised amounts: 2 990 zł firm = 10 × 299 zł; 4 490 zł private = 700 + 8 × 421 + 422 zł', () => {
  assert.deepEqual(instalmentAmounts(299000, 'business', 10, 70000), Array(10).fill(29900));
  const p = priceQuote(v2, sel()).payments.map((x) => x.amountMinor);
  assert.deepEqual(p, [70000, ...Array(8).fill(42100), 42200]);
  assert.equal(p.reduce((a, b) => a + b, 0), 449000);
});

test('content covers every package and only promises features that exist', () => {
  const keys = new Set(v2.features.map((f) => f.key));
  assert.deepEqual(Object.keys(content.packages).sort(), v2.packages.map((p) => p.key).sort());
  assert.deepEqual(v2.packages.map((p) => content.packages[p.key].designedPages), [5, 8, 12]);
  for (const a of content.panel.abilities) if (a.feature) assert.ok(keys.has(a.feature), `panel ability ${a.title}: unknown ${a.feature}`);
  for (const i of content.portfolio.items) assert.match(i.image, /^\/screenshots\/clients\/.+\.webp$/);
});

test('public content carries no contact details', () => {
  const text = JSON.stringify([v2, content]);
  assert.ok(!/@[a-z0-9-]+\.[a-z]{2,}/i.test(text.replace(/kontakt@fortunaperbella\.pl/g, '')), 'no e-mail addresses');
  assert.ok(!/\b\d{3}[ -]?\d{3}[ -]?\d{3}\b/.test(text), 'no phone numbers');
  assert.ok(!/Zamoście|Krasiejów|46-040/.test(text), 'no address');
});

test('registry: customer link stays on v1 until approved, test link shows v2 with content', () => {
  assert.equal(QUOTES['fortuna-per-bella-w7k3qx'].def.version, 1);
  assert.equal(QUOTES['fortuna-per-bella-w7k3qx'].content, undefined);
  assert.equal(QUOTES['fortuna-per-bella-test-2a617510'].def.version, 2);
  assert.ok(QUOTES['fortuna-per-bella-test-2a617510'].content);
});

test('copy: Polish plurals and every voice has full checkout copy', () => {
  assert.deepEqual([1, 2, 4, 5, 12, 22, 25].map((n) => plural(n, 'runda', 'rundy', 'rund')), ['runda', 'rundy', 'rundy', 'rund', 'rund', 'rundy', 'rund']);
  assert.equal(OFFER_COPY.pani.guarantee.title, 'Gwarantujemy, że strona będzie się Pani podobać.');
  assert.deepEqual(Object.keys(CHECKOUT_COPY.pani.errors).sort(), Object.keys(CHECKOUT_COPY.ty.errors).sort());
  assert.ok(!/\b(Twoj|Ciebie|możesz|zapłacisz)/.test(JSON.stringify(OFFER_COPY.pani, (k, v) => (typeof v === 'function' ? v(1, '1 zł', '1 zł') : v))), 'pani voice never uses ty forms');
});
