"use client";

import { Plus, Check } from "lucide-react";
import { useState } from "react";
import { Button } from "./button";
import { useCart } from "@/store/cart";
import type { MenuItem } from "@/types/menu";

/** Client leaf: adds an item to the cart with brief confirmation feedback. */
export function AddToBox({ item }: { item: MenuItem }) {
  const add = useCart((s) => s.add);
  const [added, setAdded] = useState(false);

  function handleAdd() {
    add({ id: item.id, name: item.name, priceINR: item.priceINR });
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  }

  const soldOut = item.available === false;

  return (
    <Button
      variant="secondary"
      size="sm"
      onClick={handleAdd}
      disabled={soldOut}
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
  );
}
