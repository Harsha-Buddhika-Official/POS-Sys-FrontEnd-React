import { useState } from "react";
import { creditCents, type ReturnSelection } from "../services/returnService";
import type { ReturnLookupItem, ReturnReason } from "../types";

export function useReturnSelection(items: ReturnLookupItem[]) {
  const [selection, setSelection] = useState<ReturnSelection>({});
  const [reason, setReason] = useState<ReturnReason | "">("");

  const setQuantity = (item: ReturnLookupItem, quantity: number) => {
    const clamped = Math.max(0, Math.min(quantity, item.returnableQuantity));
    setSelection((prev) => ({ ...prev, [item.saleItemId]: clamped }));
  };

  const totalCreditCents = items.reduce(
    (sum, item) => sum + creditCents(item, selection[item.saleItemId] ?? 0),
    0,
  );
  const hasItems = Object.values(selection).some((q) => q > 0);

  return { selection, setQuantity, reason, setReason, totalCreditCents, hasItems };
}