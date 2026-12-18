# Palettiq

Palettiq is a color palette discovery and interactive visualization platform. Users can browse published color palettes by color characteristics and design context from the main Explore view or focused palette topic pages, inspect palette details, and preview palettes in website, dashboard, e-commerce, and mobile app templates. Email magic-link accounts support saved palettes, favorites, projects, profiles, and feedback.

## Main Technologies

- Next.js 16 with the App Router and Turbopack
- React 19 and TypeScript
- Tailwind CSS v4 with Base UI and `class-variance-authority` UI primitives
- Supabase (`@supabase/ssr` and `@supabase/supabase-js`) for authentication and database access
- TanStack Query and Zustand for client data and UI state
- MDX blog content with `remark-gfm` and `rehype-slug`
- `culori` for color calculations

## Prerequisites

- Node.js 20.9 or newer
- npm
- A configured Supabase project for authentication and palette/account data

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Create a local environment file from `.env.example` and fill it in for your environment:

```bash
cp .env.example .env.local
```

3. Start the development server:

```bash
npm run dev
```

4. Open `http://localhost:3000`.

Do not commit `.env.local` or any real credentials. `.env.example` is the source of truth for environment variable names and placeholder values.

## Environment Variables

- `NEXT_PUBLIC_SUPABASE_URL` — Supabase project URL. Production must use HTTPS.
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` — Supabase publishable/anon key.
- `NEXT_PUBLIC_SITE_URL` — Canonical application origin. Loopback HTTP origins (such as `http://localhost:3000`) work for local development and local production testing; deployed production must use an HTTPS origin with no path, query, or hash.
- `SUPABASE_SECRET_KEY` — Server-only secret used by privileged server actions such as account deletion. Never prefix it with `NEXT_PUBLIC_` or expose it to the browser.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server |
| `npm run lint` | Run ESLint |
| `npx tsc --noEmit` | Run the TypeScript type check |
| `npm run build` | Create the production build |
| `npm run start` | Serve the production build |

There is currently no test script configured in this repository.

## Palette Topic Pages

Palette topic pages provide focused, indexable entry points into the same Explore experience. Primary pages cover selected color families, harmonies, moods, styles, temperatures, industries, use cases, and modes; secondary pages cover supported category combinations.

- Configuration, filter resolution, and page copy live in `lib/palette-landings.ts` and `lib/palette-landings-content.ts`.
- Route entries live under `app/(main)/palettes/` and reuse the existing Explore components.
- Eligible topic pages are included in `/sitemaps/landing-pages.xml`.

## Project Structure

- `app/` — App Router pages, layouts, route handlers, palette topic pages, sitemap routes, and Server Actions
- `components/` — Feature and UI components for palettes, palette topic pages, visualizer templates, accounts, projects, blog, legal pages, and home/footer/header
- `content/blog/` — MDX blog articles
- `lib/` — Configuration validation, Supabase clients and queries, palette topic configuration/content/eligibility, authentication helpers, security headers, SEO/blog helpers, visualizer logic, and utilities
- `hooks/` — Client-side authentication, palette, and React Query hooks
- `store/` — Zustand stores for explore filters, authentication dialog state, and UI drawers
- `public/` — Static images, logo, and blog cover assets
