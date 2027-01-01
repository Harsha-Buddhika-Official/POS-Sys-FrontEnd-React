import { useState } from "react";
import type { SaleProduct } from "../../products/types";
import { addLine, changeLine } from "../services/cartService";
import type { CartLine } from "../types";

export function useCart() {
  const [lines, setLines] = useState<CartLine[]>([]);

  return {
    lines,
    add: (product: SaleProduct) => setLines((prev) => addLine(prev, product)),
    changeQuantity: (id: string, delta: number) => setLines((prev) => changeLine(prev, id, delta)),
    clear: () => setLines([]),
  };
}