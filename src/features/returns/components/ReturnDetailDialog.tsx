import { Button } from "../../../components/ui/Button";
import { Modal } from "../../../components/ui/Modal";
import { formatAmount } from "../../../lib/money";
import { PrintReceiptButton } from "../../sales/components/PrintReceiptButton";
import { useReturnDetail } from "../hooks/useReturnHistory";
import { REASONS } from "../reasons";

export function ReturnDetailDialog({ id, onClose }: { id: string; onClose: () => void }) {
  const { data, error } = useReturnDetail(id);

  return (
    <Modal title="Return Details" hideCancel onClose={onClose}>
      {error && <p role="alert" className="text-red-700">{error.message}</p>}
      {!data && !error && <p className="text-muted">Loading...</p>}

      {data && (
        <div className="space-y-4 text-sm">
          <p className="text-muted">
            {data.originalInvoiceNo} → {data.exchangeSale.invoiceNo} • {data.cashierName}
          </p>
          <p>{REASONS[data.reason]} • {data.restockedToStock ? "Restocked" : "Not restocked"}</p>

          <div>
            <h3 className="font-semibold text-ink">Returned</h3>
            {data.items.map((i) => (
              <p key={i.saleItemId} className="flex justify-between">
                <span>{i.quantityReturned} x {i.productName}</span>
                <span>{formatAmount(i.creditedAmount)}</span>
              </p>
            ))}
          </div>

          <div>
            <h3 className="font-semibold text-ink">Given</h3>
            {data.exchangeSale.items.map((i) => (
              <p key={i.id} className="flex justify-between">
                <span>{i.quantity} x {i.productName}</span>
                <span>{formatAmount(i.lineTotal)}</span>
              </p>
            ))}
          </div>

          <p className="flex justify-between text-lg font-bold text-ink">
            <span>Paid</span>
            <span>{formatAmount(data.amountPaid)}</span>
          </p>
          <PrintReceiptButton saleId={data.exchangeSale.id} changeCents={0} />
        </div>
      )}

      <Button className="mt-4 w-full" onClick={onClose}>Close</Button>
    </Modal>
  );
}