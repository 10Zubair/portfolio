import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { ctaVariants } from "@/components/ui/cta";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: false },
};

/**
 * Rendered for any URL that matches no route. It sits outside the (site)
 * group, so it carries its own way back instead of the navbar.
 */
export default function NotFound() {
  return (
    <main id="main" className="relative isolate flex min-h-dvh flex-1 items-center overflow-hidden">
      <div aria-hidden className="bg-grid absolute inset-0 -z-10" />
      <div aria-hidden className="spotlight absolute inset-0 -z-10" />

      <div className="mx-auto w-full max-w-6xl px-6 py-24">
        <p className="label-mono text-text-subtle">
          <span className="text-brand">404</span>
          <span aria-hidden className="mx-2">
            /
          </span>
          Not found
        </p>
        <h1 className="mt-4 max-w-2xl text-4xl leading-[1.08] font-semibold tracking-[-0.04em] text-balance sm:text-6xl">
          This page doesn&apos;t exist.
        </h1>
        <p className="text-text-muted mt-6 max-w-[52ch] text-lg leading-relaxed">
          The link may be broken or the page may have moved. The case studies and contact details
          are all on the homepage.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className={ctaVariants({ variant: "primary" })}>
            <ArrowLeft aria-hidden />
            Back to homepage
          </Link>
          <Link href="/#work" className={ctaVariants({ variant: "secondary" })}>
            View case studies
            <ArrowRight aria-hidden />
          </Link>
        </div>
      </div>
    </main>
  );
}
