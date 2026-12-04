# Design system

The source of truth is `src/styles/global.css` (tokens) and the templates in `src/`. This file describes them.

## Colour

| Token | Hex | Use |
|---|---|---|
| ink | `#101319` | Page background |
| graphite | `#191F28` | Surface: panels and the monogram tile |
| warm | `#E9EDF2` | Primary text |
| ash | `#AAB4C3` | Secondary text |
| accent | `#65D6C0` | Teal accent: status labels, buttons, hover, focus outline |
| rule | `#2A3240` | Thin divider lines (decorative) |

Measured contrast (WCAG ratios): warm on ink 15.82, ash on ink 8.88, ash on graphite 7.91, teal on ink 10.57, teal on graphite 9.41, ink on teal 10.57. All pass AA for normal text. The divider colour is decorative and is not used for text.

Teal is an accent, not a background colour. Use it sparingly. No gradients.

## Typography

| Role | Font | Use |
|---|---|---|
| Display | Instrument Serif 400 | Names, page and project titles |
| Body | IBM Plex Sans 400, 500 | Reading text |
| Mono | IBM Plex Mono 400 | Dates, status, labels (`.label` class) |

Fonts are self-hosted. The monogram "JQ." is a small SVG component (`Monogram.astro`) with a teal full stop. Sizes used: homepage name 56px (mobile) and 84px (desktop); intro 18 to 20px; project titles 28 to 32px; section statements 34 to 44px; `.label` 12px uppercase with 0.06em tracking.

## Layout

- Maximum width 1280px, side padding 20px (mobile) and 64px (from the `md` breakpoint, 768px).
- Two-column editorial grids: hero 7fr / 4fr; sections 3fr (label) / 8fr (content).
- Sections separated by 1px `rule` lines. No cards, no shadows.
- Reading text capped near 62 characters.
- Mobile first: a single column, collapsing to the grids above on wider screens.

## Components

| Component | File | Notes |
|---|---|---|
| Header | `src/components/Header.astro` | Name left, six links right; links wrap on narrow screens |
| Footer | `src/components/Footer.astro` | Name, visible links, QUANTTUM mark |
| Project row | `index.astro`, `projects/index.astro` | Serif title, ash summary, signal status label |
| Section label | `.label` class | Numbered on the homepage ("01 / Selected projects") |
| Prose | `.prose-lite` class | Markdown body styling |
| Skip link | `MainLayout.astro` | First focusable element |

## Interaction and accessibility

- Hover: text turns teal. No other motion.
- Focus: 2px accent (teal) outline with 3px offset on links and buttons.
- Reduced motion: all animation and transitions disabled.
- One `h1` per page, semantic landmarks (`header`, `nav`, `main`, `footer`).
- Touch targets: nav links have 12px vertical padding; footer links 8px.
- Aim: WCAG 2.2 AA. Automated checks pass; manual keyboard and screen reader checks are listed in `LAUNCH_CHECKLIST.md`.

## Rules

Do not repeat one visual pattern in every section. Every element needs a reason to exist. Excluded: gradients, glows, glassmorphism, bento grids, emoji, fake terminals, decorative icons, parallax, cursor effects, scroll-jacking.
