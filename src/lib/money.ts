export const centsToAmount = (cents: number) => cents / 100;

export const formatCents = (cents: number) =>
  `Rs. ${(cents / 100).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;