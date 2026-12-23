# Spacing and layout

## Spacing scale (4px base)

| Token | px | Use |
|---|---|---|
| `--tn-space-1` | 4 | icon–text gap in small controls, label–hint gap |
| `--tn-space-2` | 8 | gap inside button groups, list item inner gap, eyebrow → heading |
| `--tn-space-3` | 12 | gap between buttons, form field rows, heading → short meta |
| `--tn-space-4` | 16 | heading → paragraph, card inner rhythm, table cell padding |
| `--tn-space-5` | 24 | card padding (compact), paragraph → actions, list blocks |
| `--tn-space-6` | 32 | card padding (≥ 600px), stack between groups in a section |
| `--tn-space-7` | 40 | rarely: large form groups |
| `--tn-space-8` | 48 | section heading block → section content |
| `--tn-space-9` | 64 | section padding on compact; hero padding |
| `--tn-space-10` | 80 | section padding ≥ 600px |
| `--tn-space-11` | 96 | section padding ≥ 1024px |
| `--tn-space-12` | 128 | reserved (do not use without a review note) |

Why 4px: Carbon, Fluent and Atlassian all build on 4/8 (see design-principles.md). 4 gives fine
control inside components; layouts use only multiples of 8 (steps 2, 4, 5, 6, 8, 9, 10, 11).
Values not in the table (e.g. 20, 28, 36) are not allowed in layout; inside a component a 2px or 6px
optical adjustment is allowed with a comment.

### Measurable rules

- Section vertical padding = `--tn-section-y` (64/80/96). Every section on a page uses the same value. Adjacent sections with the same background are separated by a 1px rule, not by doubled padding.
- Section heading block → content: `--tn-space-8` (48).
- Proximity: the gap between related items is at most half the gap that separates groups (e.g. 16 inside, 32+ between).
- Padding inside a bordered container ≥ 24px (compact) / 32px (≥ 600px). Text never touches a border.

## Grid

| Width class | Range | Columns | Gutter | Page margin |
|---|---|---|---|---|
| compact | < 600px | 4 | 16 | 16 |
| medium | 600–1023px | 8 | 24 | 32 |
| expanded | 1024–1439px | 12 | 24 | 48 |
| wide | ≥ 1440px | 12 | 24 | 64 (content stops at 1280) |

- Container: `max-width: 1280px + 2 × margin`, centred. All sections share it; nothing is wider except full-bleed backgrounds.
- Text column for articles/legal: 720px (`--tn-container-text`), left-aligned within the grid, not centred unless the page is a single-column article.
- Common splits at ≥ 1024: 6/6 (hero), 5 + gap + 6 (text beside screenshot, start column 7), 4/4/4 (three equal items), 6/6 (FAQ + aside). Do not invent 7.5/4.5 splits.
- Left-align text. Centre only single short lines (≤ 60 characters) in a centred composition; never centre paragraphs longer than two lines.
- Equal elements have equal widths and aligned baselines; use CSS grid, not hand-tuned widths.
- Grid and flex children that contain code, tables or long words get `min-width: 0` so they cannot widen the page.

## Containers and surfaces

- Prefer **rules (1px `--tn-border-default`)** to separate list rows and table rows; use a bordered container only when the group needs to read as one object (pricing table, form, code block, screenshot).
- No container inside a container with its own border and radius. If grouping is needed inside a card, use a hairline or spacing.
- Alternate section backgrounds `--tn-bg-page` / `--tn-bg-subtle` to separate topics; never more than two light backgrounds plus one `inverse` band per page.

## Density

Marketing pages: expressive density (16px body, generous section spacing). Panels, pricing
comparisons and developer docs: productive density allowed (14px table text, 8–12px row padding),
still with 44px targets on touch.
