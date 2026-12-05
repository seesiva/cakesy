"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { site, whatsappLink } from "@/lib/site";

/** Ever-present but unobtrusive WhatsApp ordering FAB (§15). Appears past the hero. */
export function WhatsAppFab() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={whatsappLink(`Hello ${site.name}! I'd like to place an order.`)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order on WhatsApp"
      className={cn(
        "group fixed bottom-6 right-6 z-float hidden h-14 items-center gap-3 rounded-pill bg-whatsapp px-4 text-white shadow-lg transition-all duration-slow ease-entrance hover:bg-whatsapp-hover md:inline-flex",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <MessageCircle className="size-6 shrink-0" aria-hidden />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-slow group-hover:max-w-[12rem] group-hover:opacity-100">
        Order on WhatsApp
      </span>
    </a>
  );
}
