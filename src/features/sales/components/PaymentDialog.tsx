import { Button } from "../../../components/ui/Button";
import { Modal } from "../../../components/ui/Modal";
import { formatCents } from "../../../lib/money";
import { useCheckout } from "../hooks/useCheckout";
import type { CartLine, SaleResponse } from "../types";
import { PaymentForm } from "./PaymentForm";
import { PrintReceiptButton } from "./PrintReceiptButton";

export function SaleSuccess({ sale, onDone }: { sale: SaleResponse; onDone: () => void }) {
  const changeCents = Math.round((sale.changeGiven ?? 0) * 100);
  return (
    <div className="space-y-3 text-center">
      <p className="text-muted">{sale.invoiceNo}</p>
      <p className="text-4xl font-bold text-ink">{formatCents(Math.round(sale.total * 100))}</p>
      {changeCents > 0 && <p className="text-2xl font-bold text-primary">Change: {formatCents(changeCents)}</p>}
      <PrintReceiptButton saleId={sale.id} changeCents={changeCents} />
      <Button className="w-full" onClick={onDone}>Done</Button>
    </div>
  );
}

interface Props {
  lines: CartLine[];
  totalCents: number;
  onPaid: () => void;
  onClose: () => void;
  customerId?: string;
}

export function PaymentDialog({ lines, totalCents, onPaid, onClose, customerId }: Props) {
  const checkout = useCheckout();

  return (
    <Modal title={checkout.data ? "Sale Complete" : "Payment"} busy={checkout.isPending} hideCancel={!!checkout.data} onClose={onClose}>
      {checkout.data ? (
        <SaleSuccess sale={checkout.data} onDone={onClose} />
      ) : (
        <PaymentForm
          totalCents={totalCents}
          isPending={checkout.isPending}
          error={checkout.error}
          onConfirm={(payment) => checkout.mutate({ lines, payment, customerId }, { onSuccess: onPaid })}
        />
      )}
    </Modal>
  );
}