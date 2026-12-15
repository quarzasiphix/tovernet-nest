# Tovernet offers: templates, customer offers, lifecycle

Plan and decisions: ksiegai `docs/plans/tovernet/31-offer-templates.md`.
Goal: a personalised offer for a new customer in minutes, with no code and no deploy.

## Pieces

| Where | What |
|---|---|
| `lib/tovernet/offers/templates/*` | Template versions: `breeders` (kennel site + panel, Fortuna pricing), `zwiazki` (association system), `websites` (company sites), `custom` |
| `lib/tovernet/offers/resolve.ts` | Template + overrides → definition; validation |
| `lib/tovernet/offers/service.ts` | service-v1 pricing: packages, services, payment arrangements, subscription start, trial |
| `lib/tovernet/quotes/pricing.ts` | quote-v1 pricing (Fortuna). Unchanged; server copy in ksiegai |
| `lib/tovernet/offers/lifecycle.ts` | States and transitions (same table as the database) |
| `lib/tovernet/offers/events.ts` | PostHog event names and properties for every template |
| `lib/tovernet/offers/instances/*` | Reviewed examples: WZHZ, Fortuna (as overrides). Not read at runtime |
| `app/oferta-indywidualna` | One page for every database offer: `?o=<slug>#<token>` |
| `app/oferta-dla/[slug]` | Fortuna's static pages (unchanged) |
| ksiegai `tovernet.quotes`, `offer_templates`, `offer_acceptances`, `offer_events` | Data |
| ksiegai admin → Tovernet → **Offers** | Create, preview, publish, revise, duplicate, withdraw, archive, lifecycle |

## Create an offer (staff, ~5 minutes)

1. Admin → Tovernet → Offers → **Nowa oferta**. Pick the template (latest version), offer id
   (`wzhz-zwiazki-2026-12`), recipient e-mail, valid-until date.
2. Write only what differs, as JSON overrides. The starter shows the required fields. Rules:
   - objects merge deeply: `{"customer": {"name": "…"}}` changes one field;
   - lists with `key` merge by key: `{"packages": [{"key": "wdrozenie", "priceMinor": 650000}]}`
     changes one price; `{"key": "samodzielnie", "_remove": true}` removes a package;
   - other lists (texts, benefits) replace the template's list;
   - amounts are integer grosze (7 000 zł = `700000`).
3. **Utwórz szkic** shows the personal link once (works after publishing) and a preview link.
   Open the preview; fix with **Edytuj zmiany** (drafts only).
4. **Publikuj**, then send the personal link. Lost it? **Nowy link osobisty** (the old one stops).
5. Changes after publishing: **Nowa wersja** (draft copy, version + 1; the open offer is withdrawn).
   Same offer for another customer: **Duplikuj**.

Examples of complete overrides: `lib/tovernet/offers/instances/wzhz.ts` (association) and
`fortuna-per-bella.ts` (breeder). Breeder offers: override `definition.customer`, `content.hero`,
`content.request`, `content.panel.demo.kennel`; discounts are a lower `priceMinor` on the package and a
sentence in the copy (no fake "was" prices).

## After acceptance

Acceptance never charges. The offer moves to `accepted` and staff get the inquiry e-mail. Then, in the
offer dialog: **Przygotowuję umowę** → **Umowa podpisana** → **Pierwsza płatność otrzymana** →
**Uruchomienie produkcyjne** (the subscription's free months count from this date). Each step is logged
and sent to PostHog. Quote-v1 offers (websites, breeders) can also be paid through their checkout.

## Change or add a template

Never edit a published version. Copy the file to a new version (e.g. `zwiazkiV2`), add it to
`templates/index.ts`, run the tests, then generate the seed SQL and put it in a new ksiegai migration:

```
node --test lib/tovernet/offers/offers.test.mjs
node scripts/offer-templates-sql.mjs > /tmp/templates.sql   # ON CONFLICT DO NOTHING: old versions untouched
```

Delivery status of every benefit: `existing` (works today), `implementation` (we do it for this
customer), `roadmap` (not built: only in `roadmap[]`, never as included; validation refuses it).
Re-check the Związki platform before raising the template version.

If `service.ts` or `resolve.ts` changes, copy it to ksiegai `supabase/functions/_shared/domains/tovernet/`
(`offer-service.ts`, `offer-resolve.ts`, header lines kept) and run `offer_node_test.mjs` there; it
compares the files byte for byte.

## Local preview (development)

`next dev`, then `/oferta-indywidualna/?podglad=wzhz` renders the WZHZ instance locally with
acceptance and analytics off.

## Other markets (planned, not built)

Planning for non-Polish markets lives in the private Tovernet planning repository and in ksiegai
`docs/plans/tovernet/33-international-sales-terminal.md`. Technical constraints for this site:
- PL behaviour and URLs stay unchanged: money, catalogue and checkout keep Polish defaults.
- Private pages (offers, checkout, order status, staff tools) must be listed in one shared
  private-path list used by `public/_headers`, `functions/_middleware.ts` and
  `scripts/public-content-companions.mjs`, and set `robots: noindex`.
- Existing Dutch URLs `/nl/websites-voor-fokkers/` and `/nl/stamboek-software/` keep their paths.
