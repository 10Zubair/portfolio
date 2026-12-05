# Muhammad Zubair — Portfolio

A personal site built with Next.js and TypeScript.

## Stack

- **Framework:** Next.js 16 (App Router, React 19, Turbopack)
- **Language:** TypeScript (strict)
- **Styling:** Tailwind CSS v4 + [shadcn/ui](https://ui.shadcn.com) primitives
- **Forms:** [react-hook-form](https://react-hook-form.com) + [Zod](https://zod.dev)
- **Tooling:** ESLint, Prettier (with Tailwind class sorting), Husky + lint-staged

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Script                 | What it does                      |
| ---------------------- | --------------------------------- |
| `npm run dev`          | Start the dev server (Turbopack)  |
| `npm run build`        | Production build                  |
| `npm run start`        | Run the production build          |
| `npm run lint`         | Run ESLint                        |
| `npm run lint:fix`     | Run ESLint and auto-fix           |
| `npm run typecheck`    | Run `tsc --noEmit`                |
| `npm run format`       | Format every file with Prettier   |
| `npm run format:check` | Verify formatting without writing |

## Project layout

```
src/
├── app/                  # App Router pages, layouts, route handlers
│   ├── layout.tsx
│   ├── page.tsx
│   └── signup/page.tsx
├── components/
│   ├── signup-form.tsx   # Example RHF + Zod form
│   └── ui/               # shadcn/ui primitives
└── lib/
    ├── env.ts            # Type-safe env loader (Zod)
    ├── utils.ts          # `cn` class merger
    └── validations/      # Shared Zod schemas
```

## Adding shadcn/ui components

```bash
npx shadcn@latest add <component>
```

## Conventions

- Imports use the `@/*` alias rooted at `src/`.
- Forms are validated with a Zod schema co-located in `src/lib/validations/`.
- Pre-commit runs `lint-staged`, which runs ESLint + Prettier on staged files.
