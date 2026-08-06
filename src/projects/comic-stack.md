---
title: "ComicStack"
slug: "comic-stack"
description: "A self-hosted comic reader for local CBR/CBZ libraries, built in Rust after Kavita proved too slow for my collection. Ships as a single Docker container."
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

ComicStack is a self-hosted comic reader for local CBR/CBZ libraries — a faster alternative to Kavita, which I found too sluggish for my library. It runs as a single Docker container with no cloud dependencies: mount your comics directory and go.

## Key Features

- **Series library**: Browse your collection grouped by series with cover thumbnails and a "continue reading" shelf
- **Dual reading modes**: Single-page or two-page spread, toggle per issue
- **Progress tracking**: Pick up where you left off across sessions
- **Self-hosted**: One Docker image, no external services or accounts

## Architecture

- **Backend**: Rust API with SQLite for metadata and progress
- **Frontend**: SvelteKit web app
- **Deployment**: Packaged as a single Docker container

## Status

Personal and local-only for now — originally started as a Rust learning exercise and turned into a vibe-coded Sunday afternoon project when the momentum was too good to stop. The repo isn't public yet, but the standalone-app packaging is in place whenever I decide to ship it.
