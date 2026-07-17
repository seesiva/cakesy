import { cn } from "@/lib/utils";

/**
 * Elegant stand-in for product photography until real shots are delivered
 * (see design-system/04-photography-illustration.md). Renders a warm cream
 * plate with the item's initial in Fraunces and a gold hairline frame —
 * never a broken image or grey box.
 */
export function MediaPlaceholder({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  const initial = label.trim().charAt(0).toUpperCase();
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative flex items-center justify-center overflow-hidden bg-gradient-to-br from-cream-100 to-cream-300",
        className,
      )}
    >
      <span className="hairline-frame pointer-events-none absolute inset-3 rounded-[10px]" />
      <span className="font-display text-6xl font-normal text-accent/40">
        {initial}
      </span>
    </div>
  );
}
