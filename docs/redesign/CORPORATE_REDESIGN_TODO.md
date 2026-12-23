# Corporate redesign — implementation TODO (central list)

Date: 2026-12-23 | Last updated: 2026-12-23 (design-system + concepts stage) | Branch: `feat/tovernet-corporate-redesign`
Specification: [CORPORATE_REDESIGN.md](CORPORATE_REDESIGN.md). Index of all related docs: [README.md](README.md).
This is the **only** TODO list for the Tovernet website redesign, its services pages and website-side
sales work. Backend work is tracked in the owning repos (links in "Dependencies"); do not duplicate it here.
Tasks are checkable only with evidence. Stop at approval/production boundaries.

## Decisions needed from the founder (blocking items marked ⛔)

- [ ] ⛔ D1 Visual direction: A "Struktura" (recommended), B "Platforma", C "Ścieżki" — [VISUAL_DIRECTIONS.md](VISUAL_DIRECTIONS.md)
- [ ] ⛔ D2 Homepage H1 line
- [ ] ⛔ D3 Official product spelling: "KsięgaI" vs "Księgai" (legibility: capital I reads as l)
- [ ] D4 Flat logo variant replacing the purple gradient mark
- [ ] D5 Typeface (Inter recommended)
- [ ] D6 Keep "Baza wiedzy / O nas / Kontakt" out of the top bar (recommended) or add them
- [ ] D7 Move `/pl/projekty/ksiegai|dalvo` to `/pl/produkty/*` with 301 (recommended) or keep
- [ ] D8 May WZHZ be named publicly as a Związki customer? Is Tovernet Związki shown as "Dostępny"?
- [ ] D9 Is MCP (`mcp.ksiegai.pl/mcp`) public and listable on the developer hub?
- [ ] P1 Rebuild priced by package when scope fits (modernisation page) · P2 refresh/takeover pricing model · P3 standalone rebranding offer
- [ ] ⛔ (assessment launch) Tax adviser answer on art. 113 ust. 13 / free assessment — [FREE_INFRASTRUCTURE_ASSESSMENT.md §8](../services/FREE_INFRASTRUCTURE_ASSESSMENT.md)
- [ ] S1–S4 In-person sales: deferred-payment policy, QR expiry, approved demos, default close — [IN_PERSON_SALES.md §5](../sales/IN_PERSON_SALES.md)

## P0 — audit and direction

- [x] Fetch main and old redesign; diff, route inventory, assets; audit PRs #1–#8, issue #9, plans. Evidence: [AUDIT_2026-12-23.md](AUDIT_2026-12-23.md).
- [x] Research Apple HIG, Material 3/Android window classes, Fluent 2, Carbon, Atlassian, Ant Design; draft original system. Evidence: `.claude/skills/tovernet-design/references/design-principles.md` (sources cited), `styles/tovernet-tokens.css`.
- [x] Reusable agent design skill + checklists; pointers in `AGENTS.md`, `AGENT_GUIDE.md`, creative-director agent.
- [x] Three distinct homepage concepts + service-page concept, rendered 320–1920, QA script 0 blocking findings. Evidence: `docs/redesign/concepts/`, `scripts/visual-qa.mjs`.
- [x] Positioning, IA/route map with preservation rules. Evidence: [POSITIONING.md](POSITIONING.md), [INFORMATION_ARCHITECTURE.md](INFORMATION_ARCHITECTURE.md).
- [x] Identify published catalogue terms and offer/QR workflow gaps. Evidence: AUDIT §4, [IN_PERSON_SALES.md](../sales/IN_PERSON_SALES.md) §1.
- [x] Separate implementation branch from current main; old redesign untouched.
- [ ] ⛔ Founder selects direction (D1–D3). **Nothing below starts before this.**
- [ ] Re-verify `portfolio.ts` entries and statuses (last verified 2026-11-16) before porting.

## P0 — sales-ready foundation (after approval)

- [ ] Import `styles/tovernet-tokens.css` in `app/globals.css`; build `components/site/` (header with menus + mobile sheet, footer from `SELLER`, container, section, list row, product block, screenshot frame, pricing table, status, FAQ, form). Old components untouched until pages switch.
- [ ] Port from `feat/site-redesign-self-start` (file-by-file, not merge): `lib/tovernet/portfolio.ts` + test, credibility drawer logic, `ProjectPreview` behaviour, `?pakiet=` preselect, Anemalo noindex; StartFlow only after confirming `tovernetStart.request` is deployed.
- [ ] Homepage in approved direction; trim mobile length (target ≤ 8 screens at 390px).
- [ ] `/cennik/` mobile-first comparison (catalogue-driven; instalments, care plans, VAT line).
- [ ] Beauty landing: upgrade `/strony-dla-salonow-kosmetycznych/` with three paths; siblings cross-linked; demo labelled.
- [ ] Services hub + `/strony-dla-firm/` upgrade + `/pl/modernizacja-strony-internetowej/` ([WEBSITE_MODERNIZATION.md](../services/WEBSITE_MODERNIZATION.md)).
- [ ] Contact page + form states; consent banner restyled as compact bottom sheet.
- [ ] Verify end-to-end on test data: industry page → package → NIP lookup → checkout/offer; existing offer links and `/panel` unaffected.
- [ ] PostHog: keep existing events; add `service_page_cta`, `assessment_requested` (no PII).

## P1 — services, products, industries, case studies

- [ ] `/pl/przejecie-obslugi-strony/`, `/pl/oprogramowanie-na-zamowienie/`, `/pl/opieka-nad-strona/`, `/pl/integracje/` (status-labelled).
- [ ] Product hub + KsięgaI/Dalvo overviews (D7); Związki via existing landing; demo-data screenshots of Tovernet Związki (never POK).
- [ ] Realizacje index restyle + case-study template using `ProjectPreview`; POKIU as independent client system.
- [ ] Industries hub; funeral (PR #2 content), associations, breeders, remaining `strony-dla-*` via the new `NichePage` template.
- [ ] About page (company data from `SELLER`, approach, engineering).
- [ ] Route/SEO regression: every existing URL 200 or 301; canonical/hreflang/sitemap/JSON-LD; static export; public-content tests.

## P1 — free assessment (after tax review)

- [ ] Tax + legal review (⛔ above). Final name and terms.
- [ ] Landing `/pl/audyt-strony-internetowej/`, request form (no passwords), lead to KsięgaI CRM with task.
- [ ] TWQS checklist file + evidence template; report PDF generator; 10-assessment pilot.

## P1 — developer hub (parallel to SDK work)

- [ ] `/pl/dla-deweloperow/` indexing only released resources (MCP after D9), roadmap labelled; links to owning repos' docs.
- [ ] Booking integration pages follow SDK pilot ([BOOKING_SDK_SALES_PATH.md](../sales/BOOKING_SDK_SALES_PATH.md)).

## P1 — SEO research

- [ ] S1 GSC + Keyword Planner data for all clusters → `docs/redesign/seo/keywords-2026-12.csv`; confirm slugs ([SEO_KEYWORD_STRATEGY.md](SEO_KEYWORD_STRATEGY.md)).
- [ ] S2 SERP overlap check before splitting any cluster · S3 titles/H1/FAQ per page · S4 8-week post-launch tracking.

## P2 — expansion and polish

- [ ] Client panel and personal offers adopt tokens (after regression tests).
- [ ] NL/EN market pages and checkout after approval; billing-details pages (PR #3).
- [ ] Performance/SEO iteration from measured data.

## Dependencies (owned elsewhere — track there)

| Need | Owner / plan | Blocks |
|---|---|---|
| Catalogue, quotes, orders, agreements, payments | KsięgaI `docs/plans/tovernet/*`, ksef-ai `docs/sales/MOBILE_WEBSITE_SALES_PLAN.md` | pricing parity, in-person close |
| Booking SDK + directory | KsięgaI `docs/plans/service-commerce/18-booking-sdk-directory.md` | `/pl/integracje/` claims, beauty package inclusions |
| CRM lead/task API | KsięgaI | assessment workflow, QR handoff |
| QR resume links | KsięgaI (offer lifecycle) | in-person handoff |
| Self-start backend (`tovernetStart.request`) | KsięgaI 28-self-start-onboarding.md | porting StartFlow |
| MCP/public API docs | KsięgaI `apps/mcp`, gateway | developer hub |
| Tax/legal advice | external professionals | assessment launch, deferred payments, signatures |

## Required gates per PR

- [ ] Check baseline/related PRs; no changes to signed agreements, production data or unrelated releases; no deployment without approval.
- [ ] `npm run build` (static export), lint, `npm run test:public-content`, relevant offer tests; record commands and results.
- [ ] `scripts/visual-qa.mjs` at 320/375/768/1024/1440/1920 (+384) with 0 blocking findings; manual checklist `.claude/skills/tovernet-design/checklists/visual-qa.md`; screenshots in the PR.
- [ ] Implementation review checklist passed; claims traced to sources.
