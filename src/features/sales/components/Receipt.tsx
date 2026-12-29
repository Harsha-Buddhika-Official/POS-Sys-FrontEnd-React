import { createPortal } from "react-dom";
import { formatCents } from "../../../lib/money";
import type { ReceiptResponse } from "../types";

const money = (amount: number) => formatCents(Math.round(amount * 100));

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-2">
      <span>{label}</span>
      <span>{value}</span>
    </div>
  );
}

export function Receipt({ receipt, changeCents }: { receipt: ReceiptResponse; changeCents: number }) {
  const { sale } = receipt;

  return createPortal(
    <div className="receipt-print">
      <div className="text-center">
        <p className="text-base font-bold">{receipt.storeName}</p>
        <p>{receipt.storeAddress}</p>
        <p>{receipt.storePhone}</p>
        {receipt.printType === "REPRINT" && <p className="font-bold">** REPRINT **</p>}
        {sale.status === "VOIDED" && <p className="font-bold">** VOIDED **</p>}
      </div>
      <hr />
      <Row label="Invoice" value={sale.invoiceNo} />
      <Row label="Date" value={new Date(sale.createdAt).toLocaleString("en-GB")} />
      <Row label="Cashier" value={sale.cashierName} />
      {sale.customerName && <Row label="Customer" value={sale.customerName} />}
      <hr />
      {sale.items.map((item) => (
        <div key={item.id}>
          <p>{item.productName}</p>
          <Row label={`${item.quantity} x ${money(item.unitPrice)}`} value={money(item.lineTotal)} />
          {item.discount > 0 && <p>Discount: -{money(item.discount)}</p>}
        </div>
      ))}
      <hr />
      <Row label="Subtotal" value={money(sale.subtotal)} />
      {sale.discount > 0 && <Row label="Discount" value={`-${money(sale.discount)}`} />}
      <div className="text-sm font-bold">
        <Row label="TOTAL" value={money(sale.total)} />
      </div>
      {sale.payments.map((p) => (
        <Row key={p.id} label={p.method} value={money(p.amount)} />
      ))}
      {changeCents > 0 && <Row label="Change" value={formatCents(changeCents)} />}
      <hr />
      <p className="text-center">{receipt.footerText}</p>
    </div>,
    document.body,
  );
}