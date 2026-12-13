# Design language — "MONARCH"

The interface is a cinematic product with System-HUD moments. The point of the
reboot was to stop looking like a game menu and start looking like a game menu
designed by someone good.

## Five rules the surfaces follow

1. **Darkness is layered, not flat.** Ink → smoke → glass → light. Nothing is
   `#000`; panels sit on a near-black field with a faint grid and grain.
2. **Light comes from above.** Every surface carries a 1px top highlight
   (`.panel`, `.mock-timer`, `.status-window`, primary buttons).
3. **Hairlines are cool and quiet.** Divider and border colour comes from
   `--hairline` / `--hairline-strong`, never from a saturated accent.
4. **Cyan is light, not paint.** It glows on edges, numerals and focus states;
   it does not fill large areas.
5. **Gold is the Monarch accent.** Reserved for peak states (S-Rank, the first
   hunter, the closing CTA) so it still means something when it appears.

## Type

| Role | Face | Notes |
| --- | --- | --- |
| Big headlines | Geist (sans) | `.display-hero`, -0.038em tracking, `.text-sheen` gradient |
| Page titles in the app | Geist | `h1.font-hud` / `.hero-title` are remapped in CSS |
| Card titles | Geist | `PanelHeader` — 0.92rem, medium, tight tracking |
| Numbers, IDs, labels | Geist Mono | `.numeric`, `.hud-label` |
| Rank letters only | Rajdhani | `.font-hud` on badges and numerals |

The condensed game face (Rajdhani) no longer sets sentences. That single move is
what stopped the product reading as a template.

## Surfaces

- `.panel` — the default glass card, 16px radius, lit top edge, deep shadow.
- `.panel-quiet` — secondary furniture; lower contrast, no brackets by default.
- `.panel-glow` — focal card; 1px cyan→violet gradient rim.
- `.status-window` — the hero and auth centrepiece. Window chrome bar, slow light
  sweep, strong outer glow. Use **once per screen**.
- `.panel-frame > .frame-bar` — reusable System title bar if a page needs chrome.

## Atmosphere

- `.system-backdrop` (root layout) — key light top, violet bloom right, grid
  masked to the top, vignette and grain. Do not add more background layers.
- `.hero-keylight` — one per hero.
- `.gate` — the portal ring. It must be larger than the focal card's bounding box
  or it reads as two stray arcs; keep it under 0.35 opacity.

## Motion

Slow and few: `rise` on entry, `breathe` on ambient light, `shimmer` only inside
progress fills, `scan` only inside `.status-window`. Everything is disabled under
`prefers-reduced-motion`.

## Checklist for a new page

- [ ] One focal surface (`panel-glow` or `status-window`), the rest quiet.
- [ ] Heading uses `.section-eyebrow` + `.section-title` (public) or
      `PanelHeader` (in-app).
- [ ] No sentence set in `.font-hud`.
- [ ] At most one gold accent.
- [ ] No micro-label below 9.6px; body copy at `text-muted` or brighter.
