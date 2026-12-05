# Master brief

Summary of the project vision and requirements. The original long brief was the starting point; where the build departs from it, this file says so.

## Purpose

The official personal website of Jerry Quanttum. It is a long-term professional record, not a template portfolio. It serves as:

1. A professional identity page
2. A technology project portfolio
3. A forensic science and research profile
4. A biography and career record
5. A publishing platform for articles and notes
6. An archive of verified milestones
7. A hub linking professional profiles

The person comes first. The QUANTTUM brand appears only as a small footer mark and on project pages.

## Positioning

Technology innovator and forensic science student. Wording must stay within what the evidence supports. Do not describe the owner as a senior engineer, established scientist, AI researcher or industry expert unless that becomes true and provable.

Tone: confident but not boastful, ambitious but not exaggerated, professional without sounding artificial.

## Audiences

Employers and recruiters, technology professionals, academic and scientific communities, collaborators, and general visitors. One site serves all of them.

## Hard rules (evidence policy)

1. Never invent a qualification, certification, award, employment, publication, testimonial, user count or statistic.
2. Never claim an unfinished feature works.
3. Never present coursework or a proposal as completed or peer-reviewed research.
4. Participation is not selection, qualification or winning.
5. Never publish private information (including the Cloudflare login email) without approval.
6. Where information is missing, use a clearly marked placeholder.

## Technical direction

Astro (static), TypeScript, Tailwind CSS v4 with custom tokens, Markdown content in Git, GitHub, Cloudflare Workers (Free plan). No database, no server code, no authentication on the public site.

## Decisions that differ from the original brief

| Topic | Original brief | As built | Reason |
|---|---|---|---|
| Public name | Jerry Dela, known as Jerry Quanttum | Jerry Quanttum as masthead; legal name only on the About page and in structured data | Owner direction, updated 2026-12-04 |
| FOSSAG-UDS role | not specified | Vice-President | Owner's correction |
| Repository | `jerry-quanttum-website` | `Jquanttum/JQUANTTUM.COM` | Owner created this repo |
| Fonts | Google-hosted style | Self-hosted via `@fontsource` | Speed and visitor privacy |
| Admin | Later (CMS) | `/admin` built in the first release (Sveltia CMS, GitHub token sign-in) | Owner needs to edit without code |
| Starter command | `npm create cloudflare@latest` | Hand-built static Astro scaffold with `wrangler.jsonc` | Verified against current docs; no adapter needed for static output |
| Projects | Concepts, prototypes, implemented | All `unverified` except ForensiQs (`concept`) | Maturity not yet confirmed |

## Status

See `LAUNCH_CHECKLIST.md` for what is done and what is open. Setup and deployment are in `CLOUDFLARE_SETUP.md` and `DEPLOYMENT.md`.

## Out of scope for now

Custom domain, contact form, analytics, search, extra languages, media section. These are documented as future options in `MAINTENANCE.md`.

## Decisions of 2026-12-04 (owner's direction)

- **Identity:** the public name is Jerry Quanttum. The legal name, Jerry Dela, stays only in the background (a note on the About page and the structured data) so the brand leads. The footer line was removed on 2026-12-04.
- **Headline:** "Technology Innovator · Software Developer · Forensic Science Student", used exactly.
- **Palette:** charcoal and teal: `#101319` background, `#191F28` surface, `#E9EDF2` text, `#AAB4C3` secondary, `#65D6C0` accent. The earlier warm palette with an orange accent is retired.
- **Portrait:** replaced by the JQ. monogram. No generated portrait.
- **Projects:** five featured (Quanttum AI, Quanttum Downloader, PDF Qonverter, InspeQtor, downlinQ). Secondary: PDF2LLM, Pocket Arcade, QlassIN (details pending), ForensiQs (concept). QATTEND 2.0 is replaced by QlassIN. Q-CHESS is dropped until its repository has real content.
- **Maturity labels:** Concept, Planned, Early development, Active development, Working prototype, Core implementation, Released, Archived. "Status to be verified" is shown when a label has not been set.
- **Admin:** `/admin` keeps saving directly to `main`. Because a bad edit then goes live or breaks the build, the site code tolerates common typos (missing `https://` or `mailto:`).
- **Contact:** public email jquanttum@gmail.com.

## Decisions of 2026-12-05 (owner's direction)

- **Quanttum AI is paused** until the owner has more time. It is not the current focus and is not described as active. Its record and maturity label (working prototype) are unchanged, and it is not marked abandoned.
- **Research:** the blood, urine and oral fluid drug-detection topic is coursework. One topic was removed from the site at the owner's direction. Digital evidence examination and AI in forensic science remain interests.
- **Google Search Console** ownership verification is complete. The verification file stays untouched.
