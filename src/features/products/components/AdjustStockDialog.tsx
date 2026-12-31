import { useState } from "react";
import { Button } from "../../../components/ui/Button";
import { Modal } from "../../../components/ui/Modal";
import { TextField } from "../../../components/ui/TextField";
import { useAdjustStock } from "../hooks/useAdminProducts";
import type { AdminProduct } from "../types";

export function AdjustStockDialog({ product, onClose }: { product: AdminProduct; onClose: () => void }) {
  const [direction, setDirection] = useState<-1 | 1>(-1);
  const [quantity, setQuantity] = useState("");
  const [note, setNote] = useState("");
  const adjust = useAdjustStock();

  const amount = Number(quantity);
  const tooMany = direction === -1 && amount > product.stockQuantity;
  const valid = /^[1-9]\d{0,5}$/.test(quantity) && !tooMany && note.trim() !== "";

  return (
    <Modal title={`Adjust: ${product.name}`} busy={adjust.isPending} onClose={onClose}>
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          if (valid && !adjust.isPending) {
            adjust.mutate({ id: product.id, change: direction * amount, note }, { onSuccess: onClose });
          }
        }}
      >
        <p className="text-muted">Current stock: {product.stockQuantity}</p>
        <select
          value={direction}
          onChange={(e) => setDirection(e.target.value === "1" ? 1 : -1)}
          aria-label="Adjustment type"
          className="w-full rounded-xl border border-gray-200 bg-surface px-4 py-3"
        >
          <option value={-1}>Remove stock (damaged, lost)</option>
          <option value={1}>Add stock (count correction)</option>
        </select>
        <TextField label="Quantity" inputMode="numeric" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
        <TextField label="Reason (required)" value={note} onChange={(e) => setNote(e.target.value)} />
        {tooMany && <p className="text-sm text-red-700">Cannot remove more than the current stock</p>}
        {adjust.error && <p role="alert" className="text-sm text-red-700">{adjust.error.message}</p>}
        <Button type="submit" className="w-full" disabled={!valid || adjust.isPending}>
          {adjust.isPending ? "Saving..." : "Save Adjustment"}
        </Button>
      </form>
    </Modal>
  );
}