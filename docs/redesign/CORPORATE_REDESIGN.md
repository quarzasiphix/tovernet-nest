# Tovernet corporate website redesign — product-led technology company

Date: 2026-12-23 | Status: founder-requested direction; design and implementation proposal, not shipped.
Companion: [implementation backlog](CORPORATE_REDESIGN_TODO.md). Document index: [README.md](README.md).

> Update 2026-12-23 (design-system stage): the proposed tokens in §3 are now defined and justified in the design skill [`.claude/skills/tovernet-design/`](../../.claude/skills/tovernet-design/SKILL.md) with values in `styles/tovernet-tokens.css` (the skill wins where they differ). Audit: [AUDIT_2026-12-23.md](AUDIT_2026-12-23.md); positioning: [POSITIONING.md](POSITIONING.md); IA: [INFORMATION_ARCHITECTURE.md](INFORMATION_ARCHITECTURE.md); concepts awaiting approval: [VISUAL_DIRECTIONS.md](VISUAL_DIRECTIONS.md).
Related: [ecosystem vision](../white-label-ecosystem-vision.md), [website sales/checkout](../sales/WEBSITE_CHECKOUT_INTEGRATION.md), [offer lifecycle](../offers/README.md), PR #7 (booking SDK/directory marketing), PR #2 (funeral), PR #1 (Związki), PR #3 (billing details). Check current branch/PR status before implementing; do not assume any open branch is deployed.

## 1. Positioning and decisions

Tovernet is a product-led B2B technology company with a professional digital-services business, not simply a creative web studio, a collection of unrelated ventures or an animal-transport company. Its commercial advantage is that it builds software and reusable infrastructure, operates products, and implements them for real clients. Make the company credible to both a sole trader buying a website and an organisation commissioning a complex system.

Three pillars:
- **Digital services:** websites, e-commerce where appropriate, migrations, integrations, custom systems, maintenance and managed SEO.
- **Software products:** KsięgaI (Poland), Dalvo (international brand/shared engine; disclose country capability availability), Tovernet Związki (association SaaS). KsięgaI Pay is an integrated capability/product as verified, not a separate licensed bank or unsupported payment-service claim.
- **Developer platform:** public APIs, KSeF SDK, booking SDK, MCP, webhooks, integration guides; use actual owning repos/docs and publish only verified surfaces. Roadmap content clearly marked, not sold as live.

Industry solutions (Tover Beauty working name, funeral homes, associations, breeders, professional services) are combinations of services and shared infrastructure, not independent backends. POK/POKIU is an independent client deployment with its own database, authority, release and contract, not an old/legacy or migrated Związki tenant. Anemalo/animal-network and any other unreleased or branding-sensitive ventures should remain unlisted or clearly staged until specifically cleared; no licensed transport claims, outdated GlobalPet brand or claims of licensed financial activity. Check actual availability and rights before publication.

Polish headline candidate: **Technologia, na której rozwija się Twój biznes.**
Support: Projektujemy strony internetowe, tworzymy oprogramowanie i wdrażamy systemy, które usprawniają codzienne funkcjonowanie firm.
Primary CTA: Porozmawiajmy o projekcie. Secondary CTA: Poznaj nasze produkty. First-screen copy is concise, with actual product and project evidence. English adaptation should read naturally, not literally translated. Dutch market content/price rollout is separate and must use approved local terms.

## 2. Why reset the current design

Read-only review of `main` and `feat/site-redesign-self-start`: main uses dark purple gradients, magical glows, heavily coloured vertical cards, broad industry/transport positioning; the redesign branch has a paper/ink editorial studio system, very large display titles (up to 148px), italic serif highlights, section numbering, animated hero project plate/ticker and long project verification/pricing sequences. Founder dislikes its direction. Neither aesthetic should be imposed on the future company site. The latter has useful workflows and evidence models: reuse selectively, not a wholesale revert or blind merge. This is a source review, not a rendered visual QA.

## 3. Design system direction

Business-first, modern enterprise software; calm, precise and trustworthy. Linear/Stripe/Vercel can inform restraint, product storytelling and engineering credibility, not copied layouts or proprietary assets. Research official HIG, Material 3 layout, Fluent 2 and Carbon spacing guidance for general principles; document Tovernet-specific decisions rather than combining incompatible frameworks or copying one company's interface. Produce 2–3 genuinely distinct original homepage concepts and request founder approval of desktop/mobile direction before porting the full site.

Proposed tokens (verify actual logo/brand assets, contrast and readability before finalization):
- midnight #101828 (primary ink / selected dark sections), white #FFFFFF, canvas #F5F7FA, slate #344054, accent #4355D9.
- Neutral sans-serif (Inter or brand-compatible equivalent, Polish diacritics). Desktop hero ~48–60px, mobile ~32–40px, H2 ~32–40px, body 16–18px; actual line length and responsive wrapping determine final values. No decorative serif emphasis, monospace marketing headlines or all-caps labels as filler.
- Use a coherent four-pixel spacing scale (4,8,12,16,24,32,40,48,64,80,96). Max content ~1200–1320px, responsive gutters, 12-column desktop / simpler tablet/mobile layout; avoid both cramped and empty screens. Align equal elements, paragraph widths, actual longest PL/EN text. Modest 8–12px radii, thin neutral borders, few subtle shadows and stable buttons. Use contrast, focus and explicit semantic states; do not encode status with colour alone.
- Real, permission-cleared screenshots of actual product/customer work with authentic labels and private data removed. Hero may depict one company website and relevant management software, without implying an unbuilt integration; use static or deliberate user-controlled visuals. No autoplay ticker/carousel, excessive scroll reveals, floating blobs, generic stock office images, meaningless gradients/numbered sections, decorative badges or sprawling filler copy. Reduced-motion mode, keyboard navigation, consistent icons and readable mobile touch targets.
- Components: header/dropdowns/menu, CTA buttons, content container, service row/card, product feature, case study teaser/detail, pricing comparison, developer-resource list, enquiry/empty/error/loading states, accessible footer. Tokens shared across public marketing pages, opt-in offer/portal styling migration only after regression tests. Do not rewrite signed documents or historical published offers.

## 4. Information architecture

Header: Rozwiązania | Branże | Produkty | Dla deweloperów | Realizacje | Cennik | O firmie; right: Panel klienta and contact CTA; compact mobile menu. Use grouped menus to keep header readable. Route proposal below; inventory current URLs/anchors and i18n before choosing paths.
- Solutions: websites (Start/Firma/Pro/custom), existing website upgrade, booking integration (WordPress or other compatible sites, no forced migration), online stores, custom software/portals, automation & integrations, hosting/maintenance/SEO.
- Industries: beauty (salons/barbers), funeral (website + KsięgaI funeral module as verified), kennel clubs/associations, breeders, and other sectors only with meaningful original content and capability. Keep pages with valuable SEO.
- Products: dedicated product landing/detail pages and outbound links; distinct product identities with company shell consistency. No mislabeling commissioned projects as Tovernet's SaaS.
- Developers: one index for available public docs/packages/repos and planned work. Separate API resources from customer feature explanations; canonical documentation belongs to product repos. Public SDK package names and release details must follow actual owning repos; not invented.
- Realizacje: filter client websites, custom systems and owned products; individual evidence/case studies. Keep existing deep URLs and evidence.
- Cennik: transparent versioned terms, no fake discounts or unapproved 0 zł financing. About: company, legal details, contact, approach, engineering and verified capabilities. Include real company identifiers from seller source, not hand-entered guesses.
- Keep legal, account, checkout, personal offer, localized SEO/guides, niche pages and acquisition pages accessible (including historic public anchors). Preserve static-export deployment and canonical/hreflang/schema semantics.

## 5. Homepage narrative

1. Compact header; straightforward value proposition; two CTAs; one deliberate actual-product/client visual. No huge decorative words or introductory badge.
2. Services: simple customer outcomes and direct entry points; link to full pricing and service detail. Offer a site from confirmed catalogue, existing-site integration, dedicated software.
3. Product portfolio: visually distinguish KsięgaI, Dalvo, Związki; show what is currently available and link to product.
4. Evidence: show two or three distinct verified case studies (POKIU independent client system, Nekrolog Łódź, Gryfin York or other cleared examples) with scope and real screenshot. Link for more; no fake reviews, counts, unsupported results or generic verification wall.
5. Industry solutions: beauty, funeral, kennel clubs and breeders first with direct landing pages and clear offer. Add meaningful rather than boilerplate verticals.
6. Technology/integrations: KSeF, payments, QR, API/SDK, booking and audit trails only as verified, with links to developer resources and case studies. No generic technology logo wall.
7. Partnership: scope/quote, design approval, delivery and maintenance; concrete ownership and support claims only as terms permit.
8. Compact contact CTA/footer with company data, service/product links, language, legal links and customer portal. Move exhaustive comparisons, deep engineering, docs and full project verification into their own pages. Not a one-page site.

Case studies: problem -> scope delivered -> real implementation evidence -> link to live public site or sanitized demo -> customer-relevant CTA. Separate verified features from development roadmap and no invented commercial impact, dates, testimonials or client identities. Reuse portfolio clearance, evidence and status fields; private project data never exposed.

## 6. Sales and checkout

Homepage establishes credibility; industry/offer pages close deals. In-person sales on S23 Ultra and online self-service must use a shared published catalogue/quote/contract engine and customer status in KsięgaI/Dalvo, not a parallel Tovernet backend.
- Three beauty entry points: no website -> website and configurable booking; healthy existing site -> paid integration into current WordPress/custom compatible site; outdated site -> redesign with integrated platform. A free eligible/opt-in directory profile adds discovery, not guaranteed leads or guaranteed parity with Booksy. Respect existing booking calendars and verified availability.
- Show a mobile-friendly industry demo, comparison of Start/Firma/Pro, real project evidence, contact/quote CTA. Candidate reference prices from previous branch (PLN) Start 1,490 / Firma 2,990 / Pro 5,900; maintenance from 49 PLN/month. These are not new terms. Verify authoritative catalogue and approved maintenance options, package inclusions, revision limits, local currency/tax, one-time vs recurring costs before display.
- Assist seller with NIP/KRS lookup (KVK if approved market), package selection, personalized offer, scoped QR/resume link with expiry/revocation, review and acceptance; signature on mobile and Tap to Pay or checkout only once actual capability and terms verified. Offer installment/0 upfront only under approved transparent payment arrangement and authorization; no public 0 zł teaser or hidden charges. No PII or secrets in QR or telemetry.
- On accepted agreement and authorized payment/deferred-payment milestone, use existing backend lifecycle for CRM client, brand assets, tasks/project, onboarding, site status, invoicing, payments and support. Defer native CRM/signature/booking implementations to their owning app plan; link and show status only as verified. Preserve established offers/templates and price snapshots.
- Measure qualified leads, package -> quote, offer/QR -> review -> acceptance -> verified payment, activation, maintenance attach, booking activation and directory-origin conversion; distinguish direct and discovered leads. Preserve approved PostHog event contracts; privacy-safe attribution and consent. Track no contact data, raw URLs containing tokens or signature/payment/billing details.

## 7. Engineering and release constraints

Use current Next.js static export/next-intl and exact repository conventions unless justified and approved. Read actual AGENTS/CLAUDE instructions if present. Inventory all routes, APIs, assets, components and docs, including current main and `feat/site-redesign-self-start`; use git diff and inspect related branches/PRs. The old branch is a functional reference, not the new design. Keep main, prior redesign and unrelated working trees intact. New implementation branch `feat/tovernet-corporate-redesign` starts from freshest integrated baseline (or explicit approved base); cherry-pick only reviewed relevant work. Avoid blind merges of pending branches, destructive history or broad unrelated refactors.

Reuse/audit candidate files from the redesign reference: components/site/SitePage.tsx, SiteHeader.tsx, Home.tsx, preview/ProjectPreview, start/StartFlow, lib/site/copy.ts, lib/tovernet/portfolio.ts, existing offer and account components, ContactForm, localized metadata, PostHog. Confirm these exist on selected base; preserve lifecycle and test them. Keep one canonical pricing/catalog source, no static/backend divergence. Keep API failures graceful and server ownership of auth/tenant isolation/payment status. No secrets, database migration, payment activation, deployment or commercial commitment in a marketing redesign.

Build/export, typecheck/lint as supported, existing public-content tests, offer tests, route/canonical/hreflang/sitemap/structured data regressions, contact and existing opt-in flow. Test 360, 390, 768, 1024, 1440 widths; PL/EN, long copy, keyboard/RTL if applicable, reduced motion, accessibility/contrast, no layout overflow, real links and performance. Compare rendered screens against approved concept; include mobile and desktop screenshots in PR. Verify current claims publicly or from authorized evidence before release. Validate package and checkout parity end-to-end using test data and authorized environments only. No production deploy without explicit approval.

## 8. Priorities

Commercially useful design and sales flows share high priority with public SDK/directory work; do not make corporate redesign a prerequisite for implementing SDKs, nor block immediate in-person sales/QR tasks on changing every marketing page. Phase 0 design/audit; phase 1 company shell, homepage, pricing and high-intent beauty landing, working lead/offer path; phase 2 case studies/products/industry pages; phase 3 developer hub linked to released SDKs and meaningful SEO; phase 4 optional polish and analytics iteration. Ship independently reviewable PRs. Product availability and existing commitments (including WZHZ) govern dependent pages, not redesign deadlines.
