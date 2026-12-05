---
title: Quanttum Downloader
summary: A media downloader built on yt-dlp and FFmpeg, with a Windows desktop app, a standalone Android app and a phone remote.
status: released
tier: featured
stack:
  - Python
  - PySide6
  - yt-dlp
  - FFmpeg
  - Android
repo: https://github.com/Jquanttum/QuanttumDownloader
demo: Jquanttum.github.io/QuanttumDownloader
order: 2
---

## Problem and motivation

Saving video or audio for offline use is often awkward on the sites that host it. This project aims to be a free, private alternative that works with everything yt-dlp supports.

## Technical approach

The Windows app is written in Python with a PySide6 interface on top of yt-dlp and FFmpeg. A separate native Android app works on its own. A phone remote, a web app served by the Windows program and opened from a QR code, lets other phones control the PC. The README says there are no accounts, no telemetry and no server.

[![Quanttum Downloader home screen with a link box, buttons for pasting and analysing, and a status line showing FFmpeg and yt-dlp ready. The screenshot is from version 0.3.0.](/projects/quanttum-downloader-home.webp)](https://github.com/Jquanttum/QuanttumDownloader)

## Features reported in the repository

- A saved queue with pause, resume, retry, reorder, scheduling and a speed limit.
- Playlists and channels, with video or audio output.
- Links that refresh when a stream address expires part-way, and recovery of partial downloads into playable files.
- Windows extras: subtitles, trimming, history, tray icon, themes and sign-in cookies.
- Android: share-in, background downloads, Wi-Fi-only mode, playlists and weekly yt-dlp updates.

## Releases

Windows 0.4.0 (installer and portable zip) and Android 0.2.3 are published on GitHub Releases under the MIT licence. The Windows installer is not code-signed, so Windows may show a SmartScreen warning.

## Testing and validation

The repository has an automated test runner (`python tests/run_all.py`). Results are not reported on this page.

## Known limitations

- Both apps are pre-1.0 versions.
- DRM-protected services are not supported.
- Site changes can break downloads until yt-dlp is updated.
- iPhone use depends on the phone remote through a Windows PC.
- Intended only for content the user has the right to download.
