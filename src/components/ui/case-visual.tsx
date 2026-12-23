import { Fragment, type CSSProperties } from "react";

import { Reveal } from "@/components/ui/reveal";

import { cn } from "@/lib/utils";
import type { CaseVisualKind } from "@/types";

/**
 * A code-drawn schematic standing in for screenshots: the shape of the
 * system, drawn with the same tokens as the rest of the page. Every label
 * names something the resume describes.
 */
interface Node {
  label: string;
  note?: string;
  accent?: boolean;
}

interface Diagram {
  summary: string;
  /** Rows of nodes, connected top to bottom. Nodes in one row sit side by side. */
  rows: Node[][];
}

const DIAGRAMS: Record<CaseVisualKind, Diagram> = {
  proxy: {
    summary:
      "Request flow: a visitor hits the Cloudflare Worker edge proxy, which serves translated pages from translation memory, refined by the Claude API, falling back to the origin site.",
    rows: [
      [{ label: "Visitor", note: "language switcher" }],
      [{ label: "Edge proxy", note: "Cloudflare Workers", accent: true }],
      [
        { label: "Translation memory", note: "PostgreSQL" },
        { label: "AI refinement", note: "Claude API" },
      ],
      [{ label: "Origin site", note: "fallback routing" }],
    ],
  },
  billing: {
    summary:
      "Payment flow: checkout runs Stripe 3D Secure, billing is handled by Chargebee and PaymentKit, and accounts are written to Firestore and MongoDB.",
    rows: [
      [{ label: "Checkout", note: "identity check" }],
      [{ label: "Stripe 3D Secure", accent: true }],
      [
        { label: "Chargebee", note: "subscriptions" },
        { label: "PaymentKit", note: "credits" },
      ],
      [{ label: "Accounts", note: "Firestore · MongoDB" }],
    ],
  },
  conversion: {
    summary:
      "Payment and conversion path: ad landing pages lead to PaymentKit checkout inside results pages; purchase webhooks with retries feed Google Ads conversion tracking and server-side Whop conversions.",
    rows: [
      [{ label: "Ad landing pages", note: "Google Ads" }],
      [{ label: "PaymentKit checkout", note: "inside results pages", accent: true }],
      [{ label: "Purchase webhooks", note: "per-product hooks · retries" }],
      [
        { label: "Google Ads", note: "conversion tracking" },
        { label: "Whop", note: "server-side conversions" },
      ],
    ],
  },
  extension: {
    summary:
      "Flow: the extension reads the selected text from a simple or iframe-based editor, runs detect or humanize, and shows the AI percentage or inserts the humanized version back into the editor.",
    rows: [
      [
        { label: "Simple editors", note: "text fields" },
        { label: "Iframe editors", note: "Notion · Word Online" },
      ],
      [{ label: "Editor integration", note: "read selection · insert result", accent: true }],
      [
        { label: "Detect", note: "AI percentage" },
        { label: "Humanize", note: "rewritten text" },
      ],
    ],
  },
};

export function CaseVisual({ kind, className }: { kind: CaseVisualKind; className?: string }) {
  const diagram = DIAGRAMS[kind];

  // Each row and each connector is one step of the entrance sequence.
  return (
    <Reveal
      as="figure"
      role="img"
      aria-label={diagram.summary}
      className={cn(
        "cv border-border bg-bg-elev relative overflow-hidden rounded-2xl border p-4 sm:p-8",
        className,
      )}
    >
      <div aria-hidden className="bg-grid absolute inset-0 opacity-60" />
      <div aria-hidden className="relative flex flex-col items-center">
        {diagram.rows.map((row, i) => (
          <Fragment key={i}>
            {i > 0 ? <Connector step={i * 2 - 1} /> : null}
            <div
              className={cn(
                "cv-step w-full gap-2 sm:gap-3",
                // Several nodes: an even 2-column grid on phones (an odd last
                // node spans both), a centred row from `sm` up.
                row.length > 1
                  ? "grid grid-cols-2 sm:flex sm:flex-wrap sm:justify-center [&>*:last-child:nth-child(odd)]:col-span-2 [&>*:last-child:nth-child(odd)]:justify-self-center"
                  : "flex justify-center",
              )}
              style={{ "--step": i * 2 } as CSSProperties}
            >
              {row.map((node) => (
                <NodeBox key={node.label} node={node} />
              ))}
            </div>
          </Fragment>
        ))}
      </div>
    </Reveal>
  );
}

function NodeBox({ node }: { node: Node }) {
  return (
    <div
      className={cn(
        "min-w-0 rounded-lg border px-2 py-2 text-center transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 sm:px-3",
        node.accent
          ? "cv-accent border-brand/50 bg-brand/10 shadow-brand/40 hover:border-brand shadow-[0_0_24px_-8px]"
          : "border-border bg-surface hover:border-text-subtle/60 hover:shadow-text/30 hover:shadow-[0_6px_16px_-10px]",
      )}
    >
      <p
        className={cn("text-sm font-medium text-balance", node.accent ? "text-brand" : "text-text")}
      >
        {node.label}
      </p>
      {node.note ? <p className="text-text-subtle mt-0.5 font-mono text-xs">{node.note}</p> : null}
    </div>
  );
}

/** A line that draws itself in, then carries a looping "data" dot downward. */
function Connector({ step }: { step: number }) {
  return (
    <div
      className="cv-step cv-connector relative flex h-7 flex-col items-center"
      style={{ "--step": step } as CSSProperties}
    >
      <span className="cv-line bg-text-subtle/50 w-px flex-1" />
      <span className="border-t-text-subtle/70 size-0 border-x-4 border-t-[5px] border-x-transparent" />
      <span className="cv-dot bg-brand absolute top-0 left-1/2 -ml-[2.5px] size-[5px] rounded-full" />
    </div>
  );
}
