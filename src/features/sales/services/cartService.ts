import type { CartLine } from "../types";
import type { SaleProduct } from "../../products/types";

export function lineAmounts({ product, quantity }: CartLine) {
  const net = product.priceCents * quantity;
  const gross = (product.originalPriceCents ?? product.priceCents) * quantity;
  return { gross, discount: gross - net, net };
}

export function cartTotals(lines: CartLine[]) {
  return lines.map(lineAmounts).reduce(
    (t, a) => ({
      subtotal: t.subtotal + a.gross,
      discount: t.discount + a.discount,
      total: t.total + a.net,
    }),
    { subtotal: 0, discount: 0, total: 0 },
  );
}

export function addLine(lines: CartLine[], product: SaleProduct): CartLine[] {
  if (!lines.some((l) => l.product.id === product.id)) {
    return [...lines, { product, quantity: 1 }];
  }
  return lines.map((l) =>
    l.product.id === product.id
      ? { ...l, quantity: Math.min(l.quantity + 1, product.stock) }
      : l,
  );
}

export const changeLine = (lines: CartLine[], id: string, delta: number): CartLine[] =>
  lines
    .map((l) =>
      l.product.id === id
        ? { ...l, quantity: Math.min(l.quantity + delta, l.product.stock) }
        : l,
    )
    .filter((l) => l.quantity > 0);