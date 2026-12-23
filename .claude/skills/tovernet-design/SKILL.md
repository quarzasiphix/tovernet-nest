---
name: tovernet-design
description: Tovernet design system and page-building rules. Use before designing, building, restyling or reviewing any Tovernet public page, component, offer page, sales screen or concept (tovernet.online, industry pages, service pages, product pages, developer hub). Gives measurable tokens, layout, typography, colour, component, motion, accessibility and copy rules, plus mandatory review and visual-QA checklists.
---

# Tovernet design system (v0.1, 2026-12-23)

Tovernet is a product-led business technology company: digital services, own software products
(KsięgaI, Dalvo, Tovernet Związki) and a developer platform. Pages must read as an established,
precise, trustworthy company — not a freelance studio and not a generic AI SaaS template.

This skill is the **single source of design rules** for every agent (Claude, Codex, others).
`AGENTS.md` at the repo root points here. Do not copy these rules into other files; link to them.

- Machine-readable values: [`styles/tovernet-tokens.css`](../../../styles/tovernet-tokens.css). Rules here, numbers there; change both in one commit.
- Approved direction and concepts: [`docs/redesign/VISUAL_DIRECTIONS.md`](../../../docs/redesign/VISUAL_DIRECTIONS.md).
- Business positioning and claims policy: [`docs/redesign/POSITIONING.md`](../../../docs/redesign/POSITIONING.md).

## How to use

1. Read this file. Then read the references you need:
   | Task | Read |
   |---|---|
   | Any new page or section | `references/marketing-pages.md`, `references/spacing-and-layout.md` |
   | Type, headings, copy length | `references/typography.md` |
   | Colour, surfaces, status | `references/colors-and-tokens.md` |
   | Buttons, nav, cards, tables, forms | `references/components.md` |
   | Breakpoints, mobile, in-person sales on phone | `references/responsive-design.md` |
   | Focus, contrast, targets, semantics | `references/accessibility.md` |
   | Any transition or animation | `references/motion.md` |
   | Why a rule exists, sources | `references/design-principles.md` |
2. Build only with tokens (`var(--tn-*)`). A raw px/hex value in a component is a defect unless the reference allows it.
3. Before you say a page is done, run both checklists:
   `checklists/implementation-review.md` and `checklists/visual-qa.md` (renders at 320/375/768/1024/1440/1920 with `scripts/visual-qa.mjs`, then look at the screenshots yourself).

## The twelve rules that matter most

1. **Spacing comes from the 4px scale** (`--tn-space-1..12`). Inside a component: 4–24px. Between components: 24–48px. Between sections: `--tn-section-y` only (64/80/96 by breakpoint). Never improvise a section gap.
2. **One content width.** Container max 1280px plus page margin (16/32/48/64px). Running text ≤ 68ch. Everything aligns to the 4/8/12-column grid; no element floats outside it.
3. **Type scale is fixed.** Display 36→56px only for the homepage H1; page H1 32→44px; H2 26→32px; H3 20→22px; body 16px; small 14px; micro 12px (legal/code only). Weights 400/500/600. Sentence case. No italics for emphasis, no serif display, no all-caps labels, no gradient text.
4. **Colour has meaning.** Indigo `--tn-action-primary` is for actions and links only. Text uses `--tn-text-*`. Status uses success/warning/danger tokens **with a text label**. At most one dark (`.inverse`) band per page plus the footer. No gradients, glows or coloured shadows.
5. **Borders before shadows.** Cards and panels use 1px borders. Shadows only for things that float (menus, dialogs, sticky header) and for product screenshots (`--tn-shadow-media`).
6. **No card inside a card.** Nested containers use rules (hairlines) or spacing instead. Radii: 6px controls, 8px cards, 12px screenshot frames. Pills only for status dots/avatars, never for buttons or tags.
7. **Targets ≥ 44×44px** everywhere; all controls 48px high on compact (< 600px). Primary CTA full-width on compact.
8. **Visible focus** on every interactive element: 2px `--tn-focus-ring` outline, 2px offset. Sticky header must not cover focused elements (`scroll-padding-top`).
9. **Motion is feedback, not decoration.** 100–360ms, opacity/colour/small transforms only, no scroll-reveal, no autoplay carousels, no tickers, no parallax. Everything works with `prefers-reduced-motion: reduce`.
10. **Real evidence only.** Screenshots of real Tovernet products or cleared client work (`lib/tovernet/portfolio.ts` clearance rules). Placeholders are labelled as placeholders. No stock photos, fake logos, testimonials, statistics, ratings or invented results.
11. **Claims follow availability.** Every product/feature shows its real status (`Dostępny`, `Wczesny dostęp`, `W przygotowaniu`). Prices come from the catalogue or the versioned offer templates; never type a new price or commitment into a page.
12. **One message per section.** A section has one heading, at most one supporting paragraph (≤ 2 sentences) and one primary action. Cut filler adjectives ("innowacyjny", "kompleksowy", "nowoczesny") unless a fact follows.

## Banned patterns (reject in review)

Gradient or glowing backgrounds; purple-to-blue gradient buttons; Title Case headings; pill "badge"
above the hero; huge decorative numbers ("01 / 02"); icon grids of 6+ identical cards; emoji as
icons; rounded card inside rounded card; scroll-triggered fade-ins; autoplaying sliders/tickers;
"Trusted by" logo walls without permission; testimonial or star blocks without a verifiable source;
counters ("500+ clients") without evidence; full-bleed stock imagery; text over busy images;
lorem ipsum; more than two CTAs in one view; links that go nowhere (`#`) in production.

## Ownership

Design system owner: Tovernet founder. Changes: open a PR that edits the token file and the matching
reference together, with before/after screenshots. Version the system in this file's title.
