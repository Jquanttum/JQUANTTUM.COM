# Homepage specification

File: `src/pages/index.astro`. This describes the page as built.

## Sections (in order)

1. **Header** (all pages): name link left, six nav links right.
2. **Identity hero**
   - Small mono line: "Also known as Jerry Dela"
   - H1: "Jerry Quanttum" (56px mobile, 84px desktop)
   - Intro: tagline and one sentence ("Technology innovator and forensic science student. I build software, and I study how evidence is made, preserved and read.")
   - Affiliation line in ash: Level 400 Forensic Science, University for Development Studies; Vice-President, FOSSAG-UDS
   - Portrait box (placeholder until a photo is supplied), caption "Fig. 1"
3. **01 / Selected projects**: one row per project, sorted by `order`. Each row: title (links to the project page), summary, status label. Status shows "Status to be verified" until set.
4. **02 / Now**: "Building" and "Learning" from `src/data/now.json` (placeholders until edited).
5. **03 / Contact**: statement and visible links from `links.json`. Links with an empty URL are hidden.
6. **Footer**: name, links, QUANTTUM mark.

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

Portrait; project statuses; Now text; LinkedIn and email links. See `LAUNCH_CHECKLIST.md`.
