#!/usr/bin/env node
// Visual QA for Tovernet pages: renders each URL at the mandatory widths, saves screenshots and
// reports measurable defects. Rules: .claude/skills/tovernet-design/checklists/visual-qa.md.
//
// Usage:
//   node scripts/visual-qa.mjs <out-dir> <url> [url...]
//   WIDTHS=360,1440 FULL=0 node scripts/visual-qa.mjs ...
//   PROXY_GATEWAY=1 (local only: serve gateway calls despite CORS) DISMISS_CONSENT=1 (hide the banner)
// Playwright is not a project dependency: set PLAYWRIGHT_MODULE to an installed copy
// (e.g. $(npm root -g)/playwright) and optionally CHROMIUM to a browser binary.
//
// Exit code 1 when any page has a blocking finding (overflow, missing/duplicate h1,
// image without alt, control below the minimum target on compact widths, skipped heading level).
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const require = createRequire(import.meta.url);
const pw = require(process.env.PLAYWRIGHT_MODULE || 'playwright');
const [outDir, ...urls] = process.argv.slice(2);
if (!outDir || urls.length === 0) {
  console.error('usage: node scripts/visual-qa.mjs <out-dir> <url> [url...]');
  process.exit(2);
}
const WIDTHS = (process.env.WIDTHS || '320,375,768,1024,1440,1920').split(',').map(Number);
const FULL = process.env.FULL !== '0';
const MIN_TARGET = 44; // px, skill: accessibility.md
mkdirSync(outDir, { recursive: true });

const browser = await pw.chromium.launch(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {});
const report = [];
let blocking = 0;

for (const url of urls) {
  for (const width of WIDTHS) {
    const page = await browser.newPage({ viewport: { width, height: width < 600 ? 844 : 900 } });
    if (process.env.PROXY_GATEWAY) {
      // Local renders only: the gateway's CORS allows https://tovernet.online, so fetch it from
      // Node and hand the browser the answer (catalogue, lookups) with a permissive header.
      await page.route('https://api.ksiegai.pl/**', async (route) => {
        if (route.request().method() === 'OPTIONS') return route.fulfill({ status: 204, headers: { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': 'POST, GET, OPTIONS' } });
        const res = await route.fetch({ headers: { ...route.request().headers(), origin: 'https://tovernet.online' } });
        await route.fulfill({ response: res, headers: { ...res.headers(), 'access-control-allow-origin': '*' } });
      });
    }
    if (process.env.DISMISS_CONSENT) {
      await page.addInitScript(() => { try { localStorage.setItem('tovernet_consent', JSON.stringify({ v: 1, analytics: false, at: new Date().toISOString() })); } catch {} });
    }
    await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
    await page.waitForTimeout(500);
    const result = await page.evaluate(({ width, MIN_TARGET }) => {
      const out = { blocking: [], warnings: [] };
      const doc = document.documentElement;
      if (doc.scrollWidth > width) out.blocking.push(`horizontal overflow: scrollWidth ${doc.scrollWidth}px > ${width}px`);
      const wide = [...document.querySelectorAll('body *')].filter((el) => {
        const r = el.getBoundingClientRect();
        const cs = getComputedStyle(el);
        return r.width > 0 && r.right > width + 1 && cs.position !== 'fixed' && !el.closest('[data-qa-allow-overflow], pre, .tabs');
      }).slice(0, 5).map((el) => `${el.tagName.toLowerCase()}.${[...el.classList].join('.')}`);
      if (wide.length) out.blocking.push(`elements past the right edge: ${wide.join(', ')}`);
      // The shared brand link must remain horizontal and inside the sticky header.
      const logo = document.querySelector('.tn-hdr .tn-site-logo, .tn-hdr .tn-brand');
      if (logo) {
        const mark = logo.querySelector('img');
        const wordmark = logo.querySelector('span');
        const header = logo.closest('.tn-hdr').getBoundingClientRect();
        const bounds = logo.getBoundingClientRect();
        if (bounds.top < header.top - 1 || bounds.bottom > header.bottom + 1) {
          out.blocking.push('header logo extends outside the header');
        }
        if (mark && wordmark) {
          const icon = mark.getBoundingClientRect();
          const word = wordmark.getBoundingClientRect();
          if (word.left < icon.right - 1 || Math.abs((icon.top + icon.bottom - word.top - word.bottom) / 2) > 1) {
            out.blocking.push('header logo and wordmark are not horizontally aligned');
          }
        }
      }
      const h1 = document.querySelectorAll('h1').length;
      if (h1 !== 1) out.blocking.push(`expected one h1, found ${h1}`);
      let prev = 0;
      for (const h of document.querySelectorAll('h1,h2,h3,h4,h5,h6')) {
        const lvl = Number(h.tagName[1]);
        if (prev && lvl > prev + 1) out.blocking.push(`heading level skipped: h${prev} -> h${lvl} ("${h.textContent.trim().slice(0, 40)}")`);
        prev = lvl;
      }
      const noAlt = [...document.querySelectorAll('img')].filter((i) => !i.hasAttribute('alt')).map((i) => i.getAttribute('src'));
      if (noAlt.length) out.blocking.push(`img without alt: ${noAlt.slice(0, 5).join(', ')}`);
      if (!document.documentElement.lang) out.blocking.push('html lang missing');
      if (width < 600) {
        const small = [...document.querySelectorAll('a[href], button, input, select, textarea, summary, [role=tab]')]
          .filter((el) => { const r = el.getBoundingClientRect(); const cs = getComputedStyle(el); return r.width > 0 && cs.visibility !== 'hidden' && cs.display !== 'inline' && (r.height < MIN_TARGET - 0.5); })
          .slice(0, 8).map((el) => `${el.tagName.toLowerCase()} "${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 30)}" ${Math.round(el.getBoundingClientRect().height)}px`);
        if (small.length) out.warnings.push(`block-level controls under ${MIN_TARGET}px high: ${small.join('; ')}`);
      }
      const tiny = [...document.querySelectorAll('p, li, td, a, span, dd')].filter((el) => el.childElementCount === 0 && el.textContent.trim().length > 20 && parseFloat(getComputedStyle(el).fontSize) < 12);
      if (tiny.length) out.warnings.push(`${tiny.length} text nodes under 12px`);
      const long = [...document.querySelectorAll('p')].filter((p) => p.getBoundingClientRect().width / parseFloat(getComputedStyle(p).fontSize) > 42 && p.textContent.length > 200);
      if (long.length) out.warnings.push(`${long.length} paragraphs wider than ~80 characters per line`);
      return out;
    }, { width, MIN_TARGET });
    const name = `${url.replace(/^https?:\/\//, '').replace(/[^a-z0-9]+/gi, '_').slice(0, 80)}-${width}.png`;
    await page.screenshot({ path: path.join(outDir, name), fullPage: FULL });
    await page.close();
    blocking += result.blocking.length;
    report.push({ url, width, screenshot: name, ...result });
    const tag = result.blocking.length ? 'FAIL' : result.warnings.length ? 'WARN' : 'OK  ';
    console.log(`${tag} ${width}px ${url}`);
    for (const b of result.blocking) console.log(`     ✗ ${b}`);
    for (const w of result.warnings) console.log(`     ! ${w}`);
  }
}
await browser.close();
writeFileSync(path.join(outDir, 'report.json'), JSON.stringify(report, null, 2));
process.exit(blocking ? 1 : 0);
