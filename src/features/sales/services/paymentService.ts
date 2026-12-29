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