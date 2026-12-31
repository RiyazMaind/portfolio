# Design Style Guide

Liquid glass over a deep cobalt field. The idea comes from the cricket ball tracking project: in the hero, a glass lens follows the ball along its path, and visitors can move it with the slider.

## Color

Tokens live in `:root` in `app/globals.css`.

| Token | Value | Use |
| --- | --- | --- |
| `--ground` | `#030d26` | Page background, text on light buttons |
| `--cobalt` | `#0a3fd6` | The fluid forms in `FluidField.tsx` |
| `--sky` | `#9fd0ff` | Focus ring, drawings, bullet markers |
| `--ink` | `#f5f9ff` | Text, solid buttons |
| `--muted` | `#d3e0f6` | Secondary text |
| `--ball` | `#e23b2e` | The ball and matching marks in drawings. Never text or buttons |

## Typography

Red Hat Display for headings and Red Hat Text for everything else, loaded with `next/font/google`. Sizes come from the `--step-*` tokens. Labels are sentence case.

## Glass

- `.glass` is the frosted panel: tint, blur, inner highlights and a bright rim. Use it for groups that need separating, not for every block.
- `LiquidGlass` also refracts what is behind its rim, using an SVG displacement map as a `backdrop-filter`. Only Chromium supports this; Safari and Firefox show the frosted version.
- Raise `blur` on `LiquidGlass` when text sits on it.
- Never put `opacity`, `filter` or `transform` animation on a parent of a glass element. It stops the glass from seeing the page behind it.

## Motion

The background drifts slowly and the ball makes one pass on load. Everything else moves only when someone acts. `prefers-reduced-motion` turns all of it off, and `prefers-reduced-transparency` makes panels solid.
