# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is Andrew Kiernan's personal website built with SvelteKit, featuring a blog, projects showcase, resume, and contact page. The site is statically generated and deployed to Netlify.

## Technology Stack

- **Framework**: SvelteKit with TypeScript
- **Content**: MDsveX for markdown processing in blog posts and projects
- **Styling**: Component-scoped CSS (no CSS framework)
- **Image Processing**: Jimp for blur placeholders
- **Build Tool**: Vite
- **Package Manager**: pnpm
- **Deployment**: Netlify (adapter-netlify)

## Common Commands

```bash
# Development
pnpm dev              # Start dev server

# Building
pnpm build            # Build for production

# Code Quality
pnpm check            # Type-check with svelte-check
pnpm check:watch      # Type-check in watch mode
pnpm lint             # Run prettier and eslint checks
pnpm format           # Format code with prettier

# Preview
pnpm preview          # Preview production build
```

## Architecture

### Rendering Strategy
- **Prerendering**: Entire site is prerendered at build time (`prerender = true` in `src/routes/+layout.server.ts:4`)
- **Trailing Slashes**: All routes use trailing slashes (`trailingSlash = 'always'` in `src/routes/+layout.server.ts:3`)

### Content Management

**Blog Posts**
- Location: `src/posts/*.md`
- Processed via MDsveX with frontmatter metadata
- Frontmatter fields: `title`, `description`, `date_posted`, `published`, `slug`, `cover_photo`
- Blog index loads all posts via `import.meta.glob('/src/posts/*.md')` in `src/routes/blog/+page.server.ts:17`
- Only posts with `published: true` are displayed

**Projects**
- Location: `src/projects/*.md`
- Similar structure to blog posts
- Loaded via `import.meta.glob('/src/projects/*.md')` in `src/routes/projects/+page.server.ts:6`

### Image Processing
- Cover photos are processed server-side to generate blur placeholders
- `transformImage` function (`src/lib/transformImage.ts:5`) uses Jimp to create blurred base64 versions
- This happens during the build/server load phase for better UX

### Theme System
- Light/dark theme support via cookie-based persistence
- Theme state managed by Svelte store in `src/lib/theme/themeStore.ts:4`
- Cookie name: `ak_theme` (read in `src/routes/+layout.server.ts:7`)
- Theme is SSR-friendly: initial value from server, updates via client-side store

### Component Structure
```
src/lib/components/
├── Footer/          # Site footer
├── Icons/           # SVG icon components (theme icons, logos)
├── Image/           # Image component with blur placeholder
└── Navbar/          # Navigation and theme switcher
```

### Route Organization
- Standard SvelteKit file-based routing
- Server load functions fetch content at build time
- Pages: `/` (home), `/blog`, `/blog/[slug]`, `/projects`, `/contact`, `/resume`

## MDsveX Configuration

- Extensions: `.md` files are processed (`svelte.config.js:7`)
- Markdown files can import and use Svelte components
- Configured in `svelte.config.js:6` with vitePreprocess

## Deployment

- Netlify adapter configured in `svelte.config.js:15`
- Build command: `pnpm build` (defined in `netlify.toml:2`)
- Publish directory: `build` (defined in `netlify.toml:3`)
- Edge functions and split mode are disabled

## Path Aliases

- `$lib` → `src/lib`
- Additional aliases handled by SvelteKit's default configuration

## TypeScript Configuration

- Strict mode enabled
- Extends `.svelte-kit/tsconfig.json` for auto-generated types
- Path aliases configured via SvelteKit, not tsconfig.json
