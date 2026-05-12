import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-start justify-center gap-6 p-8">
      <span className="border-border bg-muted/40 text-muted-foreground rounded-full border px-3 py-1 text-xs font-medium">
        Next.js + TypeScript starter
      </span>
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
        Welcome to <span className="text-primary">Jerry</span>.
      </h1>
      <p className="text-muted-foreground max-w-prose text-base sm:text-lg">
        A minimal, professional starter wired up with App Router, Tailwind CSS, shadcn/ui, Zod +
        react-hook-form, ESLint, Prettier, and a Husky pre-commit hook.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link href="/signup" className={cn(buttonVariants({ size: "lg" }))}>
          Try the demo form
        </Link>
        <a
          href="https://nextjs.org/docs"
          target="_blank"
          rel="noreferrer"
          className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
        >
          Next.js docs
        </a>
      </div>
    </main>
  );
}
