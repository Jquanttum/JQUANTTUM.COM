---
title: Quanttum AI
summary: An offline-first personal AI assistant for Windows, built around local memory, file search and permission-controlled actions, with an optional local language model.
status: working-prototype
tier: secondary
stack:
  - Python
  - CustomTkinter
  - SQLite FTS5
  - Ollama
  - Vosk
repo: https://github.com/Jquanttum/Quanttum-AI
demo: ''
order: 1
---

## Problem and motivation

Most assistants depend on the cloud. The design goals stated in the repository are to work offline, keep data on the user's own PC, and only perform actions the user has explicitly allowed.

## Technical approach

- Messages become structured intent objects and are dispatched to small handlers.
- Long-term memory lives in SQLite with FTS5 full-text search (stemming, BM25). Tasks are stored apart from facts, and a replaced fact stays in history.
- An optional local language model runs through Ollama. The client only talks to the local machine, and the model can only produce text. It cannot open applications, change files or run commands.
- An Action Engine performs only fixed, named actions at three permission levels. Every request, refusal and result goes to an append-only audit log, and database triggers reject edits or deletes of that log.
- Offline voice input uses Vosk and is off by default. Spoken replies use the Windows voice.
- A background file-name index answers searches in milliseconds, within folders the user has allowed.

## Features reported in the repository

Chat interface, conversation persistence, memory and recall, task tracking, folder creation with undo, approved-application launching, allowed-folder management, capability profiles chosen from RAM and CPU threads, and database upgrades with automatic backups.

## Testing and validation

The repository includes a unit-test suite and instructions for running it. Results are not reported on this page.

## Known limitations

- It is a first foundation, not a finished assistant. The README says so directly.
- Windows 10 and Python 3.13 are required.
- There are no reminders or alerts yet.
- The local model needs separate setup, and speed depends on the hardware.

## Current state

Version 0.6.0 according to the README. Development is paused for now, until I have more time to work on it. The project and its repository remain as they are.
