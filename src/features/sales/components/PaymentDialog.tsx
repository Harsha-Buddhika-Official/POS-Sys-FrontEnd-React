import { useEffect, useRef, useState } from "react";
import { Button } from "../../../components/ui/Button";
import { NumericKeypad } from "../../../components/ui/NumericKeypad";
import { ApiError } from "../../../lib/apiError";
import { formatCents } from "../../../lib/money";
import { useCheckout } from "../hooks/useCheckout";
import { checkPayment } from "../services/paymentService";
import type { CartLine } from "../types";
import { PrintReceiptButton } from "./PrintReceiptButton";

type Mode = "CASH" | "CARD" | "SPLIT";

interface Props {
  lines: CartLine[];
  totalCents: number;
  onPaid: () => void;
  onClose: () => void;
}

export function PaymentDialog({ lines, totalCents, onPaid, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [mode, setMode] = useState<Mode>("CASH");
  const [field, setField] = useState<"cash" | "card">("cash");
  const [cash, setCash] = useState("");
  const [card, setCard] = useState("");
  const [exact, setExact] = useState(false);
  const [cardRef, setCardRef] = useState("");
  const checkout = useCheckout();

  useEffect(() => ref.current?.showModal(), []);

  const cardCents = mode === "CARD" ? totalCents : mode === "SPLIT" ? Number(card) * 100 : 0;
  const cashCents = mode === "CARD" ? 0 : exact ? totalCents - cardCents : Number(cash) * 100;
  const payment = { cashCents, cardCents, cardRef };
  const { error, changeCents } = checkPayment(totalCents, payment);
  const editingCard = mode === "SPLIT" && field === "card";

  const changeMode = (next: Mode) => {
    setMode(next);
    setField(next === "SPLIT" ? "card" : "cash");
    setCash("");
    setCard("");
    setExact(false);
    checkout.reset();
  };

  const type = (value: string) => {
    setExact(false);
    if (editingCard) setCard(value);
    else setCash(value);
  };

  const amountBox = (key: "cash" | "card", label: string, cents: number) => (
    <button
      type="button"
      onClick={() => setField(key)}
      className={`flex-1 rounded-xl border-2 bg-surface p-3 ${mode !== "SPLIT" || field === key ? "border-primary" : "border-transparent"}`}
    >
      <span className="block text-xs font-semibold uppercase text-muted">{label}</span>
      <span className="text-2xl font-bold text-ink">{formatCents(cents)}</span>
    </button>
  );

  const sale = checkout.data;
  const connectionLost = checkout.error instanceof ApiError && checkout.error.status === 0;

  return (
    <dialog
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        if (!checkout.isPending) onClose();
      }}
      className="m-auto max-h-[95dvh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-3xl bg-white p-6 shadow-xl backdrop:bg-black/40"
    >
      {sale ? (
        <div className="space-y-3 text-center">
          <h2 className="text-2xl font-bold text-ink">Sale Complete</h2>
          <p className="text-muted">{sale.invoiceNo}</p>
          <p className="text-4xl font-bold text-ink">{formatCents(Math.round(sale.total * 100))}</p>
          {!!sale.changeGiven && (
            <p className="text-2xl font-bold text-primary">
              Change: {formatCents(Math.round(sale.changeGiven * 100))}
            </p>
          )}
          <PrintReceiptButton saleId={sale.id} changeCents={Math.round((sale.changeGiven ?? 0) * 100)} />
          <Button className="w-full" autoFocus onClick={onClose}>New Sale</Button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="text-center">
            <p className="text-muted">Amount due</p>
            <p className="text-4xl font-bold text-ink">{formatCents(totalCents)}</p>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {(["CASH", "CARD", "SPLIT"] as const).map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={mode === m}
                disabled={checkout.isPending}
                onClick={() => changeMode(m)}
                className={`rounded-full border py-2 font-medium ${mode === m ? "border-primary bg-primary text-white" : "border-gray-200 text-ink"}`}
              >
                {m === "CASH" ? "Cash" : m === "CARD" ? "Card" : "Split"}
              </button>
            ))}
          </div>

          {mode !== "CARD" && (
            <>
              <div className="flex gap-2">
                {mode === "SPLIT" && amountBox("card", "Card", cardCents)}
                {amountBox("cash", "Cash received", cashCents)}
              </div>
              {!editingCard && (
                <button type="button" className="w-full text-sm font-semibold text-primary" onClick={() => setExact(true)}>
                  Exact amount
                </button>
              )}
              <NumericKeypad value={editingCard ? card : cash} onChange={type} disabled={checkout.isPending} />
            </>
          )}

          {mode !== "CASH" && (
            <>
              <p className="text-sm text-muted">
                Charge {formatCents(cardCents)} on the card machine, then confirm after it is approved.
              </p>
              <input
                value={cardRef}
                onChange={(e) => setCardRef(e.target.value)}
                maxLength={50}
                placeholder="Slip reference no. (optional)"
                aria-label="Card slip reference number"
                className="w-full rounded-xl border border-gray-200 bg-surface px-4 py-3 text-ink outline-none focus:border-primary"
              />
            </>
          )}

          <p className="text-center font-semibold text-ink">Change: {formatCents(changeCents)}</p>

          {checkout.error && (
            <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
              {connectionLost
                ? "Connection lost. The sale may already be saved. Check before trying again."
                : checkout.error.message}
            </p>
          )}

          <Button
            className="w-full"
            disabled={!!error || checkout.isPending}
            onClick={() => checkout.mutate({ lines, payment }, { onSuccess: onPaid })}
          >
            {checkout.isPending ? "Processing..." : "Confirm Payment"}
          </Button>
          <button type="button" className="w-full text-sm text-muted" disabled={checkout.isPending} onClick={onClose}>
            Cancel
          </button>
        </div>
      )}
    </dialog>
  );
}