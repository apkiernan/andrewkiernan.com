---
title: "The Kiernan Wedding Website"
slug: "wedding-website"
description: "My own wedding site: a Go and Templ static build with an RSVP flow and a private admin dashboard for tracking responses, deployed to AWS via Terraform."
featured: true
screenshots:
  - /projects/wedding-cover.png
  - /projects/Wedding-Home.png
  - /projects/Wedding-Admin.png
order: 1
tags:
  - Go
  - Templ
  - Tailwind CSS
  - AWS Lambda
  - Terraform
  - S3/CloudFront
links:
  - label: Live Site
    url: https://thekiernanwedding.com
---

## Overview

I built my own wedding website. The site serves as a central hub for guests to learn about the wedding details, view photos, meet the wedding party, and find venue information.

## Key Features

- **Photo Gallery**: Responsive masonry gallery showcasing engagement photos with optimized image loading
- **Venue Information**: Details about the ceremony and reception locations
- **Wedding Party**: Profiles and photos of bridesmaids and groomsmen
- **RSVP + Admin Portal**: Guests RSVP and select meals on the public site; Molly and I manage responses, track head counts, and export guest lists from a private admin dashboard
- **Static Site Generation**: Pre-rendered HTML for blazing-fast page loads
- **Performance Optimized**: Lighthouse CI integration with 90+ scores across all metrics
- **Responsive Images**: Modern format support (AVIF/WebP) with automatic fallbacks

## Technical Highlights

- **Go + Templ**: Server-side templating with type-safe components
- **Tailwind CSS**: Utility-first styling with custom design system
- **AWS Infrastructure**: Lambda + S3 + CloudFront deployment via Terraform
- **Hybrid Architecture**: Static site generation with optional API routes
- **Modern Image Pipeline**: Automated responsive image generation and optimization
- **Hot Reload Development**: Fast iteration with Air for Go and Tailwind watch mode

## Architecture

The site uses a hybrid approach that combines static site generation with serverless capabilities:

- Static HTML pages generated at build time and served from S3/CloudFront
- Optional API routes handled by AWS Lambda for dynamic features
- Terraform-managed infrastructure for reproducible deployments
- Automated cache invalidation for instant content updates
