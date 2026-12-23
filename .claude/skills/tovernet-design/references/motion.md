# Motion

Principle (Carbon, Fluent, Apple agree): motion exists to give feedback or explain a change of
state. If a visitor would notice the motion for its own sake, remove it.

| Token | ms | Use |
|---|---|---|
| `--tn-duration-instant` | 100 | press, toggle, checkbox |
| `--tn-duration-fast` | 150 | hover colour/border, link underline |
| `--tn-duration-base` | 240 | dropdowns, accordions, menu sheet, tab panel fade |
| `--tn-duration-slow` | 360 | dialogs, drawers — the maximum anywhere |

Easing: `--tn-ease-standard` cubic-bezier(0.2,0,0.2,1) for elements that stay visible;
`--tn-ease-enter` (0,0,0.2,1) for things appearing; `--tn-ease-exit` (0.4,0,1,1) for things leaving.

## Allowed
Colour/background/border transitions; opacity fades; transforms ≤ 8px or rotate for chevrons;
height/opacity for disclosure; skeleton shimmer ≤ 1.5s cycle (static under reduced motion).

## Not allowed
Scroll-triggered reveals; parallax; autoplaying carousels, tickers or marquee; animated
gradients, glows or particles; typing effects; animated counters; page-load hero animations;
cursor-follow effects; animating layout properties on scroll.

## Reduced motion
`prefers-reduced-motion: reduce` sets all durations to 0 (tokens do this). Components must not rely
on `transitionend` to complete logic. Any video or demo recording is paused by default with
visible controls.
