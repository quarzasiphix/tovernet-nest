# Visual directions — homepage and service-page concepts

Date: 2026-12-23 · Status: **awaiting founder choice**. Nothing here is live.
Concept files: `docs/redesign/concepts/` (static HTML on the shared tokens in `styles/tovernet-tokens.css`).
View locally: `python3 -m http.server 8765` in the repo root, then open `http://127.0.0.1:8765/docs/redesign/concepts/a-struktura.html` (also `b-platforma.html`, `c-sciezki.html`, `a-usluga-modernizacja.html`).
QA: all four pages rendered at 320/375/768/1024/1440/1920 with `scripts/visual-qa.mjs`: 0 blocking findings, 0 warnings after fixes (fixed during QA: code block overflow at 320/375, footer link targets 32→44px, skip link 40→44px, 11px label).

All three share the design system (spacing, grid, type scale, colour tokens, components, real
screenshots, honest status labels, catalogue prices). They differ in composition, surface and voice.

## A — "Struktura" (recommended base)

Light, ruled, information-first. Hairline rules and tables instead of cards; Inter; left-aligned
hero with company identifiers (KRS) under the CTAs and a real client site + product phone shot.
Sections: pillars as three ruled columns of links · "Od czego zaczynasz" service rows with prices ·
products with status and facts · three verifiable case studies · industries list · one dark
developer band with the real MCP config · pricing table · process · CTA.

- Strengths: closest to an established B2B technology company; highest information density without clutter; scales from a 1 490 zł site to custom systems; best daylight legibility on the S23 Ultra; every section is a reusable component (rows, product block, pricing table) so the rest of the site follows easily; the service-page template is already proven (`a-usluga-modernizacja.html`).
- Weaknesses: least "wow" on first glance; relies on good screenshots — weak screenshots show immediately; long on mobile (13 000 px at 375px) → production homepage should trim product `dl` facts and the process section on compact.

## B — "Platforma"

Dark midnight hero with a large KsięgaI product frame and a client phone, then light sections; pillar
tabs (user-controlled, keyboard accessible); products as three columns with screenshots; asymmetric
case study grid; compact price strip; Instrument Sans.

- Strengths: strongest product/engineering signal (closest to how software companies present); the product screenshot carries the first screen; tabs keep the homepage shorter.
- Weaknesses: leads with KsięgaI, which can confuse a salon owner who came for a website; dark hero is harder to read outdoors during in-person sales; tabs hide two thirds of the pillar content from scanning and from some crawlers' weighting; dark + light mix needs more discipline to keep from drifting back to the old purple-dark look.

## C — "Ścieżki"

Warm-neutral canvas, Public Sans. Hero pairs the headline with an **ecosystem map** (Twoja firma →
strona, faktury/KSeF, płatności, rezerwacje, system branżowy, API/MCP — each with a real status).
Then four situation cards ("Nie mam strony / Mam przestarzałą / Mam dobrą stronę / Potrzebuję
systemu") that each end in a price or "wycena".

- Strengths: explains the ecosystem coherently in one view; the situation cards mirror the in-person sales conversation and the booking acquisition ladder; very clear for non-technical owners.
- Weaknesses: the diagram is abstract — it shows no real product on the first screen; four cards are close to the "icon card grid" pattern the system bans if overused; warm canvas weakens the "technology company" signal slightly.

## Recommendation

Adopt **A as the base direction** and borrow two elements:
1. C's **situation-led entry** — already present in A as service rows; keep the four-situation wording on the homepage and reuse the cards on the beauty landing page and in the sales presentation.
2. C's **ecosystem map** — on `/pl/produkty/` and `/pl/integracje/`, not on the homepage hero.
Keep B's dark product hero as an option for the **developer hub** only.

## Decisions requested (also listed in the TODO)

- D1 Direction: A (recommended), B or C; plus the two borrowed elements.
- D2 Homepage H1: "Technologia, na której rozwija się Twój biznes" (A) vs B/C lines.
- D3 Product spelling: "KsięgaI" renders like "Księgal" in sans-serif; ksiegai.pl shows "Księgai". Pick one official form for all Tovernet pages.
- D4 Logo: replace the purple gradient mark with a flat single-colour version (ink/indigo) for the new shell.
- D5 Typeface: Inter (A) / Instrument Sans (B) / Public Sans (C). Recommendation: Inter.
