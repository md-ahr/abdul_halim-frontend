# Wamac Assessment — Frontend

Marketing landing site for **Wamac Assessment**, built with the Next.js App Router. The home page is a single scroll experience: hero, pain points, benefits, curriculum, testimonials, and pricing / CTA. Shared layout includes a theme-aware header and footer.

**Live site:** [https://abdul-halim-frontend.vercel.app/](https://abdul-halim-frontend.vercel.app/)

## Tech stack

| Area      | Choice                                                                          |
| --------- | ------------------------------------------------------------------------------- |
| Framework | [Next.js](https://nextjs.org/) 16 (App Router)                                  |
| UI        | [React](https://react.dev/) 19, [Tailwind CSS](https://tailwindcss.com/) v4     |
| Language  | TypeScript (strict)                                                             |
| Animation | [GSAP](https://greensock.com/gsap/) (pain-point heading scroll behavior)        |
| Theming   | [next-themes](https://github.com/pacocoursey/next-themes)                       |
| Testing   | [Vitest](https://vitest.dev/) + [Testing Library](https://testing-library.com/) |
| Quality   | ESLint (Next config), Prettier, Husky + lint-staged                             |

Path alias: `@/*` maps to the repository root (see `tsconfig.json`).

## Prerequisites

- **Node.js** 20+ (LTS recommended)
- **pnpm** (this repo uses `pnpm`; lockfile is `pnpm-lock.yaml`)

Install pnpm if needed: [https://pnpm.io/installation](https://pnpm.io/installation)

## Getting started

```bash
# Install dependencies
pnpm install

# Start the dev server (default: http://localhost:3000)
pnpm dev
```

Edit the home page in `app/page.tsx`. Layout, metadata, and global styles live under `app/` (`layout.tsx`, `globals.css`).

### Production build

```bash
pnpm build
pnpm start
```

Serve the production build locally with `pnpm start` after `pnpm build`.

## npm scripts

| Script                              | Purpose                            |
| ----------------------------------- | ---------------------------------- |
| `pnpm dev`                          | Development server with hot reload |
| `pnpm build`                        | Production build                   |
| `pnpm start`                        | Run production server              |
| `pnpm lint` / `pnpm lint:fix`       | ESLint                             |
| `pnpm format` / `pnpm format:check` | Prettier                           |
| `pnpm typecheck`                    | `tsc --noEmit`                     |
| `pnpm validate`                     | Lint + typecheck + format check    |
| `pnpm test` / `pnpm test:watch`     | Vitest                             |

## Project layout (high level)

```text
app/                    # App Router: routes, layout, global CSS
components/
  home/                 # Landing sections (Hero, PainPoint, Benefits, …)
  shared/               # Header, Footer, ScrollReveal, providers, …
hooks/                  # e.g. horizontal carousel, header behavior
public/images/          # Static images referenced by sections
```

Home sections are exported from `components/home/index.ts` and composed in `app/page.tsx`. Sections below the hero are wrapped in `ScrollReveal` for enter-on-scroll behavior.

### Notable behavior

- **Pain point heading** (`components/home/pain-point/`): client-side GSAP animates heading words (color by scroll direction while the section is in view; staggered word updates).
- **Testimonials**: horizontal carousel via `hooks/use-horizontal-carousel.ts`.
- **Stable anchors**: sections such as pain point and pricing use fixed `id` attributes for in-page links (documented in code where linters require it).

## Environment variables

If you add secrets or public URLs, use a root **`.env.local`** (ignored by git). Next.js loads it automatically in development and can be configured for production hosts. There is no committed `.env.example` in this repo; document new variables here when you introduce them.

## Next.js in this repo

This project may use Next.js APIs that differ from older major versions. When in doubt, consult the version-specific docs bundled with the installed Next.js package or the official [Next.js documentation](https://nextjs.org/docs).

## Deployment

Deploy like any static/Node Next.js app (e.g. [Vercel](https://vercel.com/docs/frameworks/nextjs)). Ensure `pnpm build` passes in CI before release.
