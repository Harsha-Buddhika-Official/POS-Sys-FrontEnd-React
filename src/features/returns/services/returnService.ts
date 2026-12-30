import { toPaymentRequests, type PaymentInput } from "../../sales/services/paymentService";
import type { CartLine } from "../../sales/types";
import { returnApi } from "../api/returnApi";
import type { ReturnLookupItem, ReturnReason } from "../types";

const cents = (n: number) => Math.round(n * 100);

/** saleItemId → return කරන ගණන */
export type ReturnSelection = Record<string, number>;

/** backend ReturnCreditCalculator එකේ rule එකමයි */
export function creditCents(item: ReturnLookupItem, quantity: number) {
  if (quantity <= 0) return 0;
  if (quantity === item.returnableQuantity) {
    return Math.max(cents(item.lineTotal) - cents(item.creditedSoFar), 0);
  }
  return Math.round((cents(item.lineTotal) * quantity) / item.quantity);
}

export const returnService = {
  lookup: (invoiceNo: string) => returnApi.lookup(invoiceNo.trim().toUpperCase()),

  exchange(input: {
    saleId: string;
    reason: ReturnReason;
    selection: ReturnSelection;
    lines: CartLine[];
    payment: PaymentInput;
  }) {
    return returnApi.exchange({
      saleId: input.saleId,
      reason: input.reason,
      returnedItems: Object.entries(input.selection)
        .filter(([, quantity]) => quantity > 0)
        .map(([saleItemId, quantity]) => ({ saleItemId, quantity })),
      newItems: input.lines.map((l) => ({ productId: l.product.id, quantity: l.quantity })),
      payments: toPaymentRequests(input.payment),
    });
  },
};