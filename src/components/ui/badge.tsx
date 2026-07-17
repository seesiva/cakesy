import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import type { DietTag } from "@/types/menu";

const badgeVariants = cva(
  "inline-flex items-center rounded-pill px-3 py-1 text-2xs font-semibold uppercase tracking-wider",
  {
    variants: {
      variant: {
        neutral: "bg-cream-300 text-ink-700",
        accent: "border border-hairline text-accent-text",
        highlight: "bg-accent/15 text-accent-text",
        status: "border border-border text-text-secondary",
      },
    },
    defaultVariants: { variant: "neutral" },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

/** Human labels + variant for diet/status tags. */
const TAG_LABEL: Record<DietTag, string> = {
  bestseller: "Bestseller",
  new: "New",
  seasonal: "Seasonal",
  eggless: "Eggless",
};

export function TagBadge({ tag }: { tag: DietTag }) {
  const variant = tag === "bestseller" || tag === "new" ? "highlight" : "accent";
  return <Badge variant={variant}>{TAG_LABEL[tag]}</Badge>;
}
