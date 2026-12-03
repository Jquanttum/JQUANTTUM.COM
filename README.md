# JQUANTTUM.COM

Personal website of Jerry Quanttum (also known as Jerry Dela). Static site built with Astro, TypeScript and Tailwind CSS, hosted on Cloudflare Workers.

- Live address: https://jerry.quanttum3.workers.dev
- Repository: https://github.com/Jquanttum/JQUANTTUM.COM
- Worker name: `jerry` (must match `name` in `wrangler.jsonc`)

## Commands

```bash
npm install        # first time, and after dependency changes
npm run dev        # local server at http://localhost:4321 (Ctrl+C to stop)
npm run build      # production build into dist/
npm run preview    # build, then serve with Wrangler
```

If `npm run build` fails, nothing deploys. Read the error, fix it, and build again before pushing.

## Where things live

| What | Where |
|---|---|
| Name, tagline, affiliation | `src/data/profile.json` |
| Links (GitHub, LinkedIn, email) | `src/data/links.json` (empty URL = hidden) |
| Homepage "Now" block | `src/data/now.json` |
| About page text | `src/content/pages/about.md` |
| Projects (status, repo link, case study) | `src/content/projects/*.md` |
| Milestones | `src/content/milestones/*.md` |
| Research | `src/content/research/*.md` |
| Journal articles | `src/content/journal/*.md` |
| Colours and fonts | `src/styles/global.css` |
| Page templates | `src/pages/`, `src/layouts/`, `src/components/` |
| Editor (admin) | `src/pages/admin/index.astro`, served at `/admin` |

All content can be edited at `/admin` or directly in these files. Saving in `/admin` commits to `main`, and Cloudflare rebuilds.

## Content rules

Accuracy comes before appearance. Do not publish a qualification, award, date, role or project status you cannot confirm. Project `status` is set by hand. Research entries must say what they are (interest, coursework, proposal, ongoing, completed, publication).

## Documents

- `MASTER_BRIEF.md`: vision, rules, and where the build differs from the original brief
- `DESIGN_SYSTEM.md`, `ART_DIRECTION.md`: colours, type, layout, imagery
- `HOMEPAGE_SPEC.md`, `SITE_ARCHITECTURE.md`: pages, content collections, structure
- `CONTENT_PLAN.md`: what is confirmed and what is still needed
- `CLOUDFLARE_SETUP.md`: connecting this repo to Cloudflare
- `DEPLOYMENT.md`: build, deploy and troubleshooting
- `LAUNCH_CHECKLIST.md`: what to verify before calling the site launched
- `MAINTENANCE.md`: tokens, updates and future changes
