---
title: "DeckTutor"
slug: "decktutor"
description: "A Magic: The Gathering collection and deck tracker for web, iOS, and Android, with a free tier and a Pro subscription. Every deck reserves cards from your collection, so you can see which copies are free, which are double-booked, and what's left to buy."
featured: true
screenshots:
  - /projects/DeckTutor-Collection.jpg
  - /projects/DeckTutor-Deck.jpg
  - /projects/DeckTutor-NextBuy.jpg
order: 1
tags:
  - Go
  - PostgreSQL
  - SvelteKit
  - React Native
  - Expo
  - Computer Vision
links:
  - label: Live Site
    url: https://decktutor.app
---

## Overview

DeckTutor tracks a Magic: The Gathering collection against every deck built from it. Commander players own fewer staples than they have decks, and I got tired of working out by hand which Sol Ring lived in which deck. In DeckTutor a deck reserves copies from your collection, so every card you own is free, spoken for, or promised to two decks at once.

An earlier version leaned on an LLM. It had a chat assistant, an AI deck builder and AI upgrade suggestions. I cut all three before launch so the product can make a plain claim. It has no generative AI, and it sends no user data to an AI service. The recommendation features that survived are SQL and Go.

## Key features

- *Allocation.* Each active deck reserves copies from the collection. Filter to available, fully allocated or over-allocated to find the cards two decks are both counting on.
- *Shopping lists.* A deck's shopping list holds only the cards you don't own. Mark cards as bought, send them to the wishlist, or export a CSV for the game store.
- *Next Buy.* Ranks every card your decks still need after counting what you own, and puts the cards that finish a deck first.
- *Set reports.* When a set releases, each new card is matched against your decks by role, such as removal, protection or board wipes.
- *Ban alerts.* Legality changes are scoped to each deck's format and flagged when one breaks a list you play.
- *Commander brackets.* The deck page estimates a bracket from Game Changers, mass land denial, extra turns and two-card combos, then lists the cards behind the number.
- *Card scanner.* The mobile app reads cards from the live camera feed. A native frame-processor plugin finds the card's outline and straightens it, then a 256-bit perceptual hash matches it against roughly 108,000 printings. OCR on the collector line settles printings that share the same art.
- *Free and Pro.* Collection, decks, allocation, shopping lists and export are free. A Pro subscription adds Next Buy, set reports, alerts and price history.

## Architecture

- *API.* Go with Echo and sqlc on PostgreSQL and pgvector. One weekly Scryfall bulk sync feeds everything derived from card data, which covers price history, embeddings, image hashes, alerts and set reports.
- *Web.* SvelteKit 3 and Svelte 5 with Tailwind 4, deployed to Netlify.
- *Mobile.* React Native and Expo for iOS and Android. Card detection runs in Swift and Kotlin inside a Vision Camera frame processor.
- *Shared.* A TypeScript package holds the API client, with types generated from the Go structs so the three codebases can't drift.
- *Payments.* RevenueCat on web and mobile. The API takes entitlements from webhooks and never trusts a client's claim to be Pro.

## Status

Feature-complete and pre-launch. The production site is up ahead of the launch. iOS follows once App Store review clears, then Android. Next for the scanner is moving recognition onto the device, so cataloguing a box of cards in a basement with no signal still works.
