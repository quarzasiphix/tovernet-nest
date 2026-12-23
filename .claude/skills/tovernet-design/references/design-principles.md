# Design principles and sources

Researched 2026-12-23 from official documentation. We take **principles**, not interfaces: no
component, icon, illustration or layout is copied from these systems or from Stripe, Linear or Vercel.

## What each system contributes, and what we reject

| System | Useful for Tovernet | Evidence (official source) | Not adopted, and why |
|---|---|---|---|
| IBM Carbon | Structural discipline: a spacing scale built on multiples of 2/4/8; a mini-unit grid; distinct *productive* (dense, task) and *expressive* (marketing) type sets; motion split into productive vs expressive. | Spacing tokens 2–160px, "multiples of two, four, and eight" ([spacing](https://carbondesignsystem.com/elements/spacing/overview/)); 2x Grid with 8px mini unit, breakpoints 320/672/1056/1312/1584, 4/8/16 columns ([2x Grid](https://carbondesignsystem.com/elements/2x-grid/overview/)); expressive base 16px vs productive 14px ([type sets](https://carbondesignsystem.com/elements/typography/type-sets/)); durations 70–700ms, "if users frequently notice the motion, remove or reduce it" ([motion](https://carbondesignsystem.com/elements/motion/overview/)). | 16-column grid and IBM Plex identity: too dense and too recognisably IBM for a company selling 1,490 zł websites. We use 12 columns. |
| Microsoft Fluent 2 | Interaction and accessibility defaults: 4px base ramp; 44×44 web touch targets; breakpoint ranges; motion should be purposeful, quick, with a no-motion option. | Ramp 2–56px on a 4px base, touch target 44×44 iOS/web, 48×48 Android, size classes 320/480/640/1024/1366/1920 ([layout](https://fluent2.microsoft.design/layout)); "motion is applied with purpose", top-level navigation uses quick fades ([motion](https://fluent2.microsoft.design/motion)). | Acrylic/material effects and Fluent iconography: platform-specific. |
| Apple HIG | Restraint, whitespace and content-first storytelling; concrete accessibility numbers. | 44×44pt default control size, 4.5:1 text contrast up to 17pt, ~12pt padding around bezelled controls and ~24pt around unbezelled ones, text should scale to 200%, Reduce Motion replaces movement with fades ([accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility)). | Platform chrome, SF fonts, glass materials. |
| Material Design 3 / Android | Responsive decisions by **window width class**, not device type. | Compact < 600, medium 600–839, expanded 840–1199, large 1200–1599, extra-large ≥ 1600dp; compact covers 99.96% of phones in portrait ([window size classes](https://developer.android.com/develop/ui/compose/layouts/adaptive/use-window-size-classes), mapping to m3.material.io layout guidance). | Material components, elevation tonal colour, ripple. |
| Atlassian | Named spacing bands that make reviews objective: small 0–8px inside compact UI, medium 12–24px inside larger components, large 32–80px for layout and sections. | `space.0`–`space.1000` on an 8px base with 2/4/6px half steps ([spacing](https://atlassian.design/foundations/spacing)). | Token naming by percentage (space.150) — less readable for our agents than ordinal steps. |
| Ant Design | Desktop board discipline: design at 1440, test 1920/1366/1280; fixed gutter, flexible columns; set a minimum margin and scale the content area. | 24-column grid, 8px base, mainstream resolutions 1920/1440/1366 ([layout](https://ant.design/docs/spec/layout)). | 24 columns: unnecessary granularity for marketing pages. |

Critical assessment of the suggested mapping (Carbon = structure, Fluent = interaction, Apple =
restraint, Material = responsiveness, Atlassian = consistency): it holds, with two corrections.
(1) Carbon's *productive* density is right for the client panel and developer docs, but marketing
pages need Carbon's *expressive* set and Apple's whitespace, so we use a 16px body and larger
section spacing. (2) Material's breakpoints are app-window classes; for a website we keep 600 and
add 1024 (tablet landscape/small laptop, Fluent x-large) instead of 840, because our 12-column
layouts need ≥ 1024px to hold two real columns of text beside a screenshot.

All six systems agree on four things, which we therefore treat as non-negotiable: a 4/8px spacing
base, tokens instead of ad-hoc values, ≥ 44px touch targets (WCAG 2.2 sets 24px as the AA floor,
SC 2.5.8; we exceed it), and WCAG AA contrast.

## Tovernet principles

1. **Evidence over adjectives.** Show the real product, the real client site, the real company data (KRS, NIP). If a claim cannot be checked, remove it.
2. **Structure is the style.** Hierarchy comes from type size, weight, spacing and hairline rules — not colour, gradients or effects.
3. **Calm density.** Enough information to decide (price, scope, status) on the first screen of each section; no empty hero filling a whole screen with one sentence.
4. **One system, many brands.** Tovernet's shell (header, footer, grid, type) is constant; product brands (KsięgaI, Dalvo, Związki) appear through their own screenshots and wordmarks, not through recolouring the shell.
5. **Built for the sales meeting.** Every key page must work one-handed on a 6.8" phone (S23 Ultra: 384×824 CSS px in default display scaling — verify on device) in daylight: light surfaces, large targets, prices visible without hunting.
6. **Honest states.** Roadmap features are labelled; empty/loading/error states are designed; nothing pretends to work.

## Inspiration boundaries (Stripe, Linear, Vercel)

Allowed to learn from: product screenshots as the main imagery, precise typography, restrained
colour, developer credibility (real code, real endpoints), short copy. Not allowed: their layouts,
gradients/meshes, illustrations, logos, phrasing, or animated hero effects.
