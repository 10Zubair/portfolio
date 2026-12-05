# CLA\UDE.md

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

No test runner is configured. Husky's `pre-commit` runs `lint-staged`, which runs ESLint + Prettier on staged files only.

## Architecture

- **Next.js 16 App Router** under `src/app/`. React 19 + TypeScript strict. The `@/*` alias points at `src/`. See `AGENTS.md` — Next.js 16 has breaking changes from earlier versions; consult `node_modules/next/dist/docs/` before writing framework code.
- **Styling: Tailwind CSS v4** via `@tailwindcss/postcss`. There is no `tailwind.config.*`; theme tokens live entirely in `src/app/globals.css` (CSS variables under `:root` / `.dark`, exposed via `@theme inline`). `globals.css` also imports `shadcn/tailwind.css` — the `shadcn` npm package is a **devDependency** that ships the design-system stylesheet; do not remove it.
- **UI primitives: shadcn/ui (v4, base-nova preset)**. Generated components in `src/components/ui/` wrap `@base-ui/react` primitives, **not** Radix. Notably, this `Button` does **not** support `asChild` — to render a styled link, use `buttonVariants()` with `cn()` on the element directly. Add components with `npx shadcn@latest add <name>` (paths configured in `components.json`).
- **Forms: react-hook-form + Zod**. The convention is a Zod schema in `src/lib/validations/<feature>.ts` exporting both the schema and `z.infer` type, consumed via `zodResolver` in a client component. `src/components/signup-form.tsx` is the canonical example.
- **Env: `src/lib/env.ts`** parses `process.env` through a Zod schema at import time and throws on invalid config. Add new env vars to that schema and to `.env.example`. Anything client-exposed must be `NEXT_PUBLIC_`-prefixed.
- **ESLint flat config** (`eslint.config.mjs`) extends `eslint-config-next` (core-web-vitals + typescript) and `eslint-config-prettier` last to disable stylistic rules.
