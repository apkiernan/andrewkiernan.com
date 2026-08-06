---
title: "DeckTutor"
slug: "decktutor"
description: "A Magic: The Gathering platform that unifies collection tracking and deck building, with a chat-based AI deck assistant and a live-frame mobile card scanner."
featured: true
screenshots:
  - /projects/DeckTutor-Home.png
  - /projects/DeckTutor-Collection.png
  - /projects/DeckTutor-Deck.png
order: 2
tags:
  - Go
  - PostgreSQL
  - SvelteKit
  - React Native
  - Expo
  - OCR
links:
  - label: Live Site
    url: https://decktutor.app
---

## Overview

DeckTutor unifies Magic: The Gathering collection tracking and deck building into a single platform. The workflow I wanted — "I like this decklist, what do I already own, and what's the cheapest way to finish it?" — was scattered across spreadsheets, deckbuilders, and shoebox inventory. DeckTutor closes that loop and layers an AI agent on top to build and upgrade decks using what's already in your collection.

## Key Features

- **Collection tracking**: Card-level inventory with set, language, condition, and foil tracking
- **Deck comparison**: Paste any decklist and see ownership coverage plus the cheapest path to completing it
- **AI deck assistant**: Chat-based agent that suggests upgrades, proposes budget swaps, or builds decks from scratch using what you already own
- **Mobile card scanner**: Live-frame OCR on iOS and Android to add cards to your collection by pointing your camera at them

## Architecture

- **API**: Go service backed by PostgreSQL
- **Web**: SvelteKit app for collection and deck management
- **Mobile**: React Native + Expo app focused on scanning and on-the-go browsing

## Status

Landing page is live at [decktutor.app](https://decktutor.app) with a coming-soon signup. The core platform runs in production for my own use while I iterate on the AI agent and finish the mobile scanner — public launch is next.
