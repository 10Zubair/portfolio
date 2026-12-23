# Muhammad Zubair — Portfolio

Personal portfolio and CV for Muhammad Zubair Akhtar, Senior Full Stack Engineer.

**Live:** [mzubair-delta.vercel.app](https://mzubair-delta.vercel.app)

## Stack

- **Framework:** Next.js 16 (App Router, React 19, Turbopack)
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS v4 + [shadcn/ui](https://ui.shadcn.com) primitives (base-nova, on `@base-ui/react`)
- **Validation:** [Zod](https://zod.dev) for environment variables
- **Tooling:** ESLint, Prettier (with Tailwind class sorting), Husky + lint-staged
- **Hosting:** Vercel

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Script                 | What it does                                                      |
| ---------------------- | ----------------------------------------------------------------- |
| `npm run dev`          | Start the dev server (Turbopack)                                  |
| `npm run build`        | Production build                                                  |
| `npm run start`        | Run the production build                                          |
| `npm run lint`         | Run ESLint                                                        |
| `npm run lint:fix`     | Run ESLint and auto-fix                                           |
| `npm run typecheck`    | Run `tsc --noEmit`                                                |
| `npm run format`       | Format every file with Prettier                                   |
| `npm run format:check` | Verify formatting without writing                                 |
| `npm run resume`       | Render `/cv` to `public/resume.pdf` and `public/resume-print.pdf` |

## Project layout

```
src/
├── app/
│   ├── (site)/
│   │   ├── page.tsx          # Home: hero, stats, work, experience, capabilities, contact
│   │   └── work/[slug]/      # Case study pages
│   ├── cv/page.tsx           # Printable CV
│   ├── layout.tsx            # Root layout, metadata
│   ├── opengraph-image.tsx   # Generated OG image
│   ├── icon.tsx, robots.ts, sitemap.ts, not-found.tsx
│   └── globals.css           # Theme tokens and Tailwind setup
├── components/
│   ├── layout/               # Navbar, footer, smooth scroll
│   ├── sections/             # Home page sections
│   └── ui/                   # shadcn/ui primitives and shared UI (case diagrams, CTAs, images)
├── hooks/                    # Active section, smooth scroll
├── lib/
│   ├── constants.ts          # Name, contact details, resume path, stats
│   ├── data/                 # All site content (see below)
│   ├── env.ts                # Type-safe env loader (Zod)
│   ├── has-asset.ts          # Checks whether a file exists under public/
│   └── utils.ts              # `cn` class merger
└── types/index.ts            # Content types
```

## Editing content

All copy lives in data files, so most changes need no component edits:

| What                              | Where                          |
| --------------------------------- | ------------------------------ |
| Name, contact details, stats      | `src/lib/constants.ts`         |
| Case studies (home cards + pages) | `src/lib/data/case-studies.ts` |
| Experience timeline               | `src/lib/data/experience.ts`   |
| Capabilities (home) and CV skills | `src/lib/data/skills.ts`       |
| Other work (currently hidden)     | `src/lib/data/projects.ts`     |

Every claim on the site comes from the resume. Don't add metrics or technologies that aren't on it.

**Images.** Case study screenshots go in `public/work/<slug>/`. If a referenced file is missing, the page shows a placeholder instead of a broken image, so you can add the file later without touching code.

**Resume.** Every download button serves `public/Muhammad_Zubair_Akhtar_Resume.pdf`. To update it, replace that file. `npm run resume` builds separate PDFs from the `/cv` page; run `npm run build` first, and run `npx playwright install chromium` once beforehand.

## Deployment and checks

- Every pull request gets a Vercel preview deployment. Merging to `main` deploys to production.
- `main` is protected. Changes go through a pull request, and the `ci` (lint, typecheck, format check, build) and `branch-name` checks must pass. See [CONTRIBUTING.md](CONTRIBUTING.md) for the workflow and branch naming.
- Git hooks (Husky):
  - `pre-commit` runs ESLint and Prettier on staged files.
  - `commit-msg` removes AI co-author trailers and tool footers from commit messages.

## Conventions

- Imports use the `@/*` alias rooted at `src/`.
- This `Button` doesn't support `asChild`. For a link styled as a button, apply `buttonVariants()` / `ctaVariants` to the `<a>` or `<Link>` directly.
- Add shadcn/ui components with `npx shadcn@latest add <component>`.
