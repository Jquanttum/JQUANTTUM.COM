---
title: PDF Qonverter
summary: "An offline PDF editor, converter and file examiner that runs in the browser: redaction that removes the data, a hidden-content inspector and printable case reports."
status: working-prototype
tier: featured
stack: [JavaScript, pdf.js, pdf-lib, Python launcher]
repo: https://github.com/Jquanttum/PDFQonverter
demo: https://pdfqonverter.vercel.app
order: 3
---
## Problem and motivation

Many PDF tools cover text instead of deleting it, and viewers hide what a file still contains. This tool aims to remove redacted data for real, to show what is hidden inside a PDF or Office file, and to avoid leaking photo metadata during conversion.

## Technical approach

It is plain static JavaScript with no build step and two vendored libraries (pdf.js and pdf-lib). A small local Python server is needed only so the browser can start the PDF worker. Per its README, nothing is uploaded, because every operation runs inside the browser.

![PDF Qonverter inspect panel for a sample invoice, showing its SHA-256 hash and a finding that the file contains two saved revisions.](/projects/pdf-qonverter-inspect.webp)

## What it does, per its README

- **Redaction:** pages with a redaction box are re-rendered as pictures with the boxes burned in. After saving, the app re-opens its own output and refuses to download if any redacted text can still be found.
- **Inspect:** finds earlier revisions kept inside a PDF, compares them, records a SHA-256 for the file and each revision, and flags metadata inconsistencies and data after the final end-of-file marker.
- **Signature check:** reports what a signature covers and whether anything was added after signing. It does not check certificate trust or revocation.
- **Office files:** reads `.docx`, `.xlsx` and `.pptx` and reports tracked changes, deleted text, hidden sheets, comments and paths from someone's computer.
- **Case report:** a printable page with hashes, findings and a session log.
- **Conversion:** ten conversions between PDF, images, Word, Excel, CSV and text.

## Testing and validation

According to its README it has Node test suites with hundreds of checks and about 250 browser checks, and the Node suites run on every push through GitHub Actions. These numbers are as reported in the repository. They were not re-run for this page.

## Known limitations and forensic caveats

- A finding is a prompt for a closer look, not a verdict. Multiple revisions are normal for signed or form-filled files.
- A hash records the file as examined. It does not prove the file is authentic.
- It is a prototype that has not been validated as forensic software, and its own report says so.
- It cannot edit existing page text, open password-protected PDFs or run OCR. Word conversions are text-level, and the Chrome translator was not exercised in automated tests.
- Tested in Chromium, and not yet on a physical phone.
