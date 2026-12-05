import Image from "next/image";

import { hasAsset } from "@/lib/has-asset";
import { cn } from "@/lib/utils";

interface AssetImageProps {
  src: string;
  alt: string;
  /** Shown in the placeholder while the real file is missing. */
  label: string;
  className?: string;
  imageClassName?: string;
  sizes?: string;
  priority?: boolean;
}

/**
 * Renders the image when it exists under `public/`, and a branded placeholder
 * when it does not — so the design can be built and reviewed before the
 * photography and screenshots land.
 */
export function AssetImage({
  src,
  alt,
  label,
  className,
  imageClassName,
  sizes,
  priority,
}: AssetImageProps) {
  if (!hasAsset(src)) {
    return (
      <div
        className={cn(
          "bg-surface border-border grid place-items-center border border-dashed",
          className,
        )}
      >
        <p className="text-text-muted px-4 text-center text-xs">
          Add <code className="text-brand">public{src}</code>
          <span className="mt-1 block opacity-70">{label}</span>
        </p>
      </div>
    );
  }

  return (
    <div className={cn("relative overflow-hidden", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn("object-cover", imageClassName)}
      />
    </div>
  );
}
