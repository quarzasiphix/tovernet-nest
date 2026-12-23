# Typography

## Family

- **Inter** (self-hosted in `public/fonts/g/`, latin + latin-ext, variable 100–900) for everything. Full Polish diacritics, tabular figures (`font-variant-numeric: tabular-nums` for prices and tables), and neutral enough to carry three product brands. Final choice depends on the approved direction (B tested Instrument Sans, C tested Public Sans).
- **JetBrains Mono** only for code, endpoints, file names and technical identifiers. Never for headlines or marketing labels.
- No serif display faces, no italic emphasis, no second sans.

## Scale (fluid between 360px and 1280px viewport)

| Token | Mobile → desktop | Line height | Weight | Use |
|---|---|---|---|---|
| display | 36 → 56px | 1.1 | 600 | Homepage H1 only |
| h1 | 32 → 44px | 1.15 | 600 | H1 of every other page; closing CTA heading |
| h2 | 26 → 32px | 1.25 | 600 | Section headings |
| h3 | 20 → 22px | 1.3 | 600 | Item headings (product, case, tier) |
| h4 | 18px | 1.45 | 600 | Small headings, list row titles, FAQ questions |
| lead | 17 → 18px | 1.6 | 400 | One intro paragraph under H1/H2 |
| body | 16px | 1.5 | 400 | Running text. Never below 16px for paragraphs. |
| small | 14px | 1.43 | 400/500 | Meta, captions, table cells, nav links |
| micro | 12px | 1.33 | 400 | Legal fine print, code labels. Never for content a buyer needs. |

Rationale: the ratio between steps is ~1.25 (major third) on desktop and tighter on mobile so a
Polish H1 ("Modernizacja strony internetowej bez utraty tego, co już działa") fits in ≤ 4 lines at
360px. The 56px ceiling is deliberate: the founder rejected oversized editorial titles (148px on
the previous redesign). Carbon's expressive set peaks at 60px for display; we stay below it.

## Rules

- Hierarchy per view: one H1; H2 for sections; do not skip levels; visual size follows the level (an H3 never looks bigger than an H2).
- Sentence case for all headings, buttons and navigation (Polish convention). Product names keep their official casing.
- Headings: `text-wrap: balance`; max 3 lines at desktop, 4 at 360px. If longer, shorten the copy, do not shrink the type.
- Letter-spacing: −0.022em for display/h1, −0.012em for h2/h3, 0 for body. No positive tracking except none; no all-caps.
- Line length: 45–75 characters for paragraphs (`--tn-measure` 68ch; `--tn-measure-narrow` 52ch for leads).
- Weight carries emphasis: 600 for headings, 500 for labels and links in lists, `<strong>` (600) sparingly in body. No underline except links; no colour-only emphasis.
- Numbers: prices as `1 490 zł` (non-breaking space as thousands separator, space before `zł`), dates `23 grudnia 2026` in copy and `2026-12-23` in technical contexts.
- Links in running text are underlined (offset 3px). Navigation and list links may be non-underlined when their role is obvious, with underline on hover.
