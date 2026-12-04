# Site architecture

## Routes

| Route | File | Content source |
|---|---|---|
| `/` | `src/pages/index.astro` | profile, projects, now, links |
| `/about` | `src/pages/about.astro` | `src/content/pages/about.md`, links |
| `/projects` | `src/pages/projects/index.astro` | projects collection |
| `/projects/<id>` | `src/pages/projects/[id].astro` | one project file; optional GitHub facts |
| `/journal` | `src/pages/journal/index.astro` | journal collection (non-drafts) |
| `/journal/<id>` | `src/pages/journal/[id].astro` | one article; Article schema |
| `/milestones` | `src/pages/milestones.astro` | milestones collection |
| `/research` | `src/pages/research.astro` | research collection |
| `/contact` | `src/pages/contact.astro` | links |
| `/admin` | `src/pages/admin/index.astro` | Sveltia CMS (noindex) |
| `/robots.txt` | `src/pages/robots.txt.ts` | built from `site` |
| `/sitemap-index.xml` | `@astrojs/sitemap` | excludes `/admin` |
| `/404` | `src/pages/404.astro` | |

Navigation is in `src/data/navigation.ts`: About, Projects, Journal, Milestones, Research, Contact.

## Content collections (`src/content.config.ts`)

| Collection | Required fields | Notes |
|---|---|---|
| projects | title, summary, status | `status`: unverified, concept, planned, early-development, active-development, working-prototype, core-implementation, released, archived. Optional `tier` (featured or secondary), `stack`, `repo`, `demo`, `order`. URLs typed without `https://` are corrected |
| pages | title | Currently only `about` |
| milestones | title, category | Optional `year`, `period`, `start` (YYYY-MM, for ordering), `current`. Undated and current shows "In progress"; undated otherwise shows "Date to be confirmed" |
| research | title, type, summary | `type`: interest, coursework, proposal, ongoing, completed, publication |
| journal | title, description, date | Optional `updated`, `category`, `tags`, `draft` |

A project file with a `repo` URL shows the repository link, main language and last push date, fetched from the public GitHub API at build time. If the request fails, the page builds without it.

Data files edited in `/admin`: `profile.json`, `links.json`, `now.json` in `src/data/`.

## Layout and metadata

`MainLayout.astro` provides, for every page: title, description, canonical URL, Open Graph and Twitter card tags, theme colour, the preview image `/og-image.png`, Person schema (with `sameAs` from visible links), and an optional page schema (Article for journal posts). Fonts are imported from `@fontsource` packages.

## Build and hosting

- Static output (`astro build` into `dist/`), no adapter.
- `wrangler.jsonc`: Worker name `jerry`, assets directory `./dist`.
- Cloudflare Workers Builds from `Jquanttum/JQUANTTUM.COM`, branch `main`.
- Address: https://jerry.quanttum3.workers.dev. `site` in `astro.config.mjs` and `siteUrl` in `profile.json` must be changed together if the address changes.

## Admin

Sveltia CMS runs in the browser at `/admin` with a GitHub fine-grained token. It reads and writes the files above directly in the repository on `main`. There is no server or database. Details and token handling are in `MAINTENANCE.md`.

## Constraints

No server logic, no database, no authentication on public pages, no third-party scripts, no external font requests.
