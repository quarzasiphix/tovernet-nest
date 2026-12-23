# Tovernet ecosystem: white-label platform, animal network and growth analytics
Date: 2026-12-10 | v1.0 | Status: founder-endorsed vision; technical design and rollout proposed, not implemented.

Canonical coordination: [KsięgaI ecosystem plan](https://github.com/quarzasiphix/ksiegai/blob/main/docs/plans/tovernet-ecosystem/README.md). Local copies include repository-specific responsibilities. This is not authorization to migrate databases, deploy, share client data or amend contracts.

## 1. Product vision
Build one reusable business infrastructure, multiple independently branded industry products. Reuse capabilities via APIs, SDKs and embeddable widgets, not cross-database writes.
- **KsięgaI / Dalvo:** business operating system (Poland / international), generic CMS, public business directory, services, CRM, scheduling, documents, financial records, payments, SEO and analytics.
- **Anemalo:** independent animal-only ecosystem: breeders, kennels, animals, litters, listings, community, adoption, animal reservations, ownership and transport. Keep its separate database and domain model initially.
- **Tover Breeders:** custom/white-label breeder websites and branded management UI, backed by KsięgaI CMS and Anemalo. Gryfin is the pilot; preserve its current design, URLs, SEO, data and lifetime-free panel agreement.
- **Tover Beauty** (working name): white-label booking calendars, reservations, custom websites and customer management for barbers, salons and other appointment-led businesses. Bartek is a proposed pilot, not a confirmed commercial agreement.
- **Tovernet Związki:** multi-tenant association SaaS. **POK is an independent customer deployment**, with its own database, authority, approval and release schedule. Shared code is not shared customer data.
- **Tovernet Nest:** company website, service catalogue, sales and lead funnel. Future verticals (funeral/Nekrolog, transport, professional services) reuse the same platform when justified.

## 2. Data ownership and identity
| Data/capability | Authoritative owner |
|---|---|
| Business/workspace identity, directory and legal verification | KsięgaI/Dalvo |
| Generic pages, blocks, drafts, publishing, domains, branding, SEO settings | KsięgaI presence/CMS |
| Customer contacts, enquiries, services, appointment/resource schedules | KsięgaI CRM/service/schedule |
| Payment status, refunds, settlement and accounting | KsięgaI Pay / KsięgaI |
| Animal identity, breeder-specific content, litter, availability, animal reservations | Anemalo |
| Official membership, registry, pedigree, titles and transfers | Issuing association (POK or tenant in Związki) |
| SEO/growth reporting | Proposed shared site analytics layer; audit existing CRM implementation first |

Stable ecosystem subject, organisation, animal and membership mappings preserve local primary keys. Do not equate kennel identity with registered business identity; hobby breeders may have no NIP or company. Allow multiple memberships, kennels and roles. Start with explicit account linking via verified sessions or signed, expiring, one-use invitation/claim. Never silently link by name/email alone. Audit existing auth; later consider issuer/audience-scoped identity federation with short-lived tokens, consent, revocation and server-side tenant checks. Never share cookies across unrelated domains, expose service keys or grant financial access based on association membership.

## 3. White-label CMS and delivery
Extend KsięgaI's existing public-presence, industry-platform and service-commerce plans, not a competing CMS. Support: (a) hosted template site; (b) customer-owned domain with configurable branding/layout; (c) bespoke frontend on the same headless APIs. Existing sites can use standalone embeds or SDKs without migrating hosting. Branded admin UI may use the same APIs via a scoped sign-in flow. Separate site identity from organisation and market/jurisdiction; one organisation can operate multiple sites.

Use versioned, validated blocks, draft/preview/published revisions, media management, image optimization, SEO metadata, locale-aware routes, redirects, canonical URLs, sitemaps and JSON-LD. Public APIs expose published projections only. Domain ownership verification, TLS, tenant routing, host-based cache separation, purges and rollback are required. Evaluate Cloudflare Workers, SaaS custom hostnames and R2; verify actual plan limits and existing deployments first. Keep custom frontends code-managed; no arbitrary tenant HTML/JS execution. Export content/media, preserve customer domain ownership and support offboarding.

Proposed SDK/widget surfaces: booking, availability, service list, enquiry, checkout, gallery, reviews, animals/litters, pedigree verification, obituaries. Prefer accessible React/Web Components or iframe fallback, scoped public APIs, origin validation, rate limits and abuse protection. No secret keys in embeds.

## 4. SEO and growth analytics — shared platform capability
Founder addition: SEO analytics is a first-class part of the white-label offer. Existing separate CRM SEO work is a reuse candidate; inventory repositories and integrations before writing new code (crm-tover is a candidate, actual SEO implementation location not yet confirmed). Do not build a parallel CRM or analytics stack. Design a reusable site/property ID, provider connection and permission layer. Track per site, page, locale, market and channel; retain separate analytics for a directory profile, branded website and Anemalo listing.
- Search Console (authorized property): impressions, clicks, CTR, average position, query/page/country/device breakdown and indexing coverage where supported. Optional GA4 and existing PostHog integration for traffic and conversion; no fabricated metrics or claims about search rankings.
- Technical SEO: sitemap status, robots/canonical/noindex checks, redirects/broken links, metadata/structured data, mobile performance and Core Web Vitals where available, content gaps and crawl health. Respect rate limits, robots and quotas.
- Funnel: organic landing -> enquiry/booking or animal interest -> reservation -> payment/qualified lead; attribute source via privacy-safe events, site IDs and campaign params; no private registry records or payment PII in telemetry. Distinguish impressions, sessions and unique users; mark attribution unknown where necessary.
- Branded owner dashboard: trend vs prior period, top pages/queries, leads and bookings, conversion rate, revenue where authorized, clear recommendations with evidence. Internal agency dashboard: all authorized client sites, prioritized issues, SEO work log, before/after reporting and optional monthly reports.
- Permissions: explicit authorization for each Search Console/analytics property, least-privilege tokens server-side, opt-in and consent as applicable; client can revoke access/export. No cross-tenant analytics leaks; aggregate benchmarks only with appropriate permission and anonymity. Show data freshness, missing connections and measurement limits.
- Start with a read-only dashboard for Gryfin and Bartek using existing analytics/reporting capabilities, then shared ingestion/cache, audits and action suggestions. Do not auto-publish SEO edits without approval; no guaranteed ranking promises.
Commercially: include basic site stats in hosted packages, advanced SEO audit/reporting or managed SEO as optional subscription/service. Pricing is a hypothesis, not a public offer.

## 5. Associations and breeder onboarding
Association member sees their own registry data without a paid gate. Association opts in to integrations and commercial offers; breeder separately opts in to linking/publishing specific records. POK and each Związki tenant remain authoritative and isolated. Existing association data must not be used for Tovernet marketing or exported automatically. Confirm contracts, controller/processor roles and legal basis before integration. Share minimum approved fields, scoped per item, with consent/authorization log, provenance, source version, timestamp and revocation. No direct access to private association databases from Anemalo or KsięgaI.

Journey: member registers litter -> association approves -> member explicitly links account and selects records to publish -> Anemalo maps animal IDs and shows issuing-source verification -> breeder adds public photos, description and availability -> publishes to chosen channels (Anemalo, custom website, eligible KsięgaI/Dalvo directory). Membership, pedigree, identity and health verification are different claims. Revocation/expiry/correction changes the projection, not the source registry. Transfer requests go back to issuing association; never silently update official records. Allow unconnected breeders and other associations with clearly labeled self-reported information.

## 6. Reservations and payments
One authoritative engine for each kind: KsięgaI schedule for timed service appointments (haircut, kennel visit, consultation); Anemalo for reservations of specific animals and availability. Both use common payment contracts where merchant/product/provider eligibility is verified. Request -> hold -> approved/pending payment -> verified payment webhook -> confirmed -> completion/cancellation/refund; idempotency, expiry, concurrency and audit. Duplicate/out-of-order webhooks and late payments require deterministic reconciliation, no client-side confirmation. One animal cannot be reserved twice across channels; use server-owned atomic holds. No duplicate ledgers or automatic invoices without correct document/tax rules.

Paid animal reservations require jurisdiction-specific animal-sale, consumer, merchant and provider-policy review before activation; no assumption that online payment or Stripe eligibility is permitted. Preserve existing Anemalo fundraising restrictions. Association fee payments remain separate from breeder payments with correct merchant and settlement ownership.

## 7. Rollout
0. Read-only audit: repos, API/auth contracts, source-of-truth data, presence/CMS, scheduling, payments, analytics/CRM, existing websites and POK/Związki releases. Identify reusable code and gaps; no migrations or deployments.
1. Adopt the shared capability contracts, identity mapping and permission model; define site IDs and tenant-safe published APIs.
2. Extend presence/CMS and embed interfaces; first connect Gryfin without breaking URLs/panel and Bartek with service calendar. Use both pilots to avoid breeder-specific general infrastructure.
3. Ship approved scheduling/booking slice and CRM handoff; add read-only SEO/analytics pilot using existing work. No fabricated data or placeholder production features.
4. Anemalo animal publishing integration and opt-in links; public listing sync and availability tests.
5. Eligible payment/deposit workflows, verified merchant onboarding and reconciliation; test refunds/late/duplicate events.
6. Związki tenant integration pilot and separate POK adapter with explicit client approval, release gates, golden regression tests and revocation. Prioritize existing WZHZ commitments; do not make integration a prerequisite for registry go-live.
7. Automated domain provisioning, templates, subscriptions, analytics reports and SDK documentation; expand verticals only with demand.

Acceptance gates: two branded sites backed by the same CMS, same barber availability across directory and website, no double bookings; same approved animal availability across channels, no private records leaked; one linked breeder with multiple associations; client-owned domain/export and safe rollback; provenance/consent/revocation; tenant isolation tests, idempotency tests, no regressions in POK official records; SEO dashboard showing real source-tagged metrics and freshness. Track activation, booked/qualified leads, conversion, retention, support time, cost per site and revenue; pricing and upsell assumptions tested with pilots.

## 8. Commercial principles
Free eligible public profiles and association member registry access. Paid white-label templates, custom design/setup, maintenance, advanced modules and SEO/reporting; optional deposits/payment fees subject to approvals. Customer retains domain and data portability. Never force marketplace participation or cross-sell through private client data. Tovernet sells outcomes, not duplicate software stacks.

## Local responsibilities — Tovernet Nest
Keep this repo the marketing/sales surface, not another application backend. Plan separate Tover Breeders and Tover Beauty landing pages, demo sites, lead forms, pricing experiments and SEO content in appropriate locales. Position white-label sites/booking widgets, CMS, optional SEO analytics and managed SEO as shared offerings. Link to KsięgaI/Dalvo, Anemalo and Związki where appropriate; no claims of live functionality or customer endorsements without verification. Preserve existing brand/i18n and offer commitments. Start with Gryfin and proposed Bartek pilots; technical capability lives in the owning apps.


## Tover Beauty booking SDK rollout (2026-12-23)

See the [website booking and directory delivery checklist](sales/TOVER_BEAUTY_BOOKING_INTEGRATION.md). Integrate the shared KsięgaI/Dalvo booking SDK into client websites and offer an opt-in free public business profile; measure directory discovery separately from direct bookings. Keep marketing claims and customer package benefits aligned with verified functionality.
