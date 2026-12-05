import { cva, type VariantProps } from "class-variance-authority";

/**
 * Link-styled call-to-action buttons. The shadcn `buttonVariants` sizes top
 * out at 32px; these meet the 44px touch target. Apply to `<a>` directly
 * (base-ui's Button has no `asChild`).
 */
export const ctaVariants = cva(
  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-5 text-sm font-medium whitespace-nowrap transition-[background-color,border-color,color,transform] duration-200 active:scale-[0.98] [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-brand text-brand-ink hover:bg-brand/90",
        secondary:
          "border border-border bg-bg-elev text-text hover:border-text-subtle hover:bg-surface",
        ghost: "text-text-muted hover:text-text",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

export type CtaVariant = VariantProps<typeof ctaVariants>["variant"];
