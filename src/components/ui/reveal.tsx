"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { useHydrated } from "@/lib/use-hydrated";

const variants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.48, ease: [0.16, 1, 0.3, 1] } },
};

/**
 * Scroll-into-view reveal (design-system/02-motion.md).
 *
 * Renders plain, visible markup during SSR and the first client render so the
 * hydrated tree matches exactly (no hydration mismatch) and content is visible
 * without JS. Only after hydration — and only when motion is allowed — does it
 * upgrade to the animated variant. Honors prefers-reduced-motion.
 */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  const hydrated = useHydrated();

  if (!hydrated || reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}
