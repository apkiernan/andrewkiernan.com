---
title: "Moviebout"
slug: "moviebout"
description: "A date-night movie picker that settles the what-should-we-watch stalemate with a 16-film bracket. SvelteKit and the TMDB API, styled as a boxing fight card."
featured: true
screenshots:
  - /projects/Moviebout-Lobby.png
  - /projects/Moviebout-Field.png
  - /projects/Moviebout-Matchup.png
order: 3
tags:
  - SvelteKit
  - TypeScript
  - TMDB API
  - PWA
  - Cloudflare
links:
  - label: Live Site
    url: https://moviebout.com
---

## Overview

Moviebout settles the "what should we watch?" stalemate with a bracket. Sixteen contenders enter, you vote head-to-head through four rounds, and the winner is what goes on the TV. It's the answer to a real problem in my house: two people scrolling a streaming grid for forty minutes and then going to bed.

## Key features

- **Curated lineups.** Nineteen pre-built cards, including Best of All Time, Romance, Horror, Sci-Fi, The Nineties, and Best of 2025, plus TV categories like Limited Series and TV Crime.
- **Random draw.** Pull 16 titles from a card, reshuffle the field until it looks good, then start the tournament.
- **Ticket matchups.** Each bout is two "ADMIT ONE" tickets with poster art, synopsis, and cast. Tap the one you'd rather watch.
- **Tiebreaker coin flip.** For the bouts where nobody will commit.
- **Live bracket.** Shows every round from the round of 16 through the final, with undo on any pick.
- **Custom cards.** Paste your own list of titles, one per line, and Moviebout looks each one up on TMDB.
- **Champion screen.** A "Now Showing" card with a share link and a where-to-stream lookup.

## Architecture

- **Frontend.** SvelteKit and TypeScript, installable as a PWA.
- **Data.** TMDB API for posters, synopses, cast, and streaming availability.
- **Hosting.** Static build behind Cloudflare.

## Design

The whole thing is styled as a boxing fight card, with condensed display type, a maroon-and-gold palette, dotted marquee borders, and perforated admission tickets. The bracket metaphor only works if the interface commits to it, so it does.
