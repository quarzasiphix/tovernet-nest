# Information architecture and URL plan

Date: 2026-12-23 · Status: proposal. Rule: **no existing indexable URL disappears**. A URL either
stays, or gets a 301 in `public/_redirects` plus sitemap/hreflang updates in the same PR.

## 1. Primary navigation

Desktop (≥ 1024px), one line, six items + two actions:

`Usługi ▾ · Produkty ▾ · Branże ▾ · Realizacje · Dla deweloperów · Cennik` — right: `Panel klienta` · **`Porozmawiajmy`**

| Menu | Groups and links |
|---|---|
| Usługi | **Strony** — Strony internetowe dla firm · Modernizacja strony · Przejęcie obsługi i migracja · Opieka i SEO. **Systemy** — Oprogramowanie na zamówienie · Integracje z istniejącą stroną (rezerwacje, płatności). **Na start** — Bezpłatna analiza strony · Cennik |
| Produkty | KsięgaI · KsięgaI Pay · Dalvo · Tovernet Związki · Wszystkie produkty (each with status label) |
| Branże | Salony beauty i barberzy · Zakłady pogrzebowe · Związki i stowarzyszenia · Hodowcy · Wszystkie branże (35 `strony-dla-*` pages) |

"Baza wiedzy" (`/poradnik`), "O nas" and "Kontakt" live in the footer, in the mobile menu sheet and
as links inside the menus. Adding them to the top bar would push it to 9 items and two-line labels
— the defect found on the current site (decision D6 if the founder wants them top-level).

Compact (< 1024px): brand + menu button (+ `Porozmawiajmy` from 600px). The sheet lists the same
groups as accordions, then Realizacje, Dla deweloperów, Cennik, Baza wiedzy, O nas, Kontakt, Panel
klienta, language switch, phone number.

## 2. Sitemap (PL; EN mirrors where a counterpart exists)

Legend: **keep** = existing URL, restyle only · **upgrade** = existing URL, new content/template · **new** · **301** = redirect.

```
/pl/                                   upgrade  homepage (three pillars)
/pl/uslugi/                            new      services hub
/strony-dla-firm/                      upgrade  websites for companies (service page; strong existing URL)
/pl/modernizacja-strony-internetowej/  new      modernisation = refresh + rebuild + rebrand of site (one intent cluster)
/pl/przejecie-obslugi-strony/          new      takeover of support + hosting/domain migration
/pl/oprogramowanie-na-zamowienie/      new      custom software and automation
/pl/integracje/                        new      booking/payments/KsięgaI on existing sites (status-labelled)
/pl/opieka-nad-strona/                 new      maintenance + SEO plans (from catalogue)
/pl/audyt-strony-internetowej/         new      free website & infrastructure assessment (after tax review)
/cennik/                               keep     catalogue pricing (self-service)
/pl/produkty/                          new      product hub
/pl/produkty/ksiegai/                  new      overview ← 301 from /pl/projekty/ksiegai/ (D7)
/pl/produkty/dalvo/                    new      overview ← 301 from /pl/projekty/dalvo/ (D7)
/pl/zwiazki-kynologiczne/              keep     Tovernet Związki landing (canonical for the product in PL)
/en/association-management-software/   keep     Związki EN landing
/pl/branze/                            new      industries hub
/strony-dla-salonow-kosmetycznych/     upgrade  beauty sales landing (three paths) — keeps its URL and rankings
/strony-dla-fryzjerow/, /strony-dla-gabinetow-masazu-i-spa/  upgrade  beauty siblings, cross-linked
/pl/system-dla-zakladow-pogrzebowych/  keep     funeral (PR #2 content)
/pl/hodowcy/                           keep     breeders
/strony-dla-*/ (other 31)              keep     restyle via NichePage template
/pl/projekty/                          keep     "Realizacje" (label changes, URL stays)
/pl/projekty/{nekrolog-lodz,gryfin-york,kolorowa-pasja,klepsydra,pokiu,servis-kamienica}/  keep  case studies
/pl/projekty/anemalo/                  keep     noindex, unlisted
/pl/dla-deweloperow/                   new      developer hub (released resources only)
/pl/dla-deweloperow/mcp/               new      after public availability confirmed
/pl/poradnik/, /pl/poradnik/[slug]/    keep     "Baza wiedzy"
/pl/odzyskaj-kontrole-cyfrowa/, /pl/odzyskanie-domeny-i-strony/, /pl/wykonawca-nie-chce-wydac-strony/,
/pl/audyt-dostawcy-uslug-cyfrowych/, /pl/agencja-seo-nie-wykonuje-umowy/, /pl/wycena-uslug-seo-it/,
/pl/raport-techniczny-do-sporu/        keep     problem-led guides; link to takeover/assessment pages
/pl/darmowy-generator-faktur/          keep     free tool (KsięgaI acquisition)
/pl/asysta-ksef/                       keep     KSeF assist funnel
/pl/o-nas/                             new      company, legal identifiers, approach
/pl/kontakt/                           new      contact form + phone + company data (homepage #kontakt anchor kept)
/oferta*, /zamowienie/, /platnosc/, /panel/, /dostep/   keep  transactional, noindex as today
/podglad-*                             keep     previews, noindex
/nl/*                                  keep     Dutch pages (separate rollout)
/pl/regulamin/, /pl/polityka-prywatnosci/, /pl/umowa-powierzenia/   keep
```

Notes:
- `modernizacja`, `odświeżenie`, `przebudowa` share one search intent cluster (improve an existing site) → **one page** with sections; separate pages only if keyword data proves distinct demand (SEO doc).
- `przejęcie obsługi` and `migracja hostingu/domeny` share an intent (change provider, regain control) → one page, cross-linked with the recovery guides.
- `rebranding firm` is broader than Tovernet's web scope; covered as a section of modernisation until a brand-design service with real case studies exists.
- Industry hub URLs stay root-level (`/strony-dla-*`) because they rank; do not move them under `/pl/branze/`.

## 3. Relationship to product sites

Tovernet pages give an **overview** (what, for whom, status, screenshots, how it connects to services)
and link out to the product domain for pricing, sign-up and docs. They never copy a product's full
feature pages. Product sites link back with an operator credit ("tworzy i prowadzi Tovernet").

## 4. Cross-linking rules

Every service page links to: its pricing source, 1–2 case studies, 1 related industry page, the
assessment page. Every industry page links to: packages, the relevant product, the closest service
page. Every guide links to the commercial page that solves its problem. Breadcrumbs on all pages
below the homepage.

## 5. Structured data

Organization (layout, from `SELLER`), WebSite, BreadcrumbList (all inner pages), Service (service
pages), SoftwareApplication (product overviews, without ratings), Offer (only catalogue prices),
FAQPage (where FAQs exist), CreativeWork/Article for case studies and guides.
