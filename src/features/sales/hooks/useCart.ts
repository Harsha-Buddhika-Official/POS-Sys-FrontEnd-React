import { useState } from "react";
import type { SaleProduct } from "../../products/types";
import type { CartLine } from "../types";

export function useCart() {
  const [lines, setLines] = useState<CartLine[]>([]);

  const add = (product: SaleProduct) =>
    setLines((prev) => {
      if (!prev.some((l) => l.product.id === product.id)) {
        return [...prev, { product, quantity: 1, discountText: "" }];
      }
      return prev.map((l) =>
        l.product.id === product.id
          ? { ...l, quantity: Math.min(l.quantity + 1, product.stock) }
          : l,
      );
    });

  // quantity 0 වුණොත් line එක අයින් වෙනවා
  const changeQuantity = (id: string, delta: number) =>
    setLines((prev) =>
      prev
        .map((l) =>
          l.product.id === id
            ? { ...l, quantity: Math.min(l.quantity + delta, l.product.stock) }
            : l,
        )
        .filter((l) => l.quantity > 0),
    );

  const clear = () => setLines([]);

  return { lines, add, changeQuantity, clear };
}