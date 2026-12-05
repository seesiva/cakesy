"use client";

import { Plus } from "lucide-react";
import { celebrationAddOns } from "@/data/add-ons";
import { formatINR } from "@/lib/utils";
import { useCart } from "@/store/cart";

export function CelebrationUpsells() {
  const add = useCart((state) => state.add);
  const lines = useCart((state) => state.lines);

  return (
    <section aria-labelledby="celebration-addons-title" className="grid gap-3">
      <h3 id="celebration-addons-title" className="font-display text-lg text-text">
        Frequently Added Together
      </h3>
      <ul className="flex gap-3 overflow-x-auto pb-2">
        {celebrationAddOns.map((item) => {
          const quantity = lines.find((line) => line.id === item.id)?.qty ?? 0;
          return (
            <li
              key={item.id}
              className="flex w-52 shrink-0 flex-col justify-between gap-3 rounded-md border border-border bg-bg-warm p-3"
            >
              <div>
                <p className="text-sm font-semibold text-text">{item.name}</p>
                <p className="mt-1 text-sm tabular-nums text-text-secondary">
                  {formatINR(item.priceINR)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => add(item)}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-border bg-surface px-3 text-sm font-semibold text-text hover:bg-bg-warm focus-visible:outline-none"
                aria-label={`Add ${item.name} to your box${quantity ? `, currently ${quantity}` : ""}`}
              >
                <Plus className="size-4" aria-hidden />
                {quantity ? `Add another · ${quantity} added` : "Add"}
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
