# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Commands

```bash
npm run dev          # Dev server (Turbopack) at http://localhost:3000
npm run build        # Production build
npm run start        # Serve the production build
npm run lint         # ESLint
npm run lint:fix     # ESLint with --fix
npm run typecheck    # tsc --noEmit (strict)
npm run format       # Prettier write
npm run format:check # Prettier verify
```

No test runner is configured. Husky's `pre-commit` runs `lint-staged`, which runs ESLint + Prettier on staged files only. The `commit-msg` hook strips AI co-author trailers; never add Co-Authored-By or "Generated with" attribution to commits or PRs in this repo.

`main` is protected: work on a `feature|fix|chore|hotfix|docs/<name>` branch and open a PR (see CONTRIBUTING.md). CI runs lint, typecheck, format:check and build.

## Architecture

- **Next.js 16 App Router** under `src/app/`. React 19 + TypeScript strict. The `@/*` alias points at `src/`. See `AGENTS.md` — Next.js 16 has breaking changes from earlier versions; consult `node_modules/next/dist/docs/` before writing framework code.
- **Styling: Tailwind CSS v4** via `@tailwindcss/postcss`. There is no `tailwind.config.*`; theme tokens live entirely in `src/app/globals.css` (CSS variables under `:root` / `.dark`, exposed via `@theme inline`). `globals.css` also imports `shadcn/tailwind.css` — the `shadcn` npm package is a **devDependency** that ships the design-system stylesheet; do not remove it.
- **UI primitives: shadcn/ui (v4, base-nova preset)**. Generated components in `src/components/ui/` wrap `@base-ui/react` primitives, **not** Radix. Notably, this `Button` does **not** support `asChild` — to render a styled link, use `buttonVariants()` with `cn()` on the element directly. Add components with `npx shadcn@latest add <name>` (paths configured in `components.json`).
- **Content is data-driven.** All copy lives in `src/lib/data/` (case studies, experience, skills, projects) and `src/lib/constants.ts` (contact details, stats, resume path), typed by `src/types/index.ts`. Every claim must come from the resume: don't invent metrics or technologies. Images go under `public/`; `AssetImage` + `hasAsset` render a placeholder when a file is missing. Case-study diagrams are in `src/components/ui/case-visual.tsx`.
- **Resume:** download buttons serve `public/Muhammad_Zubair_Akhtar_Resume.pdf` (exported by the owner, replaced as a file). `npm run resume` renders `/cv` to `public/resume.pdf` and `public/resume-print.pdf` and needs a production build first.
- **Env: `src/lib/env.ts`** parses `process.env` through a Zod schema at import time and throws on invalid config. Add new env vars to that schema and to `.env.example`. Anything client-exposed must be `NEXT_PUBLIC_`-prefixed.
- **ESLint flat config** (`eslint.config.mjs`) extends `eslint-config-next` (core-web-vitals + typescript) and `eslint-config-prettier` last to disable stylistic rules.
