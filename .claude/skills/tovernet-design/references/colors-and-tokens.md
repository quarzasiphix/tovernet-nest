# Colour and tokens

Values live in `styles/tovernet-tokens.css`. Components use **semantic** tokens only; primitives
(`--tn-slate-500`) are for defining semantics.

## Semantic palette and measured contrast (WCAG 2.x relative luminance)

| Token | Value | Contrast | Allowed use |
|---|---|---|---|
| `--tn-text-primary` | #101828 | 17.75:1 on white | headings, body |
| `--tn-text-secondary` | #475467 | 7.69:1 white, 7.16:1 subtle | supporting text, leads |
| `--tn-text-tertiary` | #667085 | 4.97:1 white, 4.64:1 subtle | meta only (dates, captions); never on inverse |
| `--tn-text-link` / `--tn-action-primary` | #4355D9 | 5.93:1 white; white on it 5.93:1 | links, primary buttons, focus ring |
| `--tn-action-primary-hover` | #3442B8 | 6.86:1+ | hover/pressed |
| `--tn-text-inverse` | #F2F4F7 | 16.11:1 on #101828 | text on inverse band |
| `--tn-text-inverse-secondary` | #98A2B3 | 6.89:1 on #101828 | supporting text on inverse |
| `--tn-text-link-inverse` | #A4B0FF | 8.65:1 on #101828 | links on inverse |
| `--tn-border-control` | #8A94A6 | 3.06:1 white | input, checkbox, radio outlines (WCAG 1.4.11 ≥ 3:1) |
| `--tn-border-default` | #D0D5DD | 1.47:1 | decorative card/table outlines only |
| `--tn-border-subtle` | #E4E7EC | 1.24:1 | dividers only |
| `--tn-bg-page` / `--tn-bg-subtle` / `--tn-bg-inverse` | #FFFFFF / #F5F7FA / #101828 | — | section surfaces |
| success / warning / danger | #067647 / #B54708 / #B42318 | 5.69 / 5.43 / 6.57 on white | status text + dot, form errors |

## Rules

- Indigo means "you can act here". Do not use it for decoration, headings or large backgrounds.
- One `inverse` band per page (typically the developer section or a closing CTA) plus the footer. Dark-mode for the whole site is out of scope for v0.1.
- Status is never colour alone: always a text label ("Dostępny", "Wczesny dostęp", "W przygotowaniu") with an 8px dot.
- No gradients, glows, coloured shadows, mesh backgrounds or transparency over images.
- Product brand colours (KsięgaI blue, Dalvo green, etc.) appear only inside their screenshots/wordmarks. The Tovernet shell does not change colour per product.
- Every new colour pair must be measured and added to this table before use (text ≥ 4.5:1; large text ≥ 24px or ≥ 18.66px bold, UI boundaries and icons that convey meaning ≥ 3:1).
- Open brand decision: the current Tovernet mark is a purple gradient (`public/brand/tovernet-mark-*.webp`). It conflicts with rule 4 of SKILL.md; a flat single-colour mark is proposed in `docs/redesign/VISUAL_DIRECTIONS.md`.

## Other tokens (summary)

Radii 4/6/8/12px (`--tn-radius-sm..xl`); shadows 0/1/2/media; control heights 32/40/48 and
44 minimum target; icons 16/20/24 with 1.75 stroke (lucide-react, already a dependency); motion
100/150/240/360ms. Details in components.md and motion.md.
