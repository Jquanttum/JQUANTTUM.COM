# Cloudflare setup

Account and repository details (already created, do not repeat):

| Item | Value |
|---|---|
| Cloudflare login email | the account owner's email (do not publish it on the site) |
| Workers subdomain | `quanttum3` |
| Worker name | `jerry` |
| Address | https://jerry.quanttum3.workers.dev |
| Plan | Free |
| Repository | `Jquanttum/JQUANTTUM.COM` |
| Production branch | `main` |

`quanttum3` is the Workers subdomain. It is not the same as the account name, and it is not `quanttum` or `jquanttum`.

Dashboard labels change from time to time. If a label below differs from your screen, follow the closest match.

## Connect the repository

1. Log in at dash.cloudflare.com and open **Workers & Pages**.
2. Click **Create application** and choose to import a Git repository.
3. Connect GitHub. Under repository access choose **Only select repositories** and pick `JQUANTTUM.COM`.
4. Set:
   - Worker name: `jerry`
   - Production branch: `main`
   - Root directory: `/`
   - Build command: `npx astro build`
   - Deploy command: `npx wrangler deploy`
5. Save and deploy, and watch the build log.

## Why these settings work

The site is static Astro with no adapter. `wrangler.jsonc` names the Worker `jerry` and serves the `./dist` folder as static assets. The Worker name in that file must match the name in the dashboard, or the build warns or fails.

## Find the address

Open the Worker in **Workers & Pages**. Its page shows the public address. It should be `https://jerry.quanttum3.workers.dev`. If it differs, update `site` in `astro.config.mjs` and `siteUrl` in `src/data/profile.json`.

## Test the connection

1. Edit a line in `src/data/profile.json` and commit to `main`.
2. Open the Worker's **Deployments** (or **Builds**) tab. A new build should start within a minute or two.
3. When it succeeds, reload the site and confirm the edit.

## Troubleshooting

| Symptom | Likely cause and fix |
|---|---|
| Build fails with a name mismatch | `name` in `wrangler.jsonc` differs from the Worker name in the dashboard. Make them the same (`jerry`). |
| Build fails on Node | Add a Node version setting in the build settings or an `.nvmrc` file, then retry. |
| Dependency errors | Commit `package-lock.json` and make sure it matches `package.json`. |
| No build after a push | Check the Worker's **Settings**, Builds section: repository connected, branch `main`. |
| Old site still showing | The latest build failed. Read its log; the previous version stays live until a build succeeds. |
| Cannot see the repository | Re-open the GitHub app settings and grant access to `JQUANTTUM.COM`. |
