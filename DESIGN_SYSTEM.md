# Design system

The source of truth is `src/styles/global.css` (tokens) and the templates in `src/`. This file describes them.

## Colour

| Token | Hex | Use |
|---|---|---|
| ink | `#111210` | Page background |
| graphite | `#1B1C19` | Panels and placeholders |
| warm | `#E9E7DF` | Primary text |
| ash | `#96958D` | Secondary text |
| signal | `#C46A43` | Accent: status labels, hover, focus outline |
| olive | `#777D65` | Reserved; not used for text |
| rule | `#2C2D29` | Thin divider lines |

Measured contrast (WCAG ratios): warm on ink 15.17, ash on ink 6.24, ash on graphite 5.69, signal on ink 4.91. Two combinations fall below 4.5 for small text and must not be used that way: signal on graphite (4.48) and olive on ink (4.39).

Use one accent (signal) per view. Do not add gradients.

## Typography

| Role | Font | Use |
|---|---|---|
| Display | Instrument Serif 400 | Names, page and project titles |
| Body | IBM Plex Sans 400, 500 | Reading text |
| Mono | IBM Plex Mono 400 | Dates, status, labels (`.label` class) |

Fonts are self-hosted. Sizes used: homepage name 56px (mobile) and 84px (desktop); intro 18 to 20px; project titles 28 to 32px; section statements 34 to 44px; `.label` 12px uppercase with 0.06em tracking.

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

- Hover: text turns signal. No other motion.
- Focus: 2px signal outline with 3px offset on links and buttons.
- Reduced motion: all animation and transitions disabled.
- One `h1` per page, semantic landmarks (`header`, `nav`, `main`, `footer`).
- Touch targets: nav links have 12px vertical padding; footer links 8px.
- Aim: WCAG 2.2 AA. Automated checks pass; manual keyboard and screen reader checks are listed in `LAUNCH_CHECKLIST.md`.

## Rules

Do not repeat one visual pattern in every section. Every element needs a reason to exist. Excluded: gradients, glows, glassmorphism, bento grids, emoji, fake terminals, decorative icons, parallax, cursor effects, scroll-jacking.
