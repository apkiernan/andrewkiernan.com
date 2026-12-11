# CLAUDE.md

## Project Overview

Personal website built with SvelteKit, featuring a blog, projects showcase, and contact page. The site is statically generated and deployed to Netlify.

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
pnpm lint             # Run oxlint
pnpm fmt           # Format code with oxfmt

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
- Project screenshots in `static/projects` are JPEG, at most 1600px wide. Jimp cannot decode WebP, so don't convert them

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
├── Navbar/          # Navigation with mobile hamburger menu and theme switcher
└── Seo/             # Page title, description, and Open Graph tags (every page renders one)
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
- Site positions Andrew as a staff engineer; the "open to side work" signal lives only in the footer and on the contact page, which says what kind of work (not a consultant pitch)

## MDsveX Configuration

- mdsvex 1.x is a Vite plugin: `mdsvex(...)` comes before `sveltekit(...)` in `vite.config.ts` (SvelteKit 3 has no `svelte.config.js`)
- Extensions: `.md` files are processed
- Markdown files can import and use Svelte components
- Posts and projects are written in mdsvex's own dialect, not CommonMark: `*bold*` and `_em_` (`**bold**` renders as nested `<strong>`)
- `src/posts` and `src/projects` are excluded from oxfmt and prettier, because a CommonMark formatter rewrites `*bold*` to `_bold_` (italic)
- Code blocks are highlighted with `.tok.*` classes, themed in `src/routes/blog/[slug]/atom.css`

## Deployment

- Netlify adapter configured in `vite.config.ts`
- Build command: `pnpm build` (defined in `netlify.toml:2`)
- Publish directory: `build` (defined in `netlify.toml:3`)
- Node is pinned to 24 via `NODE_VERSION` in `netlify.toml` (SvelteKit 3 needs 22.17+)
- Edge functions and split mode are disabled

## Path Aliases

- `#lib` → `src/lib`, via `imports` in `package.json` (SvelteKit 3 removed `$lib`)
- `.ts` imports need the extension (`#lib/projects.ts`); `.svelte` imports already have one

## TypeScript Configuration

- Strict mode enabled
- Extends `$app/tsconfig` (generated into `node_modules/$app` by `svelte-kit sync`)
- `typescript` is 6.x (needed by SvelteKit and svelte-check); `@typescript/native` is an alias for TypeScript 7 and is what `pnpm ts` type-checks with (`svelte-check --tsgo`)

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
