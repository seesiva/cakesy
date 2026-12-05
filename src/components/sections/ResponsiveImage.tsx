"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { MediaPlaceholder } from "./MediaPlaceholder";

interface ResponsiveImageProps {
  src: string;
  alt: string;
  label: string;
  kind?: "photo" | "illustration";
  className?: string;
  sizes: string;
  priority?: boolean;
}

export function ResponsiveImage({
  src,
  alt,
  label,
  kind,
  className,
  sizes,
  priority = false,
}: ResponsiveImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  if (failed) {
    return <MediaPlaceholder label={label} className={className} />;
  }

  return (
    <div
      className={cn("relative overflow-hidden bg-cream-200", className)}
      aria-busy={!loaded}
    >
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-gradient-to-br from-cream-100 to-cream-300"
        />
      )}
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        className={cn(
          "object-cover transition-opacity duration-slow ease-standard",
          loaded ? "opacity-100" : "opacity-0",
        )}
      />
      {kind === "photo" && (
        <span className="absolute bottom-3 left-3 rounded-pill bg-surface/90 px-3 py-1 text-2xs font-semibold text-text shadow-sm">
          Actual Product Photo
        </span>
      )}
    </div>
  );
}
