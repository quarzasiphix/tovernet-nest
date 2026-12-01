// Prints idempotent SQL that registers every template version from lib/tovernet/offers/templates
// in tovernet.offer_templates (ksiegai). Paste the output into a new ksiegai migration when a
// template version is added. Existing rows are never updated (ON CONFLICT DO NOTHING), and the
// table refuses changes to a published version, so a template edit cannot touch issued offers.
//
// Run: node scripts/offer-templates-sql.mjs > /tmp/templates.sql

import { registerHooks } from 'node:module';
import { createHash } from 'node:crypto';

registerHooks({
  resolve(spec, ctx, next) {
    try { return next(spec, ctx); } catch (e) {
      if (spec.startsWith('.') && !spec.endsWith('.ts')) return next(`${spec}.ts`, ctx);
      throw e;
    }
  },
});

const { TEMPLATES } = await import('../lib/tovernet/offers/templates/index.ts');

const q = (s) => `'${String(s).replaceAll("'", "''")}'`;
const tag = (s) => { let t = 'tpl'; while (s.includes(`$${t}$`)) t += 'x'; return `$${t}$`; };

for (const t of TEMPLATES) {
  const defaults = JSON.stringify(t.defaults);
  const sha = createHash('sha256').update(defaults).digest('hex');
  const d = tag(defaults);
  console.log(`INSERT INTO tovernet.offer_templates (key, version, product_line, engine, title, description, defaults, required, defaults_sha256)
VALUES (${q(t.key)}, ${t.version}, ${q(t.productLine)}, ${q(t.engine)}, ${q(t.title)}, ${q(t.description)},
  ${d}${defaults}${d}::jsonb, ARRAY[${t.required.map(q).join(', ')}]::text[], ${q(sha)})
ON CONFLICT (key, version) DO NOTHING;
`);
}
