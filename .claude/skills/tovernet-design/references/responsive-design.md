# Responsive design

## Breakpoints (mobile-first, `min-width`)

| Name | Min width | Basis |
|---|---|---|
| compact (base) | 0 (supported from 320px) | Material/Android: < 600 covers 99.96% of phones in portrait |
| medium | 600px | Material compact/medium boundary |
| expanded | 1024px | Fluent x-large start; tablet landscape and small laptops; first width where text + screenshot sit side by side |
| wide | 1440px | Ant Design reference board; margins grow, content stays 1280px |

Use only these four in CSS. A component may add one internal breakpoint (e.g. 840px for a
3-column list) with a comment explaining why.

Mandatory render widths for QA: **320, 375, 768, 1024, 1440, 1920** (+ 384 for the founder's Galaxy
S23 Ultra when testing the sales flow; confirm the device's CSS viewport once on the real phone).

## Rules

- Design compact first. Desktop adds columns; it does not add content that mobile lacks.
- Content order on compact = reading order of desktop (left column, then right). Screenshots come after the copy and CTA, not before.
- Hide only decorative duplicates (e.g. the overlapping phone mockup) on compact. Never hide prices, status, legal text or CTAs.
- Headings must not break mid-word; check Polish long words ("oprogramowanie", "przekierowania") at 320px.
- Tables become stacked rows under 600px; code blocks scroll horizontally inside themselves; nothing else may scroll horizontally.
- Header: full nav from 1024px; below that the menu sheet. "Porozmawiajmy" stays visible from 600px; on compact it lives in the sheet and in page CTAs.
- Images: explicit `width`/`height` (no layout shift), `loading="lazy"` below the fold, WebP, ≤ 200 KB for 1200px screenshots.

## In-person sales on a phone (S23 Ultra)

The site doubles as the founder's sales presentation. For sales-critical pages (homepage, /cennik,
beauty landing, modernization, personal offer):

- Above the fold on compact: what it is, from-price or "wycena", one primary action.
- Pricing comparison readable without horizontal scrolling: tiers stack; a sticky tier switcher is allowed if inclusions exceed 8 rows.
- Buttons 48px, primary full-width, thumb zone (lower half) for the main action on long pages.
- Works in bright daylight: light surfaces, text contrast ≥ 7:1 for prices and key facts (primary/secondary text tokens satisfy this).
- Demo links open the real demo/preview in the same tab with a clear way back; never in a new window on mobile.
- No hover-only information; everything reachable by tap.
- QR handoff screens show the QR at ≥ 240px with the short URL as text underneath.
