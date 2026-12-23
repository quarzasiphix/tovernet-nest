// Captures the fictional sample site of every niche landing page as a hub thumbnail:
// public/templates/<niche key>.webp (600x375), used by app/strony-dla/page.tsx.
// Usage: npm run build, serve out/ (npm run preview:serve), then
//   PLAYWRIGHT_MODULE=$(npm root -g)/playwright node scripts/capture-templates.mjs http://localhost:3001
// Needs ImageMagick `convert` with WebP support.
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const base = (process.argv[2] || 'http://localhost:3001').replace(/\/$/, '');
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const outDir = path.resolve('public/templates');
mkdirSync(outDir, { recursive: true });

// Niche keys and paths from the static export's hub (no TS loader needed).
const hub = readFileSync(path.resolve('out/strony-dla/index.html'), 'utf8');
const niches = [...hub.matchAll(/<a class="tn-tpl" href="([^"]+)"><span class="tn-tpl__shot"><img[^>]*src="\/templates\/([^".]+)\.webp"/g)].map((m) => ({ path: m[1], key: m[2] }));
if (!niches.length) throw new Error('No template cards found in out/strony-dla/index.html');

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM || undefined });
const page = await browser.newPage({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1 });
await page.addInitScript(() => localStorage.setItem('tovernet_consent', JSON.stringify({ v: 1, analytics: false, at: new Date().toISOString() })));
for (const n of niches) {
  await page.goto(base + n.path, { waitUntil: 'networkidle' });
  const sample = page.locator('.tn-sample').first();
  await sample.scrollIntoViewIfNeeded();
  await page.waitForTimeout(600);
  const png = path.join(tmpdir(), `tpl-${n.key}.png`);
  await sample.screenshot({ path: png });
  execFileSync('convert', [png, '-gravity', 'north', '-crop', '1280x800+0+0', '+repage', '-resize', '600x375^', '-extent', '600x375', '-quality', '72', path.join(outDir, `${n.key}.webp`)]);
  console.log(n.key);
}
await browser.close();
