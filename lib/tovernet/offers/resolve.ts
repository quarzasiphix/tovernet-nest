// Template + customer overrides -> the definition the customer sees.
//
// Merge rules (deterministic, no code per customer):
//   - plain objects merge deeply; an override value replaces the default at that path;
//   - arrays of objects that all have a `key` merge by key: a matching item merges field by field,
//     an item with `_remove: true` is dropped, a new key is appended in override order;
//   - any other array (strings, numbers, mixed) is replaced as a whole;
//   - `null` in an override is a value (e.g. trial: null switches the testing environment off).
// Resolution never mutates the template. The result is validated before it can be published.

import type { OfferInstance, OfferTemplate, ResolvedOffer, ServiceOfferDefinition } from './types';

type Json = unknown;

const isObject = (v: Json): v is Record<string, Json> => typeof v === 'object' && v !== null && !Array.isArray(v);
const isKeyedArray = (v: Json): v is Record<string, Json>[] =>
  Array.isArray(v) && v.length > 0 && v.every((x) => isObject(x) && typeof x.key === 'string');

function clone<T>(v: T): T {
  return v === undefined ? v : (JSON.parse(JSON.stringify(v)) as T);
}

export function mergeOverrides(base: Json, override: Json): Json {
  if (override === undefined) return clone(base);
  if (isObject(base) && isObject(override)) {
    const out: Record<string, Json> = clone(base) as Record<string, Json>;
    for (const [k, v] of Object.entries(override)) {
      if (k === '_remove') continue;
      out[k] = k in out ? mergeOverrides(out[k], v) : clone(v);
    }
    return out;
  }
  if (Array.isArray(base) && Array.isArray(override) && (isKeyedArray(base) || base.length === 0) && isKeyedArray(override)) {
    const out: Record<string, Json>[] = [];
    const byKey = new Map(override.map((o) => [o.key as string, o]));
    for (const item of base as Record<string, Json>[]) {
      const o = byKey.get(item.key as string);
      if (o?._remove === true) continue;
      out.push(o ? (mergeOverrides(item, o) as Record<string, Json>) : clone(item));
    }
    const known = new Set((base as Record<string, Json>[]).map((i) => i.key));
    for (const o of override) if (!known.has(o.key) && o._remove !== true) out.push(mergeOverrides({}, o) as Record<string, Json>);
    return out;
  }
  return clone(override);
}

function getPath(obj: Json, path: string): Json {
  return path.split('.').reduce<Json>((acc, k) => (isObject(acc) ? acc[k] : undefined), obj);
}

export function findTemplate(templates: OfferTemplate[], key: string, version: number): OfferTemplate {
  const t = templates.find((x) => x.key === key && x.version === version);
  if (!t) throw new Error(`unknown template ${key} v${version}`);
  return t;
}

/** Latest version of a template: what a new offer starts from. Existing offers keep their own version. */
export function latestTemplate(templates: OfferTemplate[], key: string): OfferTemplate {
  const all = templates.filter((x) => x.key === key).sort((a, b) => b.version - a.version);
  if (!all[0]) throw new Error(`unknown template ${key}`);
  return all[0];
}

export function resolveOffer(templates: OfferTemplate[], inst: OfferInstance): ResolvedOffer {
  const t = findTemplate(templates, inst.templateKey, inst.templateVersion);
  const definition = mergeOverrides(t.defaults, inst.overrides) as ResolvedOffer['definition'];
  if (definition.engine !== t.engine) throw new Error('engine cannot be overridden');
  for (const path of t.required) {
    const v = getPath(definition, path);
    if (v === undefined || v === null || v === '') throw new Error(`missing ${path}`);
  }
  if (definition.engine === 'service-v1') {
    definition.id = inst.offerId;
    const problems = validateServiceOffer(definition);
    if (problems.length) throw new Error(`invalid offer: ${problems.join('; ')}`);
  } else {
    definition.definition.id = inst.offerId;
  }
  return { offerId: inst.offerId, templateKey: t.key, templateVersion: t.version, productLine: t.productLine, engine: t.engine, definition };
}

const int = (n: unknown) => typeof n === 'number' && Number.isInteger(n);

/** Structural checks that keep a misconfigured offer from being published. Empty = valid. */
export function validateServiceOffer(d: ServiceOfferDefinition): string[] {
  const p: string[] = [];
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d.validUntil)) p.push('validUntil must be YYYY-MM-DD');
  if (!d.packages.length) p.push('at least one package');
  const keys = new Set<string>();
  for (const pkg of d.packages) {
    if (keys.has(pkg.key)) p.push(`duplicate package ${pkg.key}`);
    keys.add(pkg.key);
    if (!int(pkg.priceMinor) || pkg.priceMinor < 0) p.push(`package ${pkg.key}: price must be integer grosze >= 0`);
    // Something not built is never sold as included.
    for (const b of pkg.benefits) if (b.status === 'roadmap') p.push(`package ${pkg.key}: "${b.title}" is roadmap, move it to roadmap[]`);
  }
  if (d.packages.filter((x) => x.recommended).length > 1) p.push('at most one recommended package');
  for (const s of d.services) {
    if (s.unitMinor !== null && (!int(s.unitMinor) || s.unitMinor < 0)) p.push(`service ${s.key}: bad price`);
    if (!int(s.maxQuantity) || s.maxQuantity < 1) p.push(`service ${s.key}: bad maxQuantity`);
  }
  if (!d.arrangements.length) p.push('at least one payment arrangement');
  for (const a of d.arrangements) {
    if (!int(a.instalments) || a.instalments < 0 || a.instalments > 36) p.push(`arrangement ${a.key}: instalments 0..36`);
    if ('minor' in a.upfront && (!int(a.upfront.minor) || a.upfront.minor < 0)) p.push(`arrangement ${a.key}: bad upfront`);
    if ('percent' in a.upfront && !(a.upfront.percent > 0 && a.upfront.percent <= 100)) p.push(`arrangement ${a.key}: percent 1..100`);
    if (a.instalments === 0 && !('percent' in a.upfront && a.upfront.percent === 100)) {
      // A single payment is expressed as 100 %, so it follows any price override.
      p.push(`arrangement ${a.key}: no instalments needs upfront 100 %`);
    }
  }
  if (!d.arrangements.some((a) => a.key === d.recommendedArrangement)) p.push('recommendedArrangement must name an arrangement');
  if (d.subscription) {
    if (!int(d.subscription.freeMonths) || d.subscription.freeMonths < 0) p.push('freeMonths must be an integer >= 0');
    if (!d.subscription.plans.length) p.push('subscription needs a plan');
    for (const pl of d.subscription.plans) if (!int(pl.monthlyMinor) || pl.monthlyMinor < 0) p.push(`plan ${pl.key}: bad price`);
  }
  if (d.trial) {
    if (d.trial.automaticCharges !== false) p.push('trial must never charge automatically');
    for (const [k, v] of Object.entries(d.trial.limits)) if (!int(v) || v < 1) p.push(`trial limit ${k} must be >= 1`);
  }
  return p;
}
