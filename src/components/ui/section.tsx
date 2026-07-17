import * as React from "react";
import { cn } from "@/lib/utils";
import { Container, type ContainerProps } from "./container";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  /** Warm cream ground for editorial/menu sections. */
  warm?: boolean;
  /** Vertical rhythm. */
  rhythm?: "tight" | "default" | "grand";
  /** Container width; omit to render full-bleed (no container). */
  container?: ContainerProps["width"] | "none";
}

const rhythmMap = {
  tight: "py-section-tight",
  default: "py-section",
  grand: "py-section-grand",
} as const;

/** Page section primitive: vertical rhythm + optional warm ground + container. */
export function Section({
  warm = false,
  rhythm = "default",
  container = "content",
  className,
  children,
  ...props
}: SectionProps) {
  return (
    <section
      className={cn(rhythmMap[rhythm], warm && "bg-bg-warm", className)}
      {...props}
    >
      {container === "none" ? children : <Container width={container}>{children}</Container>}
    </section>
  );
}

/** Eyebrow + heading pairing used at the top of most sections. */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  className,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="font-display text-3xl font-medium text-text">{title}</h2>
      {intro && <p className="measure text-lg text-text-secondary">{intro}</p>}
    </div>
  );
}
