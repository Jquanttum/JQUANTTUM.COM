# Homepage specification

File: `src/pages/index.astro`. This describes the page as built.

## Sections (in order)

1. **Header** (all pages): name link left, six nav links right.
2. **Identity hero**
   - H1: "Jerry Quanttum" (56px mobile, 84px desktop)
   - Headline in mono: "Technology Innovator · Software Developer · Forensic Science Student"
   - Intro paragraph and affiliation line (from `profile.json`)
   - Actions: "Explore Projects" (primary, teal outline) and "About Me"
   - JQ. monogram on the right (200px desktop, 96px mobile)
3. **01 / Featured work**: the featured projects, sorted by `order`, each with technologies and a status label. Each row: title (links to the project page), summary, status label. Status shows "Status to be verified" until set.
4. **02 / Now**: "Building", "Learning" and "Focus" from `src/data/now.json`, with its last-updated date.
5. **03 / About** (affiliation and a link to the About page)
6. **04 / Contact**: statement and visible links from `links.json`. Links with an empty URL are hidden.
7. **Footer**: name, links and the QUANTTUM mark. No legal-name line.

## Layout

- Desktop (from 768px): hero as 7fr / 4fr columns; other sections as 3fr label / 8fr content.
- Mobile: single column; portrait box 220px tall; nav links wrap onto a second line.

## Interaction

Hover colour change on links, visible focus outlines, skip link. No animation.

## Content sources

| Block | Source |
|---|---|
| Name, tagline, intro, affiliation | `src/data/profile.json` |
| Projects | `src/content/projects/*.md` |
| Now | `src/data/now.json` |
| Links | `src/data/links.json` |

## Not on the homepage yet

The original brief also listed selected milestones, recent writing and research interests. They are not built. Add them only once there is real content: no empty sections, and no filler. A Journal teaser should appear only after the first published article.

## Placeholders to replace

Project statuses for Pocket Arcade and QlassIN; Now text; LinkedIn and email links. See `LAUNCH_CHECKLIST.md`.
