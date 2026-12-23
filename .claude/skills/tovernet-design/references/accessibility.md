# Accessibility (target: WCAG 2.2 AA; checks marked ✓ are automated in scripts/visual-qa.mjs)

## Perceivable

- Text contrast ≥ 4.5:1; large text (≥ 24px, or ≥ 18.66px bold) ≥ 3:1; UI boundaries and meaningful icons ≥ 3:1 (SC 1.4.3, 1.4.11). Use only token pairs measured in colors-and-tokens.md.
- Information never by colour alone (status label + dot; error icon + text) (SC 1.4.1).
- Every `<img>` has `alt` ✓: meaningful for screenshots ("Strona główna nekrolog-lodz.com"), empty for decorative marks next to a text name.
- Text resizes to 200% without loss; layout reflows at 320px without horizontal scrolling ✓ (SC 1.4.4, 1.4.10).
- `<html lang>` set ✓; English fragments inside Polish pages get `lang="en"`.

## Operable

- Every interactive element reachable and usable by keyboard in visual order; no keyboard traps.
- Visible focus: 2px `--tn-focus-ring` outline, 2px offset, ≥ 3:1 against adjacent colours; never `outline: none` without replacement (SC 2.4.7, 2.4.11/2.4.13 intent).
- Focused element not hidden by the sticky header: `scroll-padding-top: header + 16px` (SC 2.4.11).
- Target size ≥ 44×44px (stricter than SC 2.5.8's 24px) ✓ warning on compact.
- Skip link "Przejdź do treści" as first focusable element.
- Menus/dropdowns: open on click/Enter/Space, close on Esc and outside click, `aria-expanded`, focus returns to trigger.
- No content flashes more than 3 times per second; no autoplaying motion longer than 5s (SC 2.2.2, 2.3.1).

## Understandable

- One H1 ✓, no skipped heading levels ✓, landmarks: `header`, `nav[aria-label]`, `main#main`, `footer`.
- Form fields have visible labels, hints and errors linked by `aria-describedby`; errors say how to fix; input preserved after error.
- Link text describes the destination ("Opis realizacji Gryfin York", not "Kliknij tutaj"); identical text goes to identical destinations.
- Consistent navigation and component behaviour across pages (SC 3.2.3, 3.2.4).

## Robust

- Native elements first (`button`, `a`, `details`, `table`); ARIA only to complete patterns (tabs, menu).
- Status messages (form sent, copied, price loading) announced with `role="status"` / `aria-live="polite"`.

## Manual checks per release

Keyboard-only pass of header, menu sheet, pricing, contact form and checkout; screen reader smoke
test (TalkBack on the S23 Ultra, VoiceOver or NVDA on desktop); 200% zoom; `prefers-reduced-motion`.
