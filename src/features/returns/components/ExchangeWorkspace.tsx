import { useState } from "react";
import { Button } from "../../../components/ui/Button";
import { Modal } from "../../../components/ui/Modal";
import { TextField } from "../../../components/ui/TextField";
import { formatCents } from "../../../lib/money";
import { useSellableProducts } from "../../products/hooks/useProducts";
import { CartItem } from "../../sales/components/CartItem";
import { SaleSuccess } from "../../sales/components/PaymentDialog";
import { PaymentForm } from "../../sales/components/PaymentForm";
import { useCart } from "../../sales/hooks/useCart";
import { cartTotals } from "../../sales/services/cartService";
import { useExchange } from "../hooks/useReturns";
import { useReturnSelection } from "../hooks/useReturnSelection";
import type { ReturnLookup, ReturnReason } from "../types";
import { REASONS } from "../reasons";

// const REASONS: Record<ReturnReason, string> = {
//   DEFECTIVE: "Defective (not restocked)",
//   WRONG_ITEM: "Wrong item",
//   CUSTOMER_CHANGED_MIND: "Customer changed mind",
//   OTHER: "Other",
// };

export function ExchangeWorkspace({ sale, onDone }: { sale: ReturnLookup; onDone: () => void }) {
  const returns = useReturnSelection(sale.items);
  const cart = useCart();
  const products = useSellableProducts();
  const exchange = useExchange();
  const [search, setSearch] = useState("");
  const [paying, setPaying] = useState(false);

  const total = cartTotals(cart.lines).total;
  const difference = total - returns.totalCreditCents;
  const ready = sale.returnable && returns.hasItems && returns.reason !== "" && cart.lines.length > 0 && difference >= 0;
  const term = search.trim().toLowerCase();
  const matches = term
    ? (products.data ?? []).filter((p) => `${p.name} ${p.sku} ${p.barcode}`.toLowerCase().includes(term)).slice(0, 6)
    : [];

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <section className="space-y-3 rounded-2xl border border-gray-200 p-4">
        <h2 className="font-semibold text-ink">Returned items ({sale.invoiceNo})</h2>
        {!sale.returnable && !exchange.data && <p className="text-red-700">{sale.notReturnableReason}</p>}
        {sale.items.map((item) => {
          const qty = returns.selection[item.saleItemId] ?? 0;
          return (
            <div key={item.saleItemId} className="flex items-center justify-between gap-3">
              <div>
                <p className="text-ink">{item.productName}</p>
                <p className="text-xs text-muted">{item.returnableQuantity} of {item.quantity} returnable</p>
              </div>
              <input
                type="number" min={0} max={item.returnableQuantity} value={qty} disabled={!sale.returnable}
                aria-label={`Return quantity of ${item.productName}`}
                onChange={(e) => returns.setQuantity(item, Math.trunc(Number(e.target.value)))}
                className="w-20 rounded-lg border border-gray-200 px-2 py-1"
              />
            </div>
          );
        })}
        <select value={returns.reason} onChange={(e) => returns.setReason(e.target.value as ReturnReason | "")} aria-label="Return reason" className="w-full rounded-xl border border-gray-200 bg-surface px-4 py-3">
          <option value="">Select reason...</option>
          {Object.entries(REASONS).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </section>

      <section className="space-y-3 rounded-2xl border border-gray-200 p-4">
        <TextField label="Replacement items" placeholder="Search name, SKU or barcode" value={search} onChange={(e) => setSearch(e.target.value)} />
        {matches.map((p) => (
          <button key={p.id} type="button" onClick={() => { cart.add(p); setSearch(""); }} className="flex w-full justify-between rounded-lg bg-surface px-3 py-2 text-left">
            <span>{p.name}</span>
            <span className="text-primary-dark">{formatCents(p.priceCents)}</span>
          </button>
        ))}
        <ul className="space-y-2">
          {cart.lines.map((line) => <CartItem key={line.product.id} line={line} onChangeQuantity={cart.changeQuantity} />)}
        </ul>
        <p className="flex justify-between text-muted"><span>Credit</span><span>{formatCents(returns.totalCreditCents)}</span></p>
        <p className="flex justify-between text-muted"><span>New items</span><span>{formatCents(total)}</span></p>
        <p className="flex justify-between text-xl font-bold text-ink"><span>To pay</span><span>{formatCents(Math.max(difference, 0))}</span></p>
        {cart.lines.length > 0 && difference < 0 && (
          <p className="text-sm text-red-700">New items must be worth at least the credit (no cash refunds).</p>
        )}
        <Button className="w-full" disabled={!ready} onClick={() => { exchange.reset(); setPaying(true); }}>
          Continue
        </Button>
      </section>

      {paying && (
        <Modal
          title={exchange.data ? "Exchange Complete" : "Confirm Exchange"}
          busy={exchange.isPending}
          hideCancel={!!exchange.data}
          onClose={exchange.data ? onDone : () => setPaying(false)}
        >
          {exchange.data ? (
            <SaleSuccess sale={exchange.data.exchangeSale} onDone={onDone} />
          ) : (
            <PaymentForm
              totalCents={difference}
              isPending={exchange.isPending}
              error={exchange.error}
              onConfirm={(payment) => {
                if (returns.reason === "") return;
                exchange.mutate({ saleId: sale.saleId, reason: returns.reason, selection: returns.selection, lines: cart.lines, payment });
              }}
            />
          )}
        </Modal>
      )}
    </div>
  );
}