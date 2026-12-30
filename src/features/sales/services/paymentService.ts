import { centsToAmount } from "../../../lib/money";
import type { PaymentRequest } from "../types";
export interface PaymentInput {
  cashCents: number; 
  cardCents: number;
  cardRef: string;
}

export function checkPayment(totalCents: number, { cashCents, cardCents }: PaymentInput) {
  const cashDue = totalCents - cardCents;
  let error: string | null = null;

  if (cardCents > totalCents) error = "Card amount is more than the total";
  else if (cashDue === 0 && cashCents > 0) error = "Cash is not needed";
  else if (cashCents < cashDue) error = "Payment is less than the total";

  return { error, changeCents: error ? 0 : cashCents - cashDue };
}

export function toPaymentRequests({ cashCents, cardCents, cardRef }: PaymentInput): PaymentRequest[] {
  const payments: PaymentRequest[] = [];
  if (cashCents > 0) payments.push({ method: "CASH", amount: centsToAmount(cashCents) });
  if (cardCents > 0) {
    payments.push({ method: "CARD", amount: centsToAmount(cardCents), referenceNo: cardRef.trim() || undefined });
  }
  return payments;
}