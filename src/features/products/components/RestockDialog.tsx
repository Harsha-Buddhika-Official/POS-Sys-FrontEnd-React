import { useState } from "react";
import { Button } from "../../../components/ui/Button";
import { TextField } from "../../../components/ui/TextField";
import { useRestockProduct } from "../hooks/useAdminProducts";
import type { AdminProduct } from "../types";
import { Modal } from "../../../components/ui/Modal";

export function RestockDialog({ product, onClose }: { product: AdminProduct; onClose: () => void }) {
  const [quantity, setQuantity] = useState("");
  const restock = useRestockProduct();
  const valid = /^[1-9]\d{0,5}$/.test(quantity);

  return (
    <Modal title={`Restock: ${product.name}`} busy={restock.isPending} onClose={onClose}>
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          if (valid && !restock.isPending) {
            restock.mutate({ id: product.id, quantity: Number(quantity) }, { onSuccess: onClose });
          }
        }}
      >
        <p className="text-muted">Current stock: {product.stockQuantity}</p>
        <TextField label="Quantity to add" inputMode="numeric" value={quantity} onChange={(e) => setQuantity(e.target.value)} autoFocus />
        {restock.error && <p role="alert" className="text-sm text-red-700">{restock.error.message}</p>}
        <Button type="submit" className="w-full" disabled={!valid || restock.isPending}>
          {restock.isPending ? "Saving..." : "Add Stock"}
        </Button>
      </form>
    </Modal>
  );
}