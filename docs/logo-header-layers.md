# Logo Header Layer Contract

Static header/logo layering model for the Cherry Bomb wordmark.

## Visual intent

- The logo stays skewed so it extends beyond the header edges.
- Per-letter border strokes and the header border read as one continuous system.
- Per-letter inner strokes create padding between glyph fill and border stroke.

## Required z-stack

Highest to lowest paint order:

1. `logo svg glyph paths` (`z-5`)
2. `logo border inner` (`z-4`)
3. `header inner` (`z-3`)
4. `logo border` (`z-2`)
5. `header border` (`z-1`)

## Layer placement model

- All five layers render statically in `apps/site/src/components/Header.astro` using `apps/site/src/components/logo/ChaseCeeLogo.astro`.
- The `border` and `border-inner` overlay containers mirror the header's flex alignment and left padding so all three SVG layers align without JavaScript.

## Stroke width controls

File: `apps/site/src/components/logo/logo.css`

- `--logo-padding-stroke`: per-letter halo thickness.
- `--logo-border-stroke`: outer border thickness.
- Default relationship: `--logo-border-stroke: calc(var(--logo-padding-stroke) + 4 * var(--site-border-width))`.
- `stroke-linejoin: round` on both stroke layers.

## Skew + overflow requirements

- Keep `.logo-wordmark` skew active.
- Ensure logo stroke layers use `overflow: visible`.
- Keep logo anchor/container in header with overflow visible so protrusion is not clipped.
