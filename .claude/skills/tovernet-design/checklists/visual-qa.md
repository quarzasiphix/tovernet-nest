# Visual QA checklist (mandatory for every redesigned page)

## 1. Render

```bash
# serve the static build (or the dev server) first, then:
PLAYWRIGHT_MODULE=$(npm root -g)/playwright \
  node scripts/visual-qa.mjs ./.qa http://localhost:3000/pl/ http://localhost:3000/pl/cennik/
# widths default to 320,375,768,1024,1440,1920; WIDTHS=384 for the S23 Ultra check
```

The script fails on: horizontal overflow, elements past the right edge, missing/duplicate H1,
skipped heading levels, images without alt, missing `lang`. It warns on compact controls under 44px,
text under 12px and over-long paragraphs. Zero blocking findings is required; warnings need a
reason.

## 2. Look at every screenshot yourself

Automated checks do not replace looking. For each width confirm:

- [ ] **Grid alignment**: left edges of headings, text, screenshots and rows line up; equal items have equal widths.
- [ ] **Spacing tokens**: section gaps equal across the page; no cramped or doubled gaps; nothing touches a border.
- [ ] **Typography**: hierarchy obvious at a glance; headings ≤ 3 lines desktop / ≤ 4 lines at 320; no orphaned single word on a heading's last line where avoidable; no mid-word breaks.
- [ ] **Content width**: paragraphs ≤ ~75 characters; no full-width paragraphs on desktop.
- [ ] **Responsive**: sensible order on compact (copy → CTA → visual); no hidden prices/status/CTAs.
- [ ] **Mobile navigation**: menu button 44px, sheet opens, links 48px rows, focus trapped while open.
- [ ] **Overflow/clipping**: no clipped text, cut-off buttons, screenshots overlapping text, or overlapping mockups on compact.
- [ ] **Controls**: buttons 48px on compact, primary full-width, one primary per view.
- [ ] **Keyboard and focus**: tab through the page; focus ring visible on every stop and not hidden under the header.
- [ ] **Contrast**: only measured token pairs; text on screenshots never used.
- [ ] **Reduced motion**: emulate `prefers-reduced-motion: reduce`; nothing moves, nothing breaks.
- [ ] **Component consistency**: same component looks and behaves the same as on other pages.
- [ ] **Imagery**: real screenshots, sharp at 2×, correct alt, demo-data note where needed, no placeholders in production.
- [ ] **Calls to action**: every CTA has a real destination; labels match the site-wide vocabulary.
- [ ] **SEO preserved**: title, description, canonical, hreflang and JSON-LD present; URL unchanged or redirected.
- [ ] **Polish and English**: check both locales where they exist; longest strings do not break layouts.

## 3. Record

Attach the 360/390 and 1440 screenshots and the script summary to the PR. Keep the full set out of
git (they are large); store them in the PR or an artifact.
