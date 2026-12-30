import { useState } from "react";
import { Button } from "../../../components/ui/Button";
import { NumericKeypad } from "../../../components/ui/NumericKeypad";
import { ApiError } from "../../../lib/apiError";
import { formatCents } from "../../../lib/money";
import { checkPayment, type PaymentInput } from "../services/paymentService";

type Mode = "CASH" | "CARD" | "SPLIT";

interface Props {
  totalCents: number;
  isPending: boolean;
  error: Error | null;
  onConfirm: (payment: PaymentInput) => void;
}

export function PaymentForm({ totalCents, isPending, error, onConfirm }: Props) {
  const [mode, setMode] = useState<Mode>("CASH");
  const [field, setField] = useState<"cash" | "card">("cash");
  const [cash, setCash] = useState("");
  const [card, setCard] = useState("");
  const [exact, setExact] = useState(false);
  const [cardRef, setCardRef] = useState("");

  const due = totalCents > 0;
  const cardCents = !due ? 0 : mode === "CARD" ? totalCents : mode === "SPLIT" ? Number(card) * 100 : 0;
  const cashCents = !due || mode === "CARD" ? 0 : exact ? totalCents - cardCents : Number(cash) * 100;
  const payment = { cashCents, cardCents, cardRef };
  const check = checkPayment(totalCents, payment);
  const editingCard = mode === "SPLIT" && field === "card";

  const changeMode = (next: Mode) => {
    setMode(next);
    setField(next === "SPLIT" ? "card" : "cash");
    setCash("");
    setCard("");
    setExact(false);
  };

  const amountBox = (key: "cash" | "card", label: string, cents: number) => (
    <button type="button" onClick={() => setField(key)} className={`flex-1 rounded-xl border-2 bg-surface p-3 ${mode !== "SPLIT" || field === key ? "border-primary" : "border-transparent"}`}>
      <span className="block text-xs font-semibold uppercase text-muted">{label}</span>
      <span className="text-2xl font-bold text-ink">{formatCents(cents)}</span>
    </button>
  );

  return (
    <div className="space-y-4">
      <div className="text-center">
        <p className="text-muted">Amount due</p>
        <p className="text-4xl font-bold text-ink">{formatCents(totalCents)}</p>
      </div>

      {due && (
        <div className="grid grid-cols-3 gap-2">
          {(["CASH", "CARD", "SPLIT"] as const).map((m) => (
            <button key={m} type="button" aria-pressed={mode === m} disabled={isPending} onClick={() => changeMode(m)} className={`rounded-full border py-2 font-medium ${mode === m ? "border-primary bg-primary text-white" : "border-gray-200 text-ink"}`}>
              {m === "CASH" ? "Cash" : m === "CARD" ? "Card" : "Split"}
            </button>
          ))}
        </div>
      )}

      {due && mode !== "CARD" && (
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
          <NumericKeypad
            value={editingCard ? card : cash}
            disabled={isPending}
            onChange={(value) => {
              setExact(false);
              if (editingCard) setCard(value);
              else setCash(value);
            }}
          />
        </>
      )}

      {due && mode !== "CASH" && (
        <>
          <p className="text-sm text-muted">Charge {formatCents(cardCents)} on the card machine, then confirm after approval.</p>
          <input value={cardRef} onChange={(e) => setCardRef(e.target.value)} maxLength={50} placeholder="Slip reference no. (optional)" aria-label="Card slip reference number" className="w-full rounded-xl border border-gray-200 bg-surface px-4 py-3 text-ink outline-none focus:border-primary" />
        </>
      )}

      <p className="text-center font-semibold text-ink">Change: {formatCents(check.changeCents)}</p>

      {error && (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {error instanceof ApiError && error.status === 0
            ? "Connection lost. It may already be saved. Check before trying again."
            : error.message}
        </p>
      )}

      <Button className="w-full" disabled={!!check.error || isPending} onClick={() => onConfirm(payment)}>
        {isPending ? "Processing..." : "Confirm"}
      </Button>
    </div>
  );
}