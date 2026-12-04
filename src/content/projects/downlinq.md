---
title: downlinQ
summary: "A tool that unwraps complicated document links to the real address, verifies it safely and helps download the file."
status: core-implementation
tier: featured
stack: [TypeScript, React, Vite, Django REST Framework, Python, IndexedDB, PWA]
repo: https://github.com/Jquanttum/downlinQ
demo: https://downlinq.vercel.app
order: 5
---
## Problem and motivation

Document links are often wrapped in browser reader extensions, encoded or nested. This tool finds the real address, checks it and only then offers a download. It does not bypass logins or publisher access controls.

## Technical approach

A pure TypeScript resolver extracts and ranks candidate addresses in the browser. A Django REST Framework backend verifies the address (HEAD request, then a Range request, then a file-signature check) and streams the download only after verification. The React and Vite frontend adds batch mode, history in IndexedDB and a progressive web app shell.

## Security measures reported in the README

Only http and https on a short list of ports, no credentials in URLs, blocks for private, loopback, link-local and cloud-metadata addresses, every redirect re-checked, DNS rebinding defended by connecting to the validated address, a 200 MB size cap and per-IP rate limiting.

## Testing and validation

As reported in the README: 12 resolver tests, 51 backend tests and 30 frontend tests passing. Browser end-to-end tests are written but have not been run, and the README lists that phase as not started. Backend tests use faked network responses, so no live publisher traffic has been tested.

## Known limitations

- Paywalled links resolve but are expected to report that authentication is required.
- The rate limiter keeps counts per worker and would need a shared cache in production.
- A hosted copy of the frontend is linked as the live demo. Whether the verification backend is deployed alongside it, and whether the full flow works there, has not been verified.

## Current state

Phases 1 to 3b of its roadmap are complete. Playwright tests, documentation and deployment configuration remain.
