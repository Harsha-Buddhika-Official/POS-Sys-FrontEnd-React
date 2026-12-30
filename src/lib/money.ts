export const centsToAmount = (cents: number) => cents / 100;

export const formatCents = (cents: number) =>
  `Rs. ${(cents / 100).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

// backend එකෙන් එන rupee amount එකක් format කරන්න 
export const formatAmount = (amount: number) => formatCents(Math.round(amount * 100));