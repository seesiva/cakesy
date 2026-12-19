"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X, ShoppingBag } from "lucide-react";
import { cn } from "@/lib/utils";
import { site, whatsappLink } from "@/lib/site";
import { Logo } from "@/components/ui/logo";
import { buttonVariants } from "@/components/ui/button";
import { useCart, selectCount } from "@/store/cart";
import { useHydrated } from "@/lib/use-hydrated";

function EgglessMark() {
  return (
    <span className="inline-flex items-center gap-2 rounded-sm border border-success/40 px-2 py-1 text-2xs font-semibold text-success">
      <span className="grid size-4 place-items-center border-2 border-success" aria-hidden="true">
        <span className="size-1.5 rounded-full bg-success" />
      </span>
      100% Eggless
    </span>
  );
}

const NAV = [
  { href: "/menu", label: "Menu" },
  { href: "/custom", label: "Custom Cake" },
  { href: "/corporate-gifting", label: "Corporate Gifting" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/faq", label: "FAQ" },
];

function CartButton() {
  const count = useCart(selectCount);
  const openCart = useCart((s) => s.openCart);
  const mounted = useHydrated();

  return (
    <button
      onClick={openCart}
      className="relative grid size-11 place-items-center rounded-sm text-text hover:bg-bg-warm"
      aria-label={`Open your box${mounted && count > 0 ? `, ${count} items` : ""}`}
    >
      <ShoppingBag className="size-5" aria-hidden />
      {mounted && count > 0 && (
        <span className="absolute right-1 top-1 grid min-w-4 place-items-center rounded-pill bg-primary px-1 text-[0.625rem] font-bold leading-4 text-primary-fg">
          {count}
        </span>
      )}
    </button>
  );
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-sticky transition-[background-color,box-shadow,height] duration-base ease-standard",
        scrolled
          ? "bg-bg/85 shadow-sm backdrop-blur-lg"
          : "bg-transparent",
      )}
    >
      <p className="bg-primary px-gutter py-2 text-center text-2xs font-medium leading-relaxed text-primary-fg sm:text-sm">
        100% Eggless Artisan Patisserie • Handcrafted to Order in Coimbatore • Same-Day Delivery on Select Items
      </p>
      <div className="mx-auto flex h-20 max-w-content items-center justify-between px-gutter">
        <div className="flex items-center gap-2 sm:gap-4">
          <Logo compact={scrolled} priority />
          <EgglessMark />
        </div>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "text-sm font-semibold tracking-wide text-text transition-colors hover:text-accent-text",
                  active &&
                    "text-accent-text underline decoration-accent decoration-2 underline-offset-8",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1 md:gap-3">
          <a
            href={whatsappLink(`Hello ${site.name}! I'd like to place an order.`)}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "whatsapp", size: "sm", pill: true, className: "hidden sm:inline-flex" })}
          >
            Order on WhatsApp
          </a>
          <CartButton />

          {/* Mobile menu */}
          <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
            <Dialog.Trigger
              className="grid size-11 place-items-center rounded-sm text-text hover:bg-bg-warm md:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-5" aria-hidden />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-drawer bg-[var(--scrim)] backdrop-blur-sm data-[state=open]:animate-fade-in md:hidden" />
              <Dialog.Content
                className="fixed inset-y-0 right-0 z-drawer flex w-full max-w-xs flex-col bg-surface p-6 shadow-lg transition-transform duration-slow ease-entrance data-[state=closed]:translate-x-full data-[state=open]:translate-x-0 md:hidden"
                aria-describedby={undefined}
              >
                <div className="mb-8 flex items-center justify-between">
                  <Dialog.Title className="sr-only">Menu</Dialog.Title>
                  <Logo />
                  <Dialog.Close
                    className="grid size-11 place-items-center rounded-sm text-text-secondary hover:bg-bg-warm"
                    aria-label="Close menu"
                  >
                    <X className="size-5" aria-hidden />
                  </Dialog.Close>
                </div>
                <nav aria-label="Mobile" className="flex flex-col gap-1">
                  {NAV.map((item) => (
                    <Dialog.Close asChild key={item.href}>
                      <Link
                        href={item.href}
                        className="rounded-sm px-3 py-3 font-display text-2xl text-text hover:bg-bg-warm"
                      >
                        {item.label}
                      </Link>
                    </Dialog.Close>
                  ))}
                </nav>
                <a
                  href={whatsappLink(`Hello ${site.name}! I'd like to place an order.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonVariants({ variant: "whatsapp", size: "lg", pill: true, className: "mt-auto w-full" })}
                >
                  Order on WhatsApp
                </a>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
