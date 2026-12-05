"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import Link from "next/link";
import { useCart, selectCount } from "@/store/cart";
import { buttonVariants } from "@/components/ui/button";
import { CartDrawerContents } from "./CartDrawerContents";

export function CartDrawer() {
  const isOpen = useCart((state) => state.isOpen);
  const count = useCart(selectCount);
  const openCart = useCart((state) => state.openCart);
  const closeCart = useCart((state) => state.closeCart);

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => (open ? openCart() : closeCart())}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-drawer bg-[var(--scrim)] backdrop-blur-sm data-[state=open]:animate-fade-in" />
        <Dialog.Content
          className="fixed inset-y-0 right-0 z-drawer flex w-full max-w-md flex-col bg-surface shadow-lg transition-transform duration-slow ease-entrance data-[state=closed]:translate-x-full data-[state=open]:translate-x-0"
          aria-describedby={undefined}
        >
          <header className="flex items-center justify-between border-b border-border px-6 py-5">
            <Dialog.Title className="font-display text-xl font-medium text-text">
              Your Box{count > 0 ? ` · ${count}` : ""}
            </Dialog.Title>
            <Dialog.Close
              className="grid size-11 place-items-center rounded-sm text-text-secondary hover:bg-bg-warm"
              aria-label="Close cart"
            >
              <X className="size-5" aria-hidden />
            </Dialog.Close>
          </header>

          {count === 0 ? (
            <div className="flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
              <span className="font-display text-5xl text-accent/30" aria-hidden>✦</span>
              <p className="font-display text-2xl text-text">Your box is empty</p>
              <p className="measure-tight text-sm text-text-secondary">
                Explore our signatures and add something worth the occasion.
              </p>
              <Dialog.Close asChild>
                <Link href="/menu" className={buttonVariants({ variant: "primary" })}>
                  Explore the Menu
                </Link>
              </Dialog.Close>
            </div>
          ) : (
            <CartDrawerContents />
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
