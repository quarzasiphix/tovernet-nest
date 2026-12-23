# Implementation review checklist

Run before opening a PR for any redesigned page or component. Every unchecked item needs a written
reason in the PR.

## Tokens and structure
- [ ] No raw hex, px spacing, font sizes, radii, shadows or durations in components (grep the diff for `#[0-9a-f]{3,6}`, `\d+px` outside tokens/comments).
- [ ] Section padding uses `--tn-section-y`; heading → content uses `--tn-space-8`.
- [ ] Content sits in the shared container; columns follow the 4/8/12 grid and allowed splits.
- [ ] No card-in-card, no pill buttons, ≤ 1 inverse band + footer, no gradients/glows.
- [ ] Existing components reused (header, footer, list row, product block, pricing table, screenshot frame); no near-duplicates.

## Content and claims
- [ ] Prices/terms traced to catalogue or offer template (state which); VAT line from `lib/seller.ts`.
- [ ] Each product/feature shows its real status; roadmap items not in inclusions.
- [ ] Case studies and screenshots cleared in `lib/tovernet/portfolio.ts`; POK not shown as Związki.
- [ ] No testimonials, stats, logos or promises without source and approval.
- [ ] Copy follows marketing-pages.md (H1 ≤ 12 words, lead ≤ 2 sentences, no banned filler).

## Behaviour
- [ ] Keyboard: all controls reachable, visible focus, Esc closes menus, skip link works.
- [ ] Forms: labels, hints, errors, preserved input, no password/secret fields, success state.
- [ ] Loading/empty/error states for data from the API; static-export fallback works with the API down.
- [ ] Analytics events follow existing PostHog names in `lib/tovernet/analytics.ts`; no PII, tokens or raw URLs with fragments in events.

## SEO and routing
- [ ] Existing URLs still resolve (or 301 in `public/_redirects`); canonical, hreflang, sitemap entries updated.
- [ ] Title/description unique; JSON-LD valid and truthful.
- [ ] `npm run build` (static export) passes; `npm run test:public-content` passes.

## Evidence in the PR
- [ ] Screenshots at 360/390 and 1440 (PL, and EN if the page exists), plus `scripts/visual-qa.mjs` output with 0 blocking findings.
