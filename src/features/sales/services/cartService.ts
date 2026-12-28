import type { CartLine } from "../types";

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