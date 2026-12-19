import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { site } from "@/lib/site";

export function Logo({
  compact = false,
  priority = false,
  className,
}: {
  compact?: boolean;
  priority?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/"
      aria-label={`${site.name} — ${site.tagline}, home`}
      className={cn("inline-flex flex-col leading-none", className)}
    >
      <Image
        src="/cakesy-logo.svg"
        alt=""
        width={745}
        height={360}
        priority={priority}
        sizes={compact ? "(min-width: 640px) 7rem, 6rem" : "(min-width: 640px) 9rem, 7rem"}
        className={cn("h-auto object-contain", compact ? "w-24 sm:w-28" : "w-28 sm:w-36")}
      />
    </Link>
  );
}
