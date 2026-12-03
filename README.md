# JQUANTTUM.COM

Personal website of Jerry Quanttum (Jerry Dela). Astro (static) + TypeScript + Tailwind CSS, hosted on Cloudflare Workers.

- Worker name: `jerry` -> https://jerry.quanttum3.workers.dev (live only after the first successful deploy)
- Status: Phase 2 scaffold. Homepage only; other pages are not built yet.

## Develop

```bash
npm install
npm run dev        # local server, http://localhost:4321
npm run build      # production build into dist/
npm run preview    # build, then serve with Wrangler
```

## Deploy (Cloudflare Workers Builds, connected to this repo)

- Production branch: `main`
- Build command: `npx astro build`
- Deploy command: `npx wrangler deploy`

## Where things live

- `src/data/social-links.ts`: every link on the site (add LinkedIn, email here)
- `src/data/profile.ts`: name, tagline, affiliation
- `src/content/projects/*.md`: one file per project; `status` is set by hand
- `src/styles/global.css`: design tokens (colours, fonts)
