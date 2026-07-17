import Link from "next/link";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

/**
 * Primary lockup — serif "cakesy" wordmark + "ARTISAN PATISSERIE" descriptor,
 * per the identity assets (design-system/README §3). Gold wordmark is large
 * enough (≥24px) to satisfy AA-large; the descriptor uses accessible slate blue.
 */
export function Logo({
  compact = false,
  onDark = false,
  className,
}: {
  compact?: boolean;
  onDark?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/"
      aria-label={`${site.name} — ${site.tagline}, home`}
      className={cn("inline-flex flex-col leading-none", className)}
    >
      <span
        className={cn(
          "font-display text-2xl lowercase tracking-tight",
          onDark ? "text-accent" : "text-accent",
        )}
      >
        {site.name.toLowerCase()}
      </span>
      {!compact && (
        <span
          className={cn(
            "mt-1 text-[0.58rem] font-semibold uppercase tracking-widest",
            onDark ? "text-cream-200" : "text-secondary",
          )}
        >
          {site.tagline}
        </span>
      )}
    </Link>
  );
}
