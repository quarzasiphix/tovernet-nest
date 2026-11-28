#!/usr/bin/env node
// Self-hosts every Google font the site uses, so the build never downloads from Google.
// Why: next/font/google fetches fonts at build time, and the Cloudflare Pages build kept
// failing with "Cannot read properties of null (reading '1')" in random font imports.
//
// What it does (rerun it after adding or changing a font call):
//   1. Finds `const x = Family({ ... });` calls importing from 'next/font/google' or from
//      '@/lib/fonts/google/<Family>' in app/, components/, lib/.
//   2. Downloads the union of requested weights, styles, axes and subsets per family as
//      woff2 into public/fonts/g/ (content-hashed names, served with immutable caching).
//   3. Writes lib/fonts/google/<Family>.css (@font-face with Google's unicode-range, plus
//      the className / variable classes each call needs) and <Family>.ts (the font function).
//   4. Rewrites 'next/font/google' imports to the per-family modules.
//
// Run: node scripts/fonts/vendor-google-fonts.mjs   (needs network, no dependencies)

import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = new URL('../..', import.meta.url).pathname;
const SRC_DIRS = ['app', 'components', 'lib'];
const OUT_TS = join(ROOT, 'lib/fonts/google');
const OUT_FILES = join(ROOT, 'public/fonts/g');
const PUBLIC_PREFIX = '/fonts/g/';
// A current desktop Chrome user agent makes Google serve woff2 split by subset.
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36';
const FALLBACK = {
  'Sans Serif': "system-ui, -apple-system, 'Segoe UI', Arial, sans-serif",
  Serif: "Georgia, 'Times New Roman', serif",
  Monospace: "ui-monospace, Menlo, Consolas, monospace",
  Display: "system-ui, -apple-system, 'Segoe UI', Arial, sans-serif",
  Handwriting: 'cursive',
};

const CALL_RE = /=\s*([A-Z][A-Za-z_]+)\((\{[^\n]*?\})\);/g;
const IMPORT_RE = /import\s*\{([^}]+)\}\s*from\s*['"](?:next\/font\/google|@\/lib\/fonts\/google\/[A-Za-z_]+)['"];?/g;

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.(ts|tsx)$/.test(name) && !p.startsWith(OUT_TS)) out.push(p);
  }
  return out;
}

const list = (v, dflt) => (v === undefined ? dflt : Array.isArray(v) ? v : [v]);
const slug = (family) => family.toLowerCase().replace(/[^a-z0-9]+/g, '-');

// Must match lib/fonts/google/face.ts.
function classNames(fn, opts) {
  const base = `gf-${slug(fn)}`;
  const weights = list(opts.weight, ['variable']);
  const styles = list(opts.style, ['normal']);
  const w = weights.length === 1 && weights[0] !== 'variable' ? `-w${weights[0]}` : '';
  const s = styles.length === 1 ? `-s${styles[0]}` : '';
  return {
    className: base + w + s,
    variable: opts.variable ? `${base}-v${opts.variable.replace(/^-+/, '')}` : null,
    weight: w ? weights[0] : null,
    style: s ? styles[0] : null,
  };
}

// 1. Collect calls.
const files = SRC_DIRS.flatMap((d) => walk(join(ROOT, d)));
const families = new Map(); // fn -> { calls: [opts], files: Set }
const sources = new Map();
for (const file of files) {
  const text = readFileSync(file, 'utf8');
  const imported = new Set();
  for (const m of text.matchAll(IMPORT_RE)) m[1].split(',').map((x) => x.trim()).filter(Boolean).forEach((x) => imported.add(x));
  if (!imported.size) continue;
  sources.set(file, text);
  for (const m of text.matchAll(CALL_RE)) {
    if (!imported.has(m[1])) continue;
    const opts = Function(`"use strict"; return (${m[2]});`)();
    if (!families.has(m[1])) families.set(m[1], { calls: [] });
    families.get(m[1]).calls.push(opts);
  }
}
if (!families.size) throw new Error('no font calls found');

// 2. Google metadata for axis ranges and categories.
const metaRes = await fetch('https://fonts.google.com/metadata/fonts');
if (!metaRes.ok) throw new Error(`metadata ${metaRes.status}`);
const meta = new Map((await metaRes.json()).familyMetadataList.map((f) => [f.family, f]));

const fmt = (n) => String(Number(n));
function cssUrl(family, info, calls) {
  const subsets = new Set();
  const styles = new Set();
  const weights = new Set();
  const axes = new Set();
  let variable = false;
  for (const c of calls) {
    list(c.subsets, ['latin']).forEach((x) => subsets.add(x));
    list(c.style, ['normal']).forEach((x) => styles.add(x));
    const w = list(c.weight, ['variable']);
    if (w.includes('variable')) variable = true; else w.forEach((x) => weights.add(String(x)));
    list(c.axes, []).forEach((x) => axes.add(x));
  }
  const range = (tag) => {
    const a = info.axes.find((x) => x.tag === tag);
    if (!a) throw new Error(`${family}: no axis ${tag}`);
    return `${fmt(a.min)}..${fmt(a.max)}`;
  };
  if (variable && !info.axes.some((a) => a.tag === 'wght')) throw new Error(`${family}: not a variable font`);
  // Fixed weights that a variable range already covers need no separate request.
  const wghtValues = variable ? [range('wght')] : [...weights].sort((a, b) => a - b);
  const tags = [...axes].filter((t) => t !== 'wght');
  const ital = styles.has('italic');
  const order = (t) => (t === t.toLowerCase() ? 0 : 1);
  const keys = [...(ital ? ['ital'] : []), ...tags, 'wght'].sort((a, b) => order(a) - order(b) || (a < b ? -1 : 1));
  const tuples = [];
  for (const it of ital ? (styles.has('normal') ? [0, 1] : [1]) : [null]) {
    for (const w of wghtValues) {
      tuples.push(keys.map((k) => (k === 'ital' ? it : k === 'wght' ? w : range(k))).join(','));
    }
  }
  const spec = `${family.replace(/ /g, '+')}:${keys.join(',')}@${tuples.join(';')}`;
  return { url: `https://fonts.googleapis.com/css2?family=${spec}&display=swap`, subsets };
}

rmSync(OUT_FILES, { recursive: true, force: true });
mkdirSync(OUT_FILES, { recursive: true });
rmSync(OUT_TS, { recursive: true, force: true });
mkdirSync(OUT_TS, { recursive: true });

let bytes = 0;
let fileCount = 0;
for (const [fn, { calls }] of [...families].sort()) {
  const family = fn.replace(/_/g, ' ');
  const info = meta.get(family);
  if (!info) throw new Error(`unknown family ${family}`);
  const { url, subsets } = cssUrl(family, info, calls);
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`${family}: ${res.status} ${url}\n${await res.text()}`);
  const css = await res.text();

  // Google's response: "/* subset */\n@font-face { ... }" blocks. Keep requested subsets only.
  const faces = [];
  for (const m of css.matchAll(/\/\*\s*([\w-]+)\s*\*\/\s*(@font-face\s*\{[^}]+\})/g)) {
    if (!subsets.has(m[1])) continue;
    let face = m[2];
    const src = face.match(/url\((https:[^)]+)\)/);
    if (!src) throw new Error(`${family}: face without url`);
    const fileRes = await fetch(src[1], { headers: { 'User-Agent': UA } });
    if (!fileRes.ok) throw new Error(`${family}: font file ${fileRes.status}`);
    const buf = Buffer.from(await fileRes.arrayBuffer());
    const name = `${slug(family)}-${createHash('sha256').update(buf).digest('hex').slice(0, 12)}.woff2`;
    try { statSync(join(OUT_FILES, name)); } catch { writeFileSync(join(OUT_FILES, name), buf); bytes += buf.length; fileCount++; }
    face = face.replace(src[1], PUBLIC_PREFIX + name).replace(/font-display:\s*\w+/, 'font-display: swap');
    faces.push(`/* ${m[1]} */\n${face}`);
  }
  if (!faces.length) throw new Error(`${family}: no faces for ${[...subsets]}`);

  const stack = `'${family}', ${FALLBACK[info.category] ?? 'sans-serif'}`;
  const rules = new Map();
  for (const c of calls) {
    const n = classNames(fn, c);
    const decl = [`font-family: ${stack};`, n.weight && `font-weight: ${n.weight};`, n.style && `font-style: ${n.style};`].filter(Boolean).join(' ');
    rules.set(n.className, `.${n.className} { ${decl} }`);
    if (n.variable) rules.set(n.variable, `.${n.variable} { ${c.variable}: ${stack}; }`);
  }
  writeFileSync(join(OUT_TS, `${fn}.css`), `/* Generated by scripts/fonts/vendor-google-fonts.mjs. Do not edit. */\n${faces.join('\n')}\n${[...rules.values()].join('\n')}\n`);
  writeFileSync(join(OUT_TS, `${fn}.ts`), `// Generated by scripts/fonts/vendor-google-fonts.mjs. Do not edit.\nimport './${fn}.css';\nimport { googleFace } from './face';\n\nexport const ${fn} = googleFace(${JSON.stringify(fn)}, ${JSON.stringify(stack)});\n`);
  console.log(`${family}: ${faces.length} faces`);
}

writeFileSync(join(OUT_TS, 'face.ts'), `// Generated by scripts/fonts/vendor-google-fonts.mjs. Do not edit.
// Same surface as next/font/google (className, variable, style), backed by self-hosted files.
// Class names must match classNames() in the generator, which writes the CSS for them.

type Options = {
  subsets?: string[];
  weight?: string | string[];
  style?: string | string[];
  axes?: string[];
  display?: string;
  preload?: boolean;
  variable?: string;
};

export type GoogleFont = { className: string; variable: string; style: { fontFamily: string; fontWeight?: number; fontStyle?: string } };

const list = (v: string | string[] | undefined, dflt: string[]) => (v === undefined ? dflt : Array.isArray(v) ? v : [v]);
const slug = (family: string) => family.toLowerCase().replace(/[^a-z0-9]+/g, '-');

export function googleFace(fn: string, stack: string) {
  return (opts: Options): GoogleFont => {
    const base = \`gf-\${slug(fn)}\`;
    const weights = list(opts.weight, ['variable']);
    const styles = list(opts.style, ['normal']);
    const weight = weights.length === 1 && weights[0] !== 'variable' ? weights[0] : null;
    const style = styles.length === 1 ? styles[0] : null;
    return {
      className: base + (weight ? \`-w\${weight}\` : '') + (style ? \`-s\${style}\` : ''),
      variable: opts.variable ? \`\${base}-v\${opts.variable.replace(/^-+/, '')}\` : '',
      style: { fontFamily: stack, ...(weight ? { fontWeight: Number(weight) } : {}), ...(style ? { fontStyle: style } : {}) },
    };
  };
}
`);

// 4. Point imports at the per-family modules.
for (const [file, text] of sources) {
  const next = text.replace(IMPORT_RE, (_, names) => names.split(',').map((x) => x.trim()).filter(Boolean)
    .map((n) => `import { ${n} } from '@/lib/fonts/google/${n}';`).join('\n'));
  if (next !== text) { writeFileSync(file, next); console.log(`rewrote ${relative(ROOT, file)}`); }
}
console.log(`${families.size} families, ${fileCount} files, ${(bytes / 1024).toFixed(0)} KiB`);
