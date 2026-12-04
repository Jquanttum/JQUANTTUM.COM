---
title: InspeQtor
summary: "An offline JPEG metadata and thumbnail inspector that compares a photo's embedded preview with the main image to show what may have been cropped."
status: working-prototype
tier: featured
stack: [Vanilla JavaScript, EXIF, XMP, SHA-256]
repo: https://github.com/Jquanttum/InspeQtor
order: 4
---
## Problem and motivation

Cameras embed a small preview of each photo. If someone crops the photo and the editor keeps the old preview, the preview still shows the original framing. The tool compares the two and shows what was cut. The repository's own title for it is Quanttum Photo Inspector.

## Technical approach

Vanilla JavaScript with no framework and no runtime dependencies. Open `index.html` in a browser. A content security policy blocks network access, and an end-to-end test checks that no requests are made.

## What it reports, per its README

- Thumbnail against main image: consistent, cropped (with the matching rectangle), partial or different, with orientation and letterbox bars handled.
- GPS data, device details, timestamps and traces of editing software.
- File structure: segment map, a quality estimate, trailing data and malformed segments.
- A printable A4 case report with hashes and optional masking of GPS and serial numbers, plus JSON export.

## Testing and validation

As reported in the README and not re-run for this page: parser tests 41 of 41, comparison tests 71 of 71, a randomised evaluation of 240 cases, 4,639 fuzz inputs with no crashes or hangs, and 3,834 cross-checks against exiftool, Pillow and piexif with no disagreements. The README adds that its test files were mostly produced by its own builder, so this shows correct parsing on those inputs, not on every camera. Real-camera files and maker notes are untested.

## Known limitations and forensic caveats

- Findings are leads, not verdicts. No flags does not mean a photo is unedited, and a flag can have an innocent cause.
- It is not validated forensic software and has no accreditation or error-rate study on real camera files.
- Thumbnail evidence exists only if the file has a thumbnail. Many editors and platforms regenerate or strip it.
- Small crops (under about 4 percent) and small retouching (under about 1 percent) are not detectable.
- Metadata can be forged or stripped. It does no pixel forensics such as error level analysis.
