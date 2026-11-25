---
title: 'ComicStack'
slug: 'comic-stack'
description: 'A self-hosted comic reader for local CBR/CBZ libraries, built in Rust after Kavita proved too slow for my collection. Ships as a single Docker container.'
screenshots:
  - /projects/ComicStack-Library.png
  - /projects/ComicStack-Reader.png
  - /projects/ComicStack-Reader-Spread.png
order: 4
tags:
  - Rust
  - SvelteKit
  - SQLite
  - Docker
links: []
---

## Overview

ComicStack is a self-hosted comic reader for local CBR/CBZ libraries. I built it because Kavita wasn't quite working for me, and I wanted to give it a shot to build my own. It runs as a single Docker container with no cloud dependencies. Mount your comics directory and go.

## Key features

- **Series library.** Browse the collection grouped by series, with cover thumbnails and a "continue reading" shelf.
- **Two reading modes.** Read one page at a time or as a two-page spread, and switch per issue.
- **Progress tracking.** ComicStack saves your place in each issue between sessions.
- **Self-hosted.** One Docker image, no external services or accounts.

## Architecture

- **Backend.** Rust API with SQLite for metadata and reading progress.
- **Frontend.** SvelteKit web app.
- **Deployment.** Both ship in one Docker container.

## Status

Personal and local-only for now. It started as a Rust learning exercise and turned into a vibe-coded Sunday afternoon project when the momentum was too good to stop. The repo isn't public yet, but the standalone packaging is ready whenever I decide to ship it.
