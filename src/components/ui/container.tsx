import * as React from "react";
import { cn } from "@/lib/utils";

type Width = "prose" | "narrow" | "content" | "wide";

const widthMap: Record<Width, string> = {
  prose: "max-w-prose",
  narrow: "max-w-narrow",
  content: "max-w-content",
  wide: "max-w-wide",
};

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  width?: Width;
}

/** Centered content container with the standard page gutter. */
export function Container({ width = "content", className, ...props }: ContainerProps) {
  return (
    <div className={cn("mx-auto w-full px-gutter", widthMap[width], className)} {...props} />
  );
}
