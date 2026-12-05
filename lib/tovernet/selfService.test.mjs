// Run: node --test lib/tovernet/selfService.test.mjs  (Node 23.5+/24: type stripping, no deps)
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

const { catalogDemo, catalogOffers, emailsMatch, cleanQuery, SOLE_TRADER_FORM } = await import('./selfService.ts');
const { cartLines, defaultCart, cartAddons } = await import('./funnel.ts');

const pkg = (key, kind, gross, extra = {}) => ({
  key, name: key, description: null, kind, tagline: null, net_price: gross / 100, gross_minor: gross, vat_exempt: true,
  included_in: [], max_quantity: 1, currency: 'PLN', billing_interval: kind === 'recurring' ? 'month' : null,
  included: [], exclusions: [], recommended: false, ...extra,
});
// Shape of tovernetCatalog.list (tovernet_catalog_public); amounts are whatever the server sends.
const catalog = {
  niche_key: 'beauty', variant: 'beauty_hair', selfService: true,
  instalments: [{ package: 'tovernet.web.firma', upfront_minor: 29900, count: 9, amount_minor: 29900 }],
  packages: [
    pkg('tovernet.web.start', 'package', 149000),
    pkg('tovernet.web.firma', 'package', 299000, { recommended: true }),
    pkg('tovernet.plan.hosting', 'recurring', 4900),
    pkg('tovernet.care.monthly', 'recurring', 9900),
    pkg('tovernet.addon.page', 'addon', 19000, { max_quantity: 10 }),
    pkg('tovernet.addon.email', 'addon', 29000, { included_in: ['tovernet.web.firma'] }),
  ],
};
const sample = { display_name: 'Przykładowy Salon', legal_name: 'Przykładowy Salon sp. z o.o.', city: 'Kraków' };

test('catalogue becomes a demo the offer and checkout components read', () => {
  const demo = catalogDemo(catalog, null, sample);
  assert.equal(demo.config.variant, 'beauty_hair');
  assert.equal(demo.config.company.legal_name, sample.legal_name);
  const cart = defaultCart(demo);
  assert.equal(cart.pkg, 'tovernet.web.firma', 'recommended package preselected');
  assert.equal(cart.plan, 'tovernet.care.monthly', 'default plan');
  const lines = cartLines(demo, { ...cart, qty: { 'tovernet.addon.page': 2, 'tovernet.addon.email': 1 } });
  assert.equal(lines.once, 299000 + 38000, 'included add-on not charged');
  assert.deepEqual(cartAddons(demo, { ...cart, qty: { 'tovernet.addon.page': 2, 'tovernet.addon.email': 1 } }),
                   [{ key: 'tovernet.addon.page', quantity: 2 }], 'included add-on not sent');
});

test('buyer company from the register; outside KRS buys as a sole trader', () => {
  const krs = catalogDemo(catalog, { query: '0000123456', kind: 'krs', name: 'SALON SP. Z O.O.', city: 'Kraków', krs: '0000123456', nip: '1234567890' }, sample);
  assert.equal(krs.config.company.legal_form, null);
  const jdg = catalogDemo(catalog, { query: '9990600010', kind: 'other', name: 'Studio Anna Nowak', city: null, krs: null, nip: '9990600010' }, sample);
  assert.equal(jdg.config.company.legal_form, SOLE_TRADER_FORM);
  assert.match(SOLE_TRADER_FORM, /DZIAŁALNOŚĆ|JDG|CEIDG/i, 'Checkout treats it as a protected buyer');
});

test('e-mail typed twice', () => {
  assert.ok(emailsMatch('Ania@Firma.pl ', 'ania@firma.pl'));
  assert.ok(!emailsMatch('ania@firma.pl', 'ania@firma.com'));
  assert.ok(!emailsMatch('ania', 'ania'));
  assert.equal(cleanQuery('526-025-02-74'), '5260250274');
});

test('structured data lists packages with catalogue prices only', () => {
  const offers = catalogOffers(catalog, 'https://tovernet.online/strony-dla-fryzjerow/');
  assert.deepEqual(offers.map((o) => o.price), ['1490.00', '2990.00']);
  assert.equal(offers[0].url, 'https://tovernet.online/strony-dla-fryzjerow/#cennik');
  assert.deepEqual(catalogOffers(null, 'x'), []);
});
