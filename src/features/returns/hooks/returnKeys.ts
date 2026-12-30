export const returnKeys = {
  all: ["returns"] as const,
  lookup: (invoiceNo: string) => ["returns", "lookup", invoiceNo] as const,
};