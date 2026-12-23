# Tovernet positioning and ecosystem

Date: 2026-12-23 · Status: proposal for founder approval (extends CORPORATE_REDESIGN.md §1).

## 1. One sentence

**Tovernet builds, runs and connects the technology small and mid-sized businesses work on: websites, software products and the integrations between them.**

Polish site line (candidate, unchanged from PR #8): *Technologia, na której rozwija się Twój biznes.*
Alternatives tested in concepts: *Budujemy i utrzymujemy technologię, na której pracują firmy* (B), *Strona, oprogramowanie i integracje od jednego partnera* (C).

What makes it credible: Tovernet operates its own regulated-domain software (KsięgaI: invoices and KSeF), runs client systems in production (POKIU), and maintains client websites with public credits. The company sells what it builds and keeps running.

## 2. Three pillars, one ecosystem

| Pillar | What is sold | Buyer | Entry price / model |
|---|---|---|---|
| Digital services | New websites (Start/Firma/Pro), modernisation, migration and takeover of existing sites, rebranding of the web presence, custom software, automation and integrations, maintenance and SEO, digital infrastructure assessment | Owners of small and mid-sized firms; organisations commissioning systems | Catalogue 1 490 / 2 990 / 5 900 zł; care plans from 49 zł/mo; custom by quote |
| Software products | KsięgaI, KsięgaI Pay (capability), Dalvo, Tovernet Związki; industry solutions built on them (beauty, funeral, associations) | Firms and organisations using SaaS | Product's own pricing on its site |
| Developer platform | MCP server, public APIs, KSeF integration, booking SDK (planned), webhooks, docs | Developers, agencies, integrators, technical buyers | Free/paid per product; developer adoption measured separately |

How they connect (the story every page tells):
1. A business **starts where it is**: no website → new site; outdated site → modernisation; good site → add booking/payments to it; complex process → custom system.
2. Every Tovernet site can connect to the business's **KsięgaI/Dalvo** workspace (invoices, payments, bookings, CRM) — but the products work without a Tovernet site, and a Tovernet site works without the products.
3. The **developer platform** is the same infrastructure, opened to others: proof of engineering depth and a distribution channel.
4. **Industry solutions** are packaged combinations of 1–3, not separate backends.

## 3. Product maturity (verify again before publishing each page)

| Product / capability | Status to display | Evidence | Notes |
|---|---|---|---|
| KsięgaI | Dostępny | ksiegai.pl live; operator credit "Księgai tworzy i prowadzi Tovernet sp. z o.o." | Spelling decision D3 |
| KsięgaI Pay | Dostępny w produktach Tovernet | Live 2026-11-20 for Związki payments (KsięgaI Pay plan) | Never describe as a bank or licensed payment institution; Stripe is the processor |
| Dalvo | Wczesny dostęp | dalvo.work, operator credit | Country capabilities differ; disclose |
| Tovernet Związki | **Pierwsze wdrożenia** (founder decision 2026-12-23) | Landing, pricing and demo live; sales-led ("Omów wdrożenie"); first customer in onboarding | Customer is not named publicly; relabel "Dostępny" once a customer runs on it; demo-data screenshots still needed |
| Tovernet Beauty (working name) | Koncepcja / w przygotowaniu | PR #7 plans | Name not final; no public product page until booking SDK pilot works |
| Public booking on KsięgaI profiles | Dostępne (na profilu KsięgaI) | Deployed 2026-12-09 (ksiegai-public-booking) | Embed on external sites = not yet |
| Booking SDK / widget for external sites | W przygotowaniu | KsięgaI 18-booking-sdk-directory.md (draft) | Package names are proposals |
| Business directory (KsięgaI/Dalvo) | Dostępny jako katalog; bez obietnic ruchu | KsięgaI community directory routes | Never imply marketplace-level demand |
| MCP server | **Podgląd** (2026-12-23) | `mcp.ksiegai.pl/mcp` → 401 without token, OAuth metadata 200 | Listed on `/pl/dla-deweloperow/` as preview; confirm plan limits/public terms before "Dostępny" |
| Public API | Częściowo (agents OpenAPI) | gateway `agentsOpenapi.ts` | List only documented endpoints |
| KSeF SDK | Nie opublikowany | none found | Roadmap only |
| POKIU | Client system (not a product) | case study, demo-data screenshots | Independent from Związki |
| Anemalo, GlobalPet, transport | Not shown | unlisted | — |

## 4. Audiences and what each needs to see first

| Audience | First proof | Primary path |
|---|---|---|
| Sole trader without a site (beauty, trades) | Price from 1 490 zł, real local client sites, phone CTA | Industry page → package → self-service checkout or personal offer |
| Firm with an outdated site | "We keep your content, URLs and domain", migration case (Gryfin from WordPress) | Modernisation page → free analysis → proposal |
| Firm with a good site | "No need to replace it" + booking/payments add-on (when available) | Booking integration page → pilot list |
| Organisation / association | Tovernet Związki, POKIU case | Product page → demo → offer template |
| Technical buyer / developer | Real endpoints, docs, status labels | Developer hub |

## 5. Commercial ladder for existing-website businesses (booking path)

1. Integrate KsięgaI/Dalvo booking into the existing site (when the SDK pilot works).
2. Activate their public business profile/directory listing (opt-in, free where eligible).
3. Ongoing relationship: care plan, support, booking usage.
4. Identify modernisation needs from evidence (assessment).
5. Offer a full Tovernet website package when justified.
6. Cross-sell KsięgaI invoicing, Pay, automation.
Details: `../sales/BOOKING_SDK_SALES_PATH.md`.
