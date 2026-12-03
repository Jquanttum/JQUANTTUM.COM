# Maintenance

## The admin token

`/admin` signs in with a GitHub fine-grained personal access token limited to `JQUANTTUM.COM` with Contents read and write.

- Tokens expire. When sign-in stops working, create a new token and paste it in.
- Store it in a password manager. Never put it in the repository or share it in chat.
- If it may have leaked, revoke it in GitHub straight away.

## Editing content

- Use `/admin`, or edit the files listed in `README.md`.
- Project status is a manual field. Change it only when you have evidence.
- Update the "Now" block only when something has really changed.
- Journal articles start as drafts. Switch Draft off to publish.

## Dependencies

Run these now and then (for example monthly) in the project folder:

```bash
npm outdated
npm audit
```

Update one package at a time, run `npm run build`, then push. Do not update everything at once. The editor package `@sveltia/cms` is pinned to an exact version on purpose. It releases very often, and it holds write access to the repository, so prefer a release that is at least two weeks old, and test `/admin` after any change.

Commit `package-lock.json` with every dependency change.

## Backups

Git is the backup. Every edit is a commit on GitHub. Do not delete the repository.

## Future changes

Do these only when needed:

- **Custom domain:** buy it, attach it to the Worker in Cloudflare, then change `site` in `astro.config.mjs` and `siteUrl` in `src/data/profile.json`. The sitemap and robots.txt follow `site` automatically.
- **Contact form:** needs server code and spam protection. Add it deliberately, not by default.
- **Analytics:** choose a privacy-friendly option and say so on the site.
- **Fonts and images:** fonts are self-hosted through `@fontsource` packages. Add images to `public/uploads` (or through `/admin`) and keep them small.
- **Search:** add when there is enough content to need it.

## Facts that must stay true

Never publish an invented qualification, award, date, employment, user count or testimonial. Keep project maturity labels honest.
