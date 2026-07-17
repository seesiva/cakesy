import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface CartLine {
  id: string;
  name: string;
  priceINR: number;
  qty: number;
}

interface CartState {
  lines: CartLine[];
  isOpen: boolean;
  add: (item: { id: string; name: string; priceINR: number }) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
}

/** Lightweight client cart. Checkout handoff is WhatsApp (see lib/site). */
export const useCart = create<CartState>()(
  persist(
    (set) => ({
      lines: [],
      isOpen: false,
      add: (item) =>
        set((s) => {
          const existing = s.lines.find((l) => l.id === item.id);
          if (existing) {
            return {
              lines: s.lines.map((l) =>
                l.id === item.id ? { ...l, qty: l.qty + 1 } : l,
              ),
              isOpen: true,
            };
          }
          return { lines: [...s.lines, { ...item, qty: 1 }], isOpen: true };
        }),
      setQty: (id, qty) =>
        set((s) => ({
          lines:
            qty <= 0
              ? s.lines.filter((l) => l.id !== id)
              : s.lines.map((l) => (l.id === id ? { ...l, qty } : l)),
        })),
      remove: (id) => set((s) => ({ lines: s.lines.filter((l) => l.id !== id) })),
      clear: () => set({ lines: [] }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((s) => ({ isOpen: !s.isOpen })),
    }),
    { name: "cakesy-cart", partialize: (s) => ({ lines: s.lines }) },
  ),
);

export const selectCount = (s: CartState) =>
  s.lines.reduce((n, l) => n + l.qty, 0);
export const selectTotal = (s: CartState) =>
  s.lines.reduce((n, l) => n + l.priceINR * l.qty, 0);
