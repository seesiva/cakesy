"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import { formatINR } from "@/lib/utils";
import { useCart } from "@/store/cart";

export function CartItemsList() {
  const lines = useCart((state) => state.lines);
  const setQty = useCart((state) => state.setQty);
  const remove = useCart((state) => state.remove);

  return (
    <ul className="divide-y divide-border px-6">
      {lines.map((line) => (
        <li key={line.id} className="flex items-start gap-4 py-5">
          <div className="flex-1">
            <p className="font-display text-lg leading-snug text-text">{line.name}</p>
            <p className="text-sm tabular-nums text-text-secondary">
              {formatINR(line.priceINR)}
              {line.weight ? ` / ${line.weight}` : ""}
            </p>
            <div className="mt-3 inline-flex items-center rounded-sm border border-border">
              <button
                onClick={() => setQty(line.id, line.qty - 1)}
                className="grid size-9 place-items-center text-text-secondary hover:bg-bg-warm"
                aria-label={`Decrease ${line.name} quantity`}
              >
                <Minus className="size-4" aria-hidden />
              </button>
              <span className="w-8 text-center text-sm tabular-nums" aria-live="polite">
                {line.qty}
              </span>
              <button
                onClick={() => setQty(line.id, line.qty + 1)}
                className="grid size-9 place-items-center text-text-secondary hover:bg-bg-warm"
                aria-label={`Increase ${line.name} quantity`}
              >
                <Plus className="size-4" aria-hidden />
              </button>
            </div>
          </div>
          <div className="flex flex-col items-end gap-3">
            <span className="font-display text-lg tabular-nums text-text">
              {formatINR(line.priceINR * line.qty)}
            </span>
            <button
              onClick={() => remove(line.id)}
              className="grid size-9 place-items-center rounded-sm text-text-muted hover:text-danger"
              aria-label={`Remove ${line.name}`}
            >
              <Trash2 className="size-4" aria-hidden />
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}
