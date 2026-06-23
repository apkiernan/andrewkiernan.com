# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is Andrew Kiernan's personal website built with SvelteKit, featuring a blog, projects showcase, and contact page. The site is statically generated and deployed to Netlify.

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
pnpm ts            # Type-check with svelte-check
pnpm ts:watch      # Type-check in watch mode
pnpm lint             # Run prettier and eslint checks
pnpm fmt           # Format code with prettier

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
- Falls back to `prefers-color-scheme` system preference when no cookie exists
- Theme state managed by Svelte store in `src/lib/theme/themeStore.ts`
- Cookie name: `ak_theme` (read in `src/routes/+layout.server.ts:7`)
- Theme is SSR-friendly: initial value from server, updates via client-side store

### Component Structure

```
src/lib/components/
├── ProjectCard/     # Card for featured projects on the homepage "Selected Work" section
├── Footer/          # Site footer with nav, social links, copyright, soft availability line
├── Icons/           # SVG icon components (theme icons, logos)
├── Image/           # Image component with blur placeholder
└── Navbar/          # Navigation with mobile hamburger menu and theme switcher
```

### Data Architecture

**Homepage Data** (`src/lib/data/`)

- Centralized TypeScript data files for structured homepage content
- Types defined in `src/lib/types/projects.ts`
- Imported directly in server load functions (no database)
- Files: `featuredProjects.ts` (hand-picked projects for the "Selected Work" section)

**Content vs Data**

- **Markdown files** (`src/posts/*.md`, `src/projects/*.md`): Long-form content rendered via MDsveX
- **TypeScript data** (`src/lib/data/*.ts`): Structured data for homepage sections

### Route Organization

- Standard SvelteKit file-based routing
- Server load functions fetch content at build time
- Pages: `/` (engineer-focused home), `/blog`, `/blog/[slug]`, `/projects`, `/contact`
- Homepage (`src/routes/+page.svelte`): hero → selected work → about → contact CTA
- Site positions Andrew as a staff engineer; a soft "open to side work" signal lives only in the footer and on the contact page (not a consultant pitch)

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

## Design System

**Location**: `src/app.css`

**Foundation**

- 8px spacing grid (`--space-1` through `--space-16`)
- 1.250 (Major Third) type scale
- Inter font family (Google Fonts)
- Professional color palette based on `#729FE3` accent

**Theming**

- CSS custom properties for semantic colors (`--text-color`, `--background-color`, `--primary-color`)
- Theme-specific overrides via `.theme-light` and `.theme-dark` classes
- All components reference CSS variables for theme-reactive styling

**Utility Classes**

- `.overline` - Small caps headings
- `.lead` - Large paragraph text
- `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-ghost` - Button variants

**Responsive Typography**: Font sizes scale up on desktop (768px+)

## Key Patterns

**Content as Code**

- Blog posts and projects are markdown files in the repository
- No CMS required, content is version controlled
- Frontmatter provides type-safe metadata

**Build-Time Optimization**

- All image processing happens during build (not at runtime)
- Blur placeholders generated with Jimp and embedded in HTML
- Content loaded via `import.meta.glob` during build

**Progressive Enhancement**

- Static HTML baseline for instant loading
- Images load progressively with blur-to-sharp transitions
- Theme switching works with SSR (no flash of wrong theme)

**Type Safety**

- Centralized types in `src/lib/types/`
- Structured data files use TypeScript interfaces
- Strict TypeScript mode enabled throughout
