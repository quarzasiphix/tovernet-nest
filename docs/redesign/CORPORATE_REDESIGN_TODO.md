# Corporate redesign — implementation TODO

Date: 2026-12-23 | Status: planned, no runtime changes.
Specification: [CORPORATE_REDESIGN.md](CORPORATE_REDESIGN.md). Check [shared ecosystem](../white-label-ecosystem-vision.md), [sales workflow](../sales/WEBSITE_CHECKOUT_INTEGRATION.md), [offer rules](../offers/README.md), and current open/merged PRs. Tasks are checkable only after evidence/tests, not just writing mockups. Dependencies below are to be verified against current state.

## P0 — audit and direction (first)
- [ ] Fetch current main and old redesign ref; inspect git diff, route inventory, assets, current build, existing test/analytics/offer/auth/checkout flow. Audit PRs #1/#2/#3/#7 and other recent branches; record what to keep, defer, integrate or replace.
- [ ] Read general design system sources (Apple HIG, Material 3 layout, Fluent 2, Carbon) for accessibility, layout, spacing and responsive principles. Draft an original Tovernet visual system, not a copy of any website.
- [ ] Generate 2–3 contrasting desktop/mobile homepage design explorations; use true products/screens, proposed palette and company identity. Present to founder and obtain selection before whole-site rollout.
- [ ] Produce IA/route map, current route and SEO redirect/anchor plan, content inventory with real feature/status evidence, migration plan for localized pages; do not remove useful routes.
- [ ] Identify actual published catalogue/maintenance terms and current quote/offer/QR workflow, document missing pieces and owners; don't overwrite pricing in marketing.
- [ ] Create separate implementation branch from selected baseline; leave old redesign and unrelated work untouched.

## P0 — sales-ready foundation
- [ ] Implement approved global marketing tokens, typography, responsive shell/header/footer and reusable components. Keep portal/offer flow and historic documents functional, integrate selected reference components rather than wholesale merging old aesthetic.
- [ ] Rebuild homepage as product-led company, usable at 360px and desktop; include 3 pillars, real visual evidence, product links and commercial CTAs. No animation/numbering/gradient clutter.
- [ ] Dedicated services and pricing comparison using authoritative catalogue or justified, tested synced static snapshot; website setup, maintenance, optional additions, custom scope and transparent approved terms. Real prices and service terms, no unsupported promotions.
- [ ] Launch-ready beauty industry page with three commercial paths (new site, existing-site booking integration, redesign), real demo or clearly marked concept, plain-language offer and free opt-in directory benefit only when available. Do not claim Booksy replacement reach; leave SDK mechanics to canonical KsięgaI/Dalvo work.
- [ ] Verify mobile in-person sales flow: demo -> compare -> company lookup -> personal offer -> scoped QR/resume link -> review. Use existing authorization/offer lifecycle; preserve QR privacy, expiry and attribution; write integration tests.
- [ ] Verify contact/enquiry, existing customer account and public quote/checkout flow. Signature, Tap to Pay, 0 upfront/installments and native client CRM handoff are dependent backend tasks and approved terms; don't fake them in UI.
- [ ] Measure qualified enquiries, package/quote/offer/acceptance events with existing PostHog conventions and no PII. Add explicit QA evidence of functional funnels.

## P1 — portfolio / products / industry pages
- [ ] Revise portfolio index/case studies with verified project evidence and safe screenshots. POK independent customer, Nekrolog, Gryfin and other cleared projects; no fabricated outcomes, unapproved project data or customer testimonials.
- [ ] Product index and dedicated KsięgaI/Dalvo/Związki presentations; explain product/client separation and each brand's market/capabilities as verified. Do not list unapproved Anemalo or transport venture/brand.
- [ ] Funeral solution, breeders, kennel clubs/other associations and professional-service pages, using existing content and PR-specific work. Respect WZHZ, POK and other client commitments.
- [ ] Company/about, engineering, support, legal links, language switcher, accessible contact. Consolidate duplicate marketing text without dropping useful user/SEO content.
- [ ] Test all high-intent and existing localized routes, anchors, metadata, sitemaps, canonical/hreflang, schema; preserve static export.

## P1 — developer hub, parallel to SDK work
- [ ] Coordinate with KsięgaI public API / SDK / MCP and booking/directory plans. Index only released docs, clearly label preview/roadmap; never invent package install names, APIs or public repos.
- [ ] Add SDK/API-specific marketing and practical developer guides once verified, including association/foundation use cases and booking integration with existing websites. Canonical technical docs live in owning repos; avoid duplicated/stale API docs.
- [ ] Cross-link business/industry pages to genuine integration docs and product docs; public helpful directories remain a parallel acquisition workstream, not a redesign blocker.
- [ ] Track developer adoption separately from agency lead funnels.

## P2 — expansion and polish
- [ ] Market-specific NL/EN landing/checkout and commercial terms after approval; use the existing billing details acquisition pages as appropriate.
- [ ] Improve SEO/performance, real evidence and customer handoff, optional animations only if they improve comprehension; iterate with measured conversions.
- [ ] Consider other products/ventures only after brand, ownership, market fit and public availability confirmed.

## Required gates per PR
- [ ] Check current baseline/related PRs; no changes to historical signed agreements, production data or unrelated releases; no deployment without approval.
- [ ] Build/static export, typecheck/lint when supported, relevant unit/integration/public-content/offer tests. Record exact commands/results and known limitations.
- [ ] Render agreed desktop/mobile views (360, 390, 768, 1024, 1440) in PL/EN; check text overflow, spacing, contrast, keyboard focus, touch targets, responsive nav, reduced motion and screenshots.
- [ ] Validate SEO, link integrity, accurate availability/price/claim, offer lifecycle parity, privacy, existing customer login/links, real form/error states. No inert CTA or counterfeit live feature. Attach screenshots and change summary for review.
- [ ] Mark complete only with evidence. Stop at approval/production boundaries, report blockers and keep tasks open.
