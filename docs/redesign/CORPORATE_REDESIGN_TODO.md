# Corporate redesign — implementation TODO (central list)

Date: 2026-12-23 | Last updated: 2026-12-23 (design-system + concepts stage) | Branch: `feat/tovernet-corporate-redesign`
Specification: [CORPORATE_REDESIGN.md](CORPORATE_REDESIGN.md). Index of all related docs: [README.md](README.md).
This is the **only** TODO list for the Tovernet website redesign, its services pages and website-side
sales work. Backend work is tracked in the owning repos (links in "Dependencies"); do not duplicate it here.
Tasks are checkable only with evidence. Stop at approval/production boundaries.

## Founder decisions (approved 2026-12-23)

- [x] D1 Direction A "Struktura" as the design system, with direction C's ecosystem map and customer-situation cards where they help (homepage, beauty landing).
- [x] D2 Homepage H1: "Budujemy technologię dla biznesu." Supporting copy names websites, software products, dedicated business systems and integrations.
- [x] D3 Keep the "KsięgaI" spelling for now; no ecosystem-wide rebrand. (Known: Inter renders the capital I like a lowercase l; revisit separately.)
- [x] D4 Flat variant of the existing logo: `public/brand/tovernet-mark-flat.svg` (single indigo, four nodes, one filled). Designer polish optional.
- [x] D5 Inter (already self-hosted).
- [x] D6 Six-item desktop navigation; Baza wiedzy, O nas, Kontakt in the footer, mobile sheet and contextual links.
- [x] D7 `/pl/produkty/` routes approved with permanent redirects from `/pl/projekty/ksiegai|dalvo` (SEO equity kept).
- [x] D8 WZHZ is **not** named publicly. Tovernet Związki is labelled "Pierwsze wdrożenia" (early), not "Dostępny": production has landing, pricing and demo, sales are "Omów wdrożenie", first customer in onboarding (checked 2026-12-23). Relabel only after a customer runs on it.
- [x] D9 MCP and the developer platform are shown with available / preview / planned labels. MCP = "Podgląd": `mcp.ksiegai.pl/mcp` answers 401 and OAuth metadata 200 (2026-12-23); plan limits and public terms not confirmed.
- [x] P1 Website rebuilds use Start/Firma/Pro when the scope fits · P2 refreshes and takeovers are quoted individually · P3 branding/rebranding is an additional service.
- [x] S1 Deferred payment, including 0 zł upfront, is an optional negotiated B2B arrangement only, never the public price.
- [x] S2 QR offer links: expiry and revocation, proposed offer-access period 7 days; authentication tokens keep their own secure lifecycle (separate from offer access).
- [x] S4 Preferred in-person close: personalised offer, agreement review, then signing/payment per the agreed terms. Never simulate unimplemented functionality.
- [ ] ⛔ Free technical assessment stays behind a launch gate until the tax treatment is reviewed (art. 113 ust. 13 VAT) — [FREE_INFRASTRUCTURE_ASSESSMENT.md §8](../services/FREE_INFRASTRUCTURE_ASSESSMENT.md). Public pages say "wycena", never "bezpłatna analiza".
- [ ] S3 Approved demo list for in-person sales — [IN_PERSON_SALES.md §5](../sales/IN_PERSON_SALES.md)

## P0 — audit and direction

- [x] Fetch main and old redesign; diff, route inventory, assets; audit PRs #1–#8, issue #9, plans. Evidence: [AUDIT_2026-12-23.md](AUDIT_2026-12-23.md).
- [x] Research Apple HIG, Material 3/Android window classes, Fluent 2, Carbon, Atlassian, Ant Design; draft original system. Evidence: `.claude/skills/tovernet-design/references/design-principles.md` (sources cited), `styles/tovernet-tokens.css`.
- [x] Reusable agent design skill + checklists; pointers in `AGENTS.md`, `AGENT_GUIDE.md`, creative-director agent.
- [x] Three distinct homepage concepts + service-page concept, rendered 320–1920, QA script 0 blocking findings. Evidence: `docs/redesign/concepts/`, `scripts/visual-qa.mjs`.
- [x] Positioning, IA/route map with preservation rules. Evidence: [POSITIONING.md](POSITIONING.md), [INFORMATION_ARCHITECTURE.md](INFORMATION_ARCHITECTURE.md).
- [x] Identify published catalogue terms and offer/QR workflow gaps. Evidence: AUDIT §4, [IN_PERSON_SALES.md](../sales/IN_PERSON_SALES.md) §1.
- [x] Separate implementation branch from current main; old redesign untouched.
- [x] Founder selected direction A + C elements (2026-12-23).
- [x] Re-verified client credits 2026-12-23: nekrolog-lodz.com/tovernet, hodowlagryfinyork.pl/tovernet, klepsydra.nekrolog-lodz.com/tovernet answer and name Tovernet. **kolorowapasja.pl did not answer** (connection failed) — not featured on new pages; recheck before using. `VERIFIED_ON` in `portfolio.ts` left at 2026-11-16 until the full registry is rechecked.

## P0 — sales-ready foundation (after approval)

- [x] Tokens + `styles/site.css` imported in `app/layout.tsx`; `components/site/` built: Header (dropdowns, Escape/outside-click close, mobile sheet with scroll lock), Footer (full `SELLER_BLOCK`, DSA report link, cookie settings), Shell, ui primitives (Section, SectHead, Shot, Faq, Crumbs, Cta, JsonLd, StatusLabel), Cases, EcosystemMap, PricingTiers, LeadForm, BeautyPaths. Legacy `SiteNav`/`SiteFooter` now render the new header/footer on every older page. Interaction test (Playwright): menus hidden by default, open/close by click, Escape returns focus, outside click closes, sheet locks scroll and closes on Escape.
- [x] Ported `lib/tovernet/portfolio.ts` + test (`npm test`: 14/14 pass); used by homepage cases.
- [ ] Still to port: credibility drawer, `ProjectPreview` behaviour, `?pakiet=` preselect, Anemalo noindex; StartFlow only after confirming `tovernetStart.request` is deployed.
- [x] Homepage (PL + EN) in direction A with C's situation cards and ecosystem map; prices from the catalogue at build time (`lib/site/pricing.ts`, template fallback). Mobile 390px ≈ 10 400px (≈ 12 screens) after trimming (product section folded into the map, compact cards, 2 facts per case). Target ≤ 8 screens not met yet: candidates are hiding the industries list and steps on phones.
- [x] `/cennik/` in the new shell; Shop, niche selector, analytics and InquiryForm unchanged in behaviour (InquiryForm `tone="site"`). `#branze` anchor added for the nav.
- [ ] Shop internals (`shop.module.css`, studio fonts, dark band) still in the old style; restyle with regression tests for checkout.
- [x] NichePage generic view rebuilt in the shell (all 35 `strony-dla-*` pages). Beauty pages (kosmetyka, fryzjerzy, spa) get three paths: new site / modernisation / booking without changing the site (profile booking "dostępny", on-site calendar "w przygotowaniu"). Personal offers (`OfferGate`, preload) untouched. CTA placements keep `landing_header` / `landing_header_prices` names so PostHog funnels stay continuous.
- [x] `/pl/uslugi/` hub and `/pl/modernizacja-strony-internetowej/` (rebuild = package price when it fits; refresh/takeover quoted; branding add-on). `/strony-dla-firm/` uses the new NichePage.
- [x] `/pl/kontakt/` with LeadForm (labelled fields, sending/sent states, mailto fallback, same `tovernetLead.submit` action and `contact_form_submitted` event). Homepage keeps `#contact` (and `#kontakt`, `#solutions`) anchors used across the site. Consent banner restyled (light, 44px buttons), wording unchanged.
- [ ] Verify end-to-end on test data: industry page → package → NIP lookup → checkout/offer; existing offer links and `/panel` unaffected.
- [ ] PostHog: keep existing events; add `service_page_cta`, `assessment_requested` (no PII).

## P1 — services, products, industries, case studies

- [x] `/pl/przejecie-obslugi-strony/`, `/pl/oprogramowanie-na-zamowienie/`, `/pl/integracje/` (status table checked 2026-12-23; lead source `booking_integration`).
- [ ] `/pl/opieka-nad-strona/` (care plans are on `/cennik/` for now).
- [x] `/pl/produkty/`, `/pl/produkty/ksiegai/`, `/pl/produkty/dalvo/`; 301s in `public/_redirects` (incl. `index.md`/`index.json` companions); old PL routes no longer exported, EN `/en/projekty/ksiegai|dalvo` kept with hreflang to the new PL URLs; internal links resolved through `lib/site/paths.ts`.
- [ ] Demo-data screenshots of Tovernet Związki (never POK) for the product hub.
- [x] Realizacje index `/pl/projekty/` + `/en/projekty/` in the new shell (2026-12-23): client websites, client systems (POKIU as an independent client system), products with status labels; content only from `portfolio.ts` + the already-published Servis Kamienica; Kolorowa Pasja hidden until its site answers again (case study still reachable); ItemList JSON-LD; visual QA 12/12 OK.
- [ ] Case-study pages (`/pl/projekty/<slug>/`) restyle using `ProjectPreview`.
- [ ] Industries hub; funeral (PR #2 content), associations, breeders, remaining `strony-dla-*` via the new `NichePage` template.
- [x] `/pl/o-nas/` (company data from `SELLER`, working rules; no invented team or figures).
- [ ] Route/SEO regression: every existing URL 200 or 301; canonical/hreflang/sitemap/JSON-LD; static export; public-content tests.

## P1 — free assessment (after tax review)

- [ ] Tax + legal review (⛔ above). Final name and terms.
- [ ] Landing `/pl/audyt-strony-internetowej/`, request form (no passwords), lead to KsięgaI CRM with task.
- [ ] TWQS checklist file + evidence template; report PDF generator; 10-assessment pilot.

## P1 — developer hub (parallel to SDK work)

- [x] `/pl/dla-deweloperow/`: MCP (Podgląd, config snippet), KSeF in KsięgaI (Dostępny), booking embed (W przygotowaniu), public API/SDK (W planach). No docs links until the owning repo publishes them.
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
| Catalogue, quotes, orders, agreements, payments | KsięgaI `docs/plans/tovernet/*` (quarzasiphix/ksiegai). The mobile sales plan lived in the retired ksef-ai repo; its canonical home in ksiegai is still to be confirmed by the owner | pricing parity, in-person close |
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

## AI search / agent readability (2026-12-23)

- [x] `public/llms.txt` rewritten for the new IA: services, industries, products with dated status labels, developer page, pricing and limitation rules; every linked `index.md` verified to exist after `npm run build`.
- [x] Companion converter keeps a word boundary between adjacent inline elements (card links no longer merge words); test added (`npm run test:public-content`: 5/5).
- [x] Fictional sample sites on industry pages marked `data-agent-exclude` (not in `index.md`/`index.json`).
- [x] Situation cards (homepage, beauty) are lists, so each path is one Markdown item.
- [x] Dev server: PL-only pages no longer export `dynamicParams = false` (Next 14.2 dev throws "missing generateStaticParams" with `output: export`); static export still emits only `pl` (verified: no `out/en/uslugi`, no `out/pl/projekty/ksiegai`).
- [ ] `/cennik/` returns 404 under `next dev` (middleware rewrite, pre-existing; works in the static export).

## Industry hub (2026-12-23)

- [x] `/strony-dla/` hub: all 35 industry templates in 8 groups, thumbnails captured from each page's fictional sample (`public/templates/`, regenerate with `scripts/capture-templates.mjs`), ItemList JSON-LD, in sitemap and `llms.txt`; nav and homepage "Wszystkie branże" point here (was `/cennik/#branze`). Visual QA 6/6 OK.
- [x] `/strony-dla-firm-specjalistycznych/` for the construction `specialist` variant (PKD 43.x not covered by other trades).
- [x] Construction sample hero no longer overflows at 320px (also fixed on `/strony-dla-firm-drogowych/`).
- [ ] KsięgaI dependency: `tovernet.offer_path()` still maps `specialist` to `/strony-dla-firm-budowlanych/`; change it in a KsięgaI migration so new specialist offers open the new page (offers render correctly on either page meanwhile).
- [ ] Dev only: `/cennik/` 404s under `next dev` unless `NEXT_PUBLIC_TOVERNET_SELF_SERVICE=1` is set in `.env.local`.

## Remaining after the first implementation PR (2026-12-23)

- [ ] EN versions of the new PL-only pages (`lib/sitemap-entries.ts` `PL_ONLY_ROUTES`; header EN nav points to existing EN pages meanwhile).
- [ ] Legacy dark pages (hodowcy, projekty index, case studies, poradnik, audit guides, funeral, kennel clubs) restyled to tokens; they already use the new header/footer. QA shows pre-existing issues there (small targets, decorative blur past the edge on /pl/hodowcy at 320–375).
- [ ] Beauty sample site (ConceptSite) gallery: elements past the edge inside its clipped frame at 320–768 — same on production; page does not scroll sideways.
- [ ] `components/SiteMenu.tsx` is unused since the header switch; remove in a cleanup PR.
- [ ] Homepage ≤ 8 screens on phones.
- [ ] Coordinate booking copy with the KsięgaI SDK/directory workstream (`docs/plans/service-commerce/18-booking-sdk-directory.md` on its PR branch): change "w przygotowaniu" only after a working pilot.
