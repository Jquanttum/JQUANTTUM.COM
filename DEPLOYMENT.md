# Deployment

## Normal flow

1. Edit content in `/admin`, or edit files and push to `main`.
2. Cloudflare builds with `npx astro build` and deploys with `npx wrangler deploy`.
3. The live site updates when the build succeeds. A failed build leaves the previous version live.

Both `/admin` saves and Git pushes use this same path.

## Test locally before pushing code changes

```bash
npm install
npm run build      # must finish without errors
npm run preview    # optional: serve the build with Wrangler
```

Content-only edits made in `/admin` do not need this, but a bad edit (for example an invalid date in a journal article) can fail the build. If a build fails after an edit, check the log for the file name.

## Verify after a deployment

- The address loads over HTTPS.
- Home, About, Projects, one project page, Journal, Milestones, Research and Contact all load, and the nav works.
- `/robots.txt` and `/sitemap-index.xml` load.
- `/admin` loads and signs in.
- No errors in the browser console.
- Check on a phone as well as a computer.

## Common problems

| Problem | Fix |
|---|---|
| `/admin` says it cannot retrieve `config.yml` | `load_config_file: false` must be in the config in `src/pages/admin/index.astro`. |
| `/admin` sign-in is rejected | Token expired, not limited to this repository, or lacks Contents read and write. Create a new fine-grained token. |
| Saved edit does not appear | Wait for the build to finish and check the Deployments tab. |
| Build fails after editing a project | Check the `status` is one of: unverified, concept, planned, early-development, active-development, working-prototype, core-implementation, released, archived. |
| Journal article missing | Its `draft` field is still on. |
| Wrong address in sitemap or robots | `site` in `astro.config.mjs` is wrong. |

## Rolling back

Use the Deployments tab in Cloudflare to redeploy an earlier version, or revert the commit on GitHub. Reverting keeps Git and the live site in step, so prefer it.
