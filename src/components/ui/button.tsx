import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * Button — the restrained action hierarchy (design-system/03-components.md §3).
 * Ink Navy = primary action; gold is never a text-button fill (fails AA).
 * Export `buttonVariants` so next/link can be styled as a button.
 */
export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold tracking-wide transition-colors duration-base ease-standard focus-visible:outline-none disabled:pointer-events-none disabled:opacity-40",
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-fg hover:bg-primary-hover",
        secondary: "border border-border bg-transparent text-text hover:bg-bg-warm",
        ghost: "text-text hover:bg-bg-warm",
        whatsapp: "bg-whatsapp text-white hover:bg-whatsapp-hover",
        link: "h-auto px-0 text-text underline-offset-4 hover:text-accent-text hover:underline",
      },
      size: {
        sm: "h-9 rounded-sm px-4 text-xs",
        md: "h-11 rounded-sm px-6 text-sm",
        lg: "h-14 rounded-sm px-8 text-base",
      },
      pill: { true: "rounded-pill", false: "" },
    },
    defaultVariants: { variant: "primary", size: "md", pill: false },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, pill, type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(buttonVariants({ variant, size, pill }), className)}
      {...props}
    />
  ),
);
Button.displayName = "Button";
