"use client";

import { Check, Plus } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/store/cart";
import type { CakeWeight, MenuItem } from "@/types/menu";
import { formatINR } from "@/lib/utils";

interface ProductActionsProps {
  item: MenuItem;
}

export function ProductActions({ item }: ProductActionsProps) {
  const add = useCart((state) => state.add);
  const [weight, setWeight] = useState<CakeWeight>("500g");
  const [added, setAdded] = useState(false);
  const priceINR = item.priceByWeight?.[weight] ?? item.priceINR;
  const soldOut = item.available === false;

  function handleAdd() {
    add({
      id: item.id,
      name: item.name,
      priceINR,
      weight: item.priceByWeight ? weight : undefined,
    });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  }

  return (
    <div className="flex flex-col gap-3">
      {item.priceByWeight ? (
        <div
          role="group"
          aria-label={`${item.name} cake weight`}
          className="flex h-11 gap-2"
        >
          {(["500g", "1kg"] as const).map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={weight === option}
              onClick={() => setWeight(option)}
              className={
                weight === option
                  ? "min-h-11 rounded-pill bg-primary px-2 text-sm font-semibold text-primary-fg"
                  : "min-h-11 rounded-pill border border-border px-2 text-sm font-semibold text-text hover:bg-bg-warm"
              }
            >
              {option}
            </button>
          ))}
        </div>
      ) : (
        <div className="h-11" aria-hidden="true" />
      )}
      <div className="flex flex-col items-start gap-2">
        <span className="font-display text-lg tabular-nums text-text">
          {formatINR(priceINR)}
          {item.priceByWeight
            ? ` / ${weight}`
            : item.unitLabel
              ? ` / ${item.unitLabel}`
              : ""}
        </span>
        <Button
          variant="secondary"
          size="md"
          onClick={handleAdd}
          disabled={soldOut}
          className="w-full"
          aria-label={soldOut ? `${item.name} is made to order` : `Add ${item.name} to your box`}
        >
          {soldOut ? (
            "Made to order"
          ) : added ? (
            <>
              <Check className="size-4" aria-hidden /> Added
            </>
          ) : (
            <>
              <Plus className="size-4" aria-hidden /> Add to box
            </>
          )}
        </Button>
      </div>
    </div>
  );
}
