# SEO and keyword strategy — services, modernisation, assessment

Date: 2026-12-23 · Status: method + hypotheses. **No search-volume numbers are claimed here**: none
were available in this session (no Keyword Planner/GSC/Ahrefs access). Collect them before final
slugs (TODO S1).

## 1. What we checked

- Existing tovernet.online URLs that already target nearby intents (IA doc §2): recovery guides (`odzyskaj-kontrole-cyfrowa`, `odzyskanie-domeny-i-strony`, `wykonawca-nie-chce-wydac-strony`), vendor audit (`audyt-dostawcy-uslug-cyfrowych`), SEO pricing (`wycena-uslug-seo-it`), 35 `strony-dla-*` industry pages.
- SERP spot checks (2026-12-23, web search, not position tracking):
  - "modernizacja strony internetowej firmy cena": dominated by price guides (kb.pl, cenauslug.pl, oferteo city listings), freelance job boards (useme) and redesign-cost articles → commercial-investigational intent; a page with transparent scope/price logic can compete; city directories dominate local variants.
  - "przejęcie obsługi strony internetowej WordPress": mostly WordPress how-to content (wpbeginner PL) and hosting providers → low commercial competition, informational mix; a practical checklist + service page fits.
  - "bezpłatny audyt strony internetowej": tool vendors (Semrush, Seoptimer, link-assistant) and agency articles → automated-tool intent; a human assessment page must state clearly how it differs (manual review, infrastructure/ownership, written report) and offer value beyond a tool.

## 2. Intent clusters → one page each

| Cluster (PL queries to measure) | Intent | Page | Avoid |
|---|---|---|---|
| modernizacja strony internetowej, odświeżenie strony www, przebudowa strony internetowej, redesign strony, nowa wersja strony firmowej | Improve existing site | `/pl/modernizacja-strony-internetowej/` | Separate thin pages for each synonym |
| przejęcie obsługi strony, zmiana firmy obsługującej stronę, przeniesienie strony na inny hosting, migracja strony WordPress, przeniesienie domeny | Change provider / regain control | `/pl/przejecie-obslugi-strony/` | Duplicating the recovery guides — guides stay informational and link here |
| audyt strony internetowej, bezpłatny audyt strony, analiza strony www firmy | Diagnose | `/pl/audyt-strony-internetowej/` | Competing with `/audyt-dostawcy-uslug-cyfrowych/` (vendor-dispute intent) |
| rezerwacje online na stronie, system rezerwacji WordPress, widżet rezerwacji dla salonu | Add booking | `/pl/integracje/` + beauty landing | Publishing before the SDK pilot works |
| strona dla salonu kosmetycznego, strona dla barbera, strona dla fryzjera | Industry website | existing `strony-dla-*` | New beauty URL that cannibalises them |
| oprogramowanie na zamówienie dla firm, system dla firmy na zamówienie, aplikacja webowa dla firmy | Custom software | `/pl/oprogramowanie-na-zamowienie/` | — |
| rebranding strony / firmy | Brand change | section in modernisation | Separate page without brand case studies |

## 3. Process before finalising slugs (S1–S4 in TODO)

1. Pull 16 months of Search Console queries for tovernet.online (property already used for reports; GSC port lives in `/p/tovernet-reports-6278b0c2`) and Google Keyword Planner volumes (PL, Polish) for every query above + Łódź/Warszawa/Kraków variants.
2. For each cluster record: volume range, CPC (commercial signal), top-10 page types, whether local pack appears. Store in `docs/redesign/seo/keywords-2026-12.csv` with source and date.
3. Choose one primary query per page (title + H1), 3–6 secondaries (H2s/FAQ). Split a cluster only if two queries show different top-10 results (SERP overlap < 30%).
4. After launch: GSC per-page impressions/clicks/position weekly for 8 weeks; compare against the pre-launch baseline; no ranking promises in copy.

## 4. On-page standards

Title ≤ 60 chars, description ≤ 155 chars, one H1, FAQ from real sales questions, internal links per
IA §4, Service + FAQPage + BreadcrumbList JSON-LD, Polish and English counterparts with hreflang
(English only where there is an English buyer), real screenshots with descriptive alt.
Public-content companions (`.md`/`.json` per page from `scripts/public-content-companions.mjs`)
continue to be generated for every new page.
