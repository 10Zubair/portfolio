"use client";

import { useEffect, useState } from "react";
import { Check, Copy, Mail } from "lucide-react";

import { ctaVariants } from "@/components/ui/cta";

/**
 * Primary contact action: a mailto link plus a copy button, for visitors
 * without a mail client configured. The "Copied" status is announced politely.
 */
export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      // Clipboard can be blocked (insecure context, permissions); the mailto link still works.
    }
  };

  return (
    <div className="flex max-w-full items-center gap-1">
      <a href={`mailto:${email}`} className={ctaVariants({ variant: "primary" })}>
        <Mail aria-hidden className="max-[359px]:hidden" />
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Email address copied" : "Copy email address"}
        className="border-border bg-bg-elev text-text-muted hover:text-text hover:border-text-subtle grid size-11 cursor-pointer place-items-center rounded-full border transition-colors"
      >
        {copied ? (
          <Check aria-hidden className="text-brand size-4" />
        ) : (
          <Copy aria-hidden className="size-4" />
        )}
      </button>
      <span role="status" aria-live="polite" className="text-brand ml-2 font-mono text-xs">
        {copied ? "Copied" : ""}
      </span>
    </div>
  );
}
