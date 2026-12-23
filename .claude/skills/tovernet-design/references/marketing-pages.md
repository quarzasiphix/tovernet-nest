# Marketing pages: structure, copy and claims

## Page templates

| Template | Sections (in order) | Examples |
|---|---|---|
| Homepage | Header · hero (H1, ≤ 2-sentence lead, 2 CTAs, company identifiers, one real visual) · three pillars · entry by situation (services list) · products · verifiable case studies · industries · developer band (inverse) · pricing summary · process · closing CTA · footer | `/pl/` |
| Service page | Breadcrumbs · hero (H1 states the outcome, lead, CTA, honest note) · when it fits (situations) · what we preserve/deliver (table) · scope options with price source · process · related product/integration · FAQ (+ JSON-LD) · CTA | modernizacja, oprogramowanie na zamówienie |
| Industry page | Hero with industry-specific outcome · demo (real or labelled concept) · three commercial paths (no site / existing site / outdated site) · packages from catalogue · case study from the industry (if any) · FAQ · CTA | beauty, pogrzebowe, związki |
| Product overview | Status · what it is · who it is for · 3–5 capabilities with screenshots · availability/pricing link to the product's own site · relation to Tovernet services | KsięgaI, Dalvo, Związki |
| Case study | Client + industry · problem · scope delivered (facts) · evidence (credit link, live URL, screenshots) · what Tovernet still runs · related service CTA | /projekty/* |
| Developer resource | What it does · status · quickstart from the owning repo docs · links · changelog | /dla-deweloperow/* |

Product pages on tovernet.online are **overviews**; full product marketing stays on the product's
own domain (ksiegai.pl, dalvo.work). Do not duplicate whole product sites.

## Copy rules (Polish first, English adapted, not translated)

- H1 says what the visitor gets, in ≤ 12 words. No slogans without content, no questions as H1.
- Lead ≤ 2 sentences. Section intro ≤ 1 sentence. Bullets ≤ 12 words.
- Concrete nouns over adjectives: "Faktury i wysyłka do KSeF" not "kompleksowe rozwiązanie fakturowe".
- Banned filler unless followed by a fact: innowacyjny, kompleksowy, nowoczesny, profesjonalny, najlepszy, lider, rewolucyjny, szyty na miarę (as a standalone claim), "w dzisiejszym cyfrowym świecie".
- Address the reader as "Ty/Twoja firma" (capitalised in direct address, consistent with existing site copy).
- One CTA label per intent across the site: "Porozmawiajmy" (contact), "Zobacz cennik", "Zamów analizę strony", "Wybieram {pakiet}", "Opis realizacji".

## Claims policy (blocking in review)

1. **Prices and terms**: only from the catalogue (`tovernetCatalog.list`) or versioned offer templates (`lib/tovernet/offers/templates/`). Static mentions in marketing copy must match them and name the check date in a code comment.
2. **Availability**: each product/feature carries its status. "W przygotowaniu" features never appear in package inclusions.
3. **Evidence**: case studies only with `clearance` = `own` or `listed_public` in `lib/tovernet/portfolio.ts`; screenshots of private systems use demo data and say so.
4. **POK/POKIU** is an independent commissioned client system. Never present it as a Tovernet Związki deployment, tenant or screenshot of Związki.
5. **No** testimonials, ratings, client counts, logos, growth/ranking promises, "guaranteed" results or comparisons with named competitors unless sourced, dated and approved.
6. **Legal/tax**: VAT wording from `lib/seller.ts` (`VAT_LINE`); company identifiers from `SELLER`. Anything about contracts, KSeF obligations or tax is informational and refers to professionals where needed.
7. Unlisted brands (Anemalo, GlobalPet, licensed transport) are not shown or linked.

## SEO requirements per page

Unique title (≤ 60 chars) and description (≤ 155 chars); canonical; hreflang pairs PL/EN where a
counterpart exists; one H1 matching search intent; BreadcrumbList; Organization in layout; Service,
Product/SoftwareApplication, FAQPage or Offer JSON-LD only with true data; internal links to the
parent hub and 2–3 siblings; existing indexable URLs keep working (redirect map in
`docs/redesign/INFORMATION_ARCHITECTURE.md`).
