"use client";

import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { useCart, selectCount } from "@/store/cart";
import { useHydrated } from "@/lib/use-hydrated";

export function MobileActionBar() {
  const count = useCart(selectCount);
  const openCart = useCart((state) => state.openCart);
  const hydrated = useHydrated();

  return (
    <nav
      aria-label="Quick actions"
      className="fixed inset-x-0 bottom-0 z-float grid grid-cols-2 gap-3 border-t border-border bg-surface px-gutter py-3 shadow-lg md:hidden"
    >
      <Link
        href="/menu"
        className={buttonVariants({ variant: "secondary", size: "md", className: "w-full" })}
      >
        Menu
      </Link>
      <button
        type="button"
        onClick={openCart}
        aria-label={`Open Your Box${hydrated ? `, ${count} items` : ""} for WhatsApp checkout`}
        className={buttonVariants({ variant: "whatsapp", size: "md", pill: true, className: "w-full" })}
      >
        <ShoppingBag className="size-4" aria-hidden />
        Your Box ({hydrated ? count : 0}) · WhatsApp
      </button>
    </nav>
  );
}
