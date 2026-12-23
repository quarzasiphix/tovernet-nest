# Service: website modernisation, takeover and migration

Date: 2026-12-23 · Status: service definition + page plan; not published. Concept page:
`docs/redesign/concepts/a-usluga-modernizacja.html`. Pages and slugs: `../redesign/INFORMATION_ARCHITECTURE.md`.

## 1. Who it is for

Businesses that already have a website and are unhappy with it: outdated design, poor mobile use,
cannot edit content, unclear ownership of domain/hosting, slow, old technology, no booking or
payments, or a changed brand. **Principle: we never require a customer to replace a working website
to use our products.** Booking/payments can be added to an existing site (when the SDK is ready).

## 2. Service lines (one page for modernisation, one for takeover/migration)

| Line | Scope | Price source |
|---|---|---|
| Odświeżenie (refresh) | New design on the existing platform, responsive layout, brand update, speed/accessibility fixes | Quote after analysis (no catalogue entry yet → decision P2) |
| Przebudowa (rebuild) | New site with migrated content, URL map and 301 redirects, editable panel | Catalogue Firma (2 990 zł) or Pro (5 900 zł) when the scope fits the package; otherwise quote (decision P1) |
| Przejęcie obsługi (takeover) | Access inventory, ownership transfer to the client, backups, updates, hosting/domain migration if needed | Care plans from 49 zł/mo (catalogue) + one-off takeover fee by quote |
| Rebranding strony | Visual identity applied to the web presence (logo adaptation, colours, type, imagery guidance) | Part of refresh/rebuild quote; standalone brand design not offered until we have case studies |
| Integracje | Booking, payments, KsięgaI forms on an existing site | Per `../sales/BOOKING_SDK_SALES_PATH.md`; not sold until available |

## 3. How we protect what already works (delivery checklist)

1. **Inventory**: crawl all URLs (sitemap + crawler), export content and media, list forms, integrations, tracking, DNS records (incl. MX/SPF/DKIM), registrar, hosting, CMS version and plugins.
2. **Ownership first**: domain registered to the client; registrar/hosting/admin access transferred via provider invitations or the client's own account; never passwords by e-mail or form. Recovery from an uncooperative vendor → existing guides and the dispute report service.
3. **URL map**: keep URLs where possible; 1:1 301 redirects for every changed URL (no mass redirect to homepage); keep canonical/hreflang; preserve images' URLs or redirect them if they rank.
4. **Build on a copy** (staging, noindex), content parity check, accessibility/performance baseline against the Website Quality Standard.
5. **Switch**: lower DNS TTL beforehand, switch, verify mail flow, submit sitemap, check redirects (automated), monitor GSC coverage and 404s for 4–8 weeks.
6. **Replace outdated tech** only with a reason (security, editing, performance, cost); document what changed.
7. **Handover**: access list owned by the client, backup location, export path, care plan or exit.

## 4. Page plan

- `/pl/modernizacja-strony-internetowej/` — template: service page (marketing-pages.md). Sections as in the concept: situations → what we preserve (table) → three scopes → process → "no need to replace a good site" (status-labelled) → FAQ → free analysis CTA. Case evidence: Gryfin York (migration from WordPress). Add more migrations to `portfolio.ts` as they are cleared.
- `/pl/przejecie-obslugi-strony/` — takeover + hosting/domain migration; links to recovery guides; checklist download (later).
- EN: `/en/website-modernisation/` only when an English buyer path exists (Dalvo/NL).

## 5. Measurement

PostHog (existing conventions, no PII): page view → analysis request → proposal sent (CRM) → accepted → delivered → care plan attached. Track source: organic, assessment, booking-integration customer, in-person.

## 6. Open decisions

P1 whether a rebuild that fits a package uses package price (concept shows this) · P2 refresh/takeover pricing model (fixed fee vs quote) · P3 do we offer standalone rebranding.
