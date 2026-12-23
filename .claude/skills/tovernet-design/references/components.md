# Components

Reference implementation: `docs/redesign/concepts/concept-base.css` (concept stage). After approval
the components move to `components/site/` as React components using the same class contract.
Reuse an existing component before writing a new one; two components that look alike are a defect.

## Inventory and specs

| Component | Spec |
|---|---|
| **Button** | Heights: 48px (`lg`, default for CTAs and all buttons on compact), 40px (`md`, header/secondary on pointer devices). Padding-x 24px (lg) / 16px (md). Radius 6px. Label 16px/500 (lg), 14px/500 (md), sentence case, verb first ("Zamów analizę"). Variants: primary (indigo fill, white text), secondary (white, 1px `--tn-border-default`, ink text), link-arrow (text + 16px arrow). Max one primary per view. Full-width under 600px. Icon 16–20px, 8px gap. States: hover (darker fill / subtle bg), focus-visible (ring), active, disabled (40% opacity + `aria-disabled`, never removed silently), loading (label stays, spinner 16px). |
| **Header** | Sticky, 56px (compact) / 64px. Brand left; ≤ 6 top-level items, each on one line at 1024px; right: "Panel klienta" (secondary md) + one primary CTA. Dropdowns open on click (not hover-only), `aria-expanded`, Esc closes, arrow keys move. Compact: menu button 44×44 opens a full-height sheet with grouped links (48px rows). No mega-menu with images. |
| **Footer** | Inverse band. Columns: brand + one sentence; Usługi; Produkty; Firma; Dokumenty. Legal line: company name, address, KRS, NIP, REGON from `lib/seller.ts` (never typed by hand). Language switcher. Links ≥ 44px tall on touch. |
| **Section header** | H2 + optional one-sentence lead. Desktop: heading in columns 1–6, lead in 8–12, bottom-aligned; or stacked with max-width 44rem. 48px to content. |
| **List row** (services, industries, docs) | Full-width row, 1px rules top/bottom, min-height 56–64px, title (h4) + description (secondary) + value (price/status) + 20px arrow. Whole row is the link. Replaces icon-card grids. |
| **Product block** | Status label, name (h2/h3), one-sentence description, `dl` with 2–3 facts (Zakres, Dla kogo), outbound link with external icon, real screenshot in `.shot` frame. Alternate text/screenshot sides only on ≥ 1024. |
| **Screenshot frame** | 12px radius, 1px border, `--tn-shadow-media`, optional 28px browser bar with the real domain in mono 12px. Phone frame: 6px ink bezel, 20px radius. Image `width:100%`, explicit width/height, meaningful alt. Placeholders: dashed border + text saying what is missing. |
| **Case study teaser** | Screenshot (16:10, top-cropped), meta line (industry · type), name (h3), 2–3 verifiable facts as ruled list (from `lib/tovernet/portfolio.ts` `built`/`evidence`), link "Opis realizacji". No results/metrics unless evidenced. |
| **Pricing table** | One bordered container, tiers separated by rules (not separate cards). Tier: name (h4), price (h2, tabular), one-sentence scope, ≤ 5 inclusions with 16px check icon, CTA. Recommended tier: `--tn-accent-subtle` background + text label "polecany" (never "najpopularniejszy" without data). VAT line and instalment terms under the table, from the catalogue. |
| **Status** | 8px dot + 14px/500 text; success = available, warning = early access, tertiary = planned. |
| **Table** | Header row 14px/500 tertiary with 1px ink bottom rule; rows ruled; row header `th scope=row` 600. Under 600px: rows become stacked blocks, header hidden visually but semantics kept. |
| **FAQ** | `<details>/<summary>`, 56px min row, chevron rotates 180° (240ms), answer ≤ 68ch. FAQ content also emitted as FAQPage JSON-LD when the page targets search. |
| **Form** | Label above field (14px/500), field 48px high, 1px `--tn-border-control`, 6px radius, 16px text (prevents iOS zoom). Hint below in tertiary; error below in danger with icon + text, `aria-describedby`. Required marked in text. Never ask for passwords, card numbers or secrets in marketing forms. Submit = primary button. States: idle, submitting (disabled + label), success (inline confirmation), error (keeps input). |
| **Tabs** | Only for parallel content the user chooses between (e.g. pillars). `role=tablist`, arrow-key navigation, 44px targets, selected tab = surface + border. Never auto-rotate. |
| **Code block** | Mono 13px/1.7, inverse surface, 8px radius, horizontal scroll inside the block only. Only real, verified endpoints/snippets; label unverified ones. |
| **Breadcrumbs** | 14px, `/` separators, current page `aria-current=page`, also as BreadcrumbList JSON-LD. |

## Icons

lucide-react only, 1.75 stroke, 16px inline / 20px in rows and controls / 24px standalone. Icons
support a label; they never replace one (except the menu button with `aria-label`). No emoji in UI.
No decorative icon above every card.

## Empty, loading and error states

Every data-driven component (catalogue prices, company lookup, offer, checkout) defines: loading
(skeleton matching final layout, no spinner-only screens > 300ms), empty (one sentence + next
action), error (what happened + retry + contact), and offline/static-export fallback (e.g. prices
from build-time catalogue, otherwise "Zapytaj o wycenę").
