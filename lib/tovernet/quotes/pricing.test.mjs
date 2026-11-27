// Run: node --test lib/tovernet/quotes/pricing.test.mjs  (Node 22.18+/24: loads .ts by type stripping, no deps)
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { instalmentAmounts, priceQuote, schedule } from './pricing.ts';
import { fortunaPerBella as def } from './fortuna-per-bella.ts';

const sum = (xs) => xs.reduce((a, b) => a + b, 0);
const base = { packageKey: 'hodowla-pl-en', addedFeatures: [], extras: {}, extraRounds: 0, buyerType: 'business', payment: 'instalments', planKey: 'opieka' };

test('business: 10 equal payments, 2 990 zł = 10 × 299 zł', () => {
  assert.deepEqual(instalmentAmounts(299000, 'business', 10, 70000), Array(10).fill(29900));
});

test('business: 4 490 zł = 10 × 449 zł', () => {
  assert.deepEqual(instalmentAmounts(449000, 'business', 10, 70000), Array(10).fill(44900));
});

test('consumer: 700 zł first, then 9 payments, remainder on the last', () => {
  const a = instalmentAmounts(299000, 'consumer', 10, 70000);
  assert.equal(a.length, 10);
  assert.equal(a[0], 70000);
  assert.deepEqual(a.slice(1, 9), Array(8).fill(25400));
  assert.equal(a[9], 25800);
  assert.equal(sum(a), 299000);
});

test('every schedule sums exactly to the total, in whole grosze', () => {
  for (const total of [299000, 328000, 449000, 649000, 712345, 70000, 50000]) {
    for (const buyerType of ['business', 'consumer']) {
      for (const payment of ['full', 'split', 'instalments']) {
        const p = schedule(total, { buyerType, payment }, def);
        assert.equal(sum(p.map((x) => x.amountMinor)), total, `${total} ${buyerType} ${payment}`);
        assert.ok(p.every((x) => Number.isInteger(x.amountMinor) && x.amountMinor >= 0));
      }
    }
  }
});

test('split: half now rounded up to whole złoty, rest at approval', () => {
  const p = schedule(449000, { buyerType: 'consumer', payment: 'split' }, def);
  assert.deepEqual(p.map((x) => x.amountMinor), [224500, 224500]);
});

test('recommended configuration prices as advertised', () => {
  const q = priceQuote(def, base);
  assert.equal(q.totalMinor, 449000);
  assert.equal(q.revisionRounds, 3);
  assert.equal(q.payments[0].amountMinor, 44900);
  assert.equal(q.plan.monthlyMinor, 9900);
});

test('a feature already in the package is never charged twice', () => {
  const q = priceQuote(def, { ...base, addedFeatures: ['english'] });
  assert.equal(q.totalMinor, 449000);
});

test('add-ons, extras and rounds add up and stay in the schedule', () => {
  const q = priceQuote(def, { ...base, packageKey: 'hodowla', addedFeatures: ['english'], extras: { email: 1 }, extraRounds: 2 });
  const expected = 299000 + 99000 + 29000 + 2 * 29000;
  assert.equal(q.totalMinor, expected);
  assert.equal(q.revisionRounds, 4);
  assert.equal(sum(q.payments.map((p) => p.amountMinor)), expected);
});

test('the plan never changes the website total', () => {
  const a = priceQuote(def, { ...base, planKey: 'utrzymanie' });
  const b = priceQuote(def, { ...base, planKey: 'rozwoj' });
  assert.equal(a.totalMinor, b.totalMinor);
});

test('invalid selections are refused', () => {
  assert.throws(() => priceQuote(def, { ...base, packageKey: 'nope' }));
  assert.throws(() => priceQuote(def, { ...base, extraRounds: -1 }));
  assert.throws(() => priceQuote(def, { ...base, extraRounds: 99 }));
  assert.throws(() => priceQuote(def, { ...base, extras: { email: 5 } }));
  assert.throws(() => priceQuote(def, { ...base, planKey: 'nope' }));
});

test('definition is consistent', () => {
  const keys = new Set(def.features.map((f) => f.key));
  for (const p of def.packages) for (const k of p.includes) assert.ok(keys.has(k), `${p.key} includes unknown ${k}`);
  assert.equal(def.packages.filter((p) => p.recommended).length, 1);
  assert.equal(def.plans.filter((p) => p.recommended).length, 1);
});
