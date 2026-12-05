import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CakeWeight } from "@/types/menu";

export interface CartLine {
  id: string;
  name: string;
  priceINR: number;
  qty: number;
  weight?: CakeWeight;
}

interface CartState {
  lines: CartLine[];
  isOpen: boolean;
  deliveryArea: string;
  otherDeliveryArea: string;
  deliveryPincode: string;
  preferredDeliveryDate: string;
  add: (item: { id: string; name: string; priceINR: number; weight?: CakeWeight }) => void;
  setQty: (id: string, qty: number) => void;
  remove: (id: string) => void;
  clear: () => void;
  setDeliveryArea: (area: string) => void;
  setOtherDeliveryArea: (area: string) => void;
  setDeliveryPincode: (pincode: string) => void;
  setPreferredDeliveryDate: (date: string) => void;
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
      deliveryArea: "",
      otherDeliveryArea: "",
      deliveryPincode: "",
      preferredDeliveryDate: "",
      add: (item) =>
        set((s) => {
          const lineId = item.weight ? `${item.id}-${item.weight}` : item.id;
          const existing = s.lines.find((l) => l.id === lineId);
          if (existing) {
            return {
              lines: s.lines.map((l) =>
                l.id === lineId ? { ...l, qty: l.qty + 1 } : l,
              ),
              isOpen: true,
            };
          }
          return {
            lines: [...s.lines, { ...item, id: lineId, qty: 1 }],
            isOpen: true,
          };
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
      setDeliveryArea: (deliveryArea) =>
        set((s) => ({
          deliveryArea,
          otherDeliveryArea:
            deliveryArea === "Other" ? s.otherDeliveryArea : "",
        })),
      setOtherDeliveryArea: (otherDeliveryArea) => set({ otherDeliveryArea }),
      setDeliveryPincode: (deliveryPincode) => set({ deliveryPincode }),
      setPreferredDeliveryDate: (preferredDeliveryDate) =>
        set({ preferredDeliveryDate }),
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((s) => ({ isOpen: !s.isOpen })),
    }),
    {
      name: "cakesy-cart",
      partialize: (s) => ({
        lines: s.lines,
        deliveryArea: s.deliveryArea,
        otherDeliveryArea: s.otherDeliveryArea,
        deliveryPincode: s.deliveryPincode,
        preferredDeliveryDate: s.preferredDeliveryDate,
      }),
    },
  ),
);

export const selectCount = (s: CartState) =>
  s.lines.reduce((n, l) => n + l.qty, 0);
export const selectTotal = (s: CartState) =>
  s.lines.reduce((n, l) => n + l.priceINR * l.qty, 0);
