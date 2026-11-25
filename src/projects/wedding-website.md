---
title: "The Kiernan Wedding Website"
slug: "wedding-website"
description: "My own wedding site. A Go and Templ static build with an RSVP flow and a private admin dashboard for tracking responses, deployed to AWS with Terraform."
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

I built the website for my own wedding. Guests use it to RSVP, look at photos, meet the wedding party, and find the venue.

## Key features

- **Photo gallery.** A responsive masonry gallery of our engagement photos.
- **Venue information.** Details on the ceremony and reception locations.
- **Wedding party.** Profiles and photos of the bridesmaids and groomsmen.
- **RSVP and admin portal.** Guests RSVP and pick meals on the public site. Molly and I manage responses, track head counts, and export guest lists from a private admin dashboard.
- **Responsive images.** Photos are served as AVIF or WebP, with a fallback for older browsers.
- **Performance.** Lighthouse CI checks the site, which scores 90+ in every category.

## Architecture

- **Templating.** Go with Templ. Templ components compile to Go, so the compiler type-checks them.
- **Styling.** Tailwind CSS with a custom theme.
- **Hosting.** The build generates static HTML, served from S3 and CloudFront. AWS Lambda handles the API routes.
- **Infrastructure.** Terraform manages the AWS resources. Deploys invalidate the CloudFront cache, so content updates show up right away.
- **Images.** The build generates the responsive image sizes and formats.
- **Local development.** Air reloads the Go server and Tailwind runs in watch mode.
