import { useState } from "react";
import { Button } from "../../../components/ui/Button";
import { Modal } from "../../../components/ui/Modal";
import { TextField } from "../../../components/ui/TextField";
import { formatAmount } from "../../../lib/money";
import { useCurrentUser } from "../../auth/hooks/useAuth";
import { useSaleDetail, useVoidSale } from "../hooks/useSaleHistory";
import { PrintReceiptButton } from "./PrintReceiptButton";

export function SaleDetailDialog({ id, onClose }: { id: string; onClose: () => void }) {
  const { data: user } = useCurrentUser();
  const sale = useSaleDetail(id);
  const voidSale = useVoidSale();
  const [voiding, setVoiding] = useState(false);
  const [reason, setReason] = useState("");
  const data = sale.data;

  return (
    <Modal title={data?.invoiceNo ?? "Sale"} hideCancel busy={voidSale.isPending} onClose={onClose}>
      {sale.error && <p role="alert" className="text-red-700">{sale.error.message}</p>}
      {sale.isPending && <p className="text-muted">Loading...</p>}

      {data && (
        <div className="space-y-4 text-sm">
          <p className="text-muted">
            {new Date(data.createdAt).toLocaleString("en-GB")} • {data.cashierName} • {data.customerName ?? "Walk-in"}
          </p>

          {data.status === "VOIDED" && (
            <p className="rounded-lg bg-red-50 px-4 py-3 text-red-700">
              Voided by {data.voidedByName}: {data.voidReason}
            </p>
          )}

          <div>
            {data.items.map((i) => (
              <p key={i.id} className="flex justify-between gap-2">
                <span>{i.quantity} x {i.productName}</span>
                <span>{formatAmount(i.lineTotal)}</span>
              </p>
            ))}
          </div>

          <p className="flex justify-between text-lg font-bold text-ink">
            <span>Total</span><span>{formatAmount(data.total)}</span>
          </p>
          {data.payments.map((p) => (
            <p key={p.id} className="flex justify-between text-muted">
              <span>{p.method}{p.referenceNo && ` (${p.referenceNo})`}</span>
              <span>{formatAmount(p.amount)}</span>
            </p>
          ))}

          <PrintReceiptButton saleId={data.id} changeCents={0} />

          {user?.role === "ADMIN" && data.status === "COMPLETED" && (
            voiding ? (
              <form
                className="space-y-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  if (reason.trim() && !voidSale.isPending) {
                    voidSale.mutate({ id: data.id, reason }, { onSuccess: () => setVoiding(false) });
                  }
                }}
              >
                <TextField label="Void reason" value={reason} onChange={(e) => setReason(e.target.value)} autoFocus />
                <button type="submit" disabled={!reason.trim() || voidSale.isPending} className="w-full rounded-xl bg-red-600 py-3 font-semibold text-white disabled:opacity-50">
                  {voidSale.isPending ? "Voiding..." : "Confirm Void"}
                </button>
              </form>
            ) : (
              <button type="button" onClick={() => setVoiding(true)} className="w-full font-semibold text-red-600">
                Void Sale
              </button>
            )
          )}
          {voidSale.error && <p role="alert" className="text-red-700">{voidSale.error.message}</p>}
        </div>
      )}

      <Button className="mt-4 w-full" disabled={voidSale.isPending} onClick={onClose}>Close</Button>
    </Modal>
  );
}