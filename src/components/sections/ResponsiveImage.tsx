"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { MediaPlaceholder } from "./MediaPlaceholder";

interface ResponsiveImageProps {
  src: string;
  alt: string;
  label: string;
  className?: string;
  sizes: string;
  priority?: boolean;
}

export function ResponsiveImage({
  src,
  alt,
  label,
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
    </div>
  );
}
