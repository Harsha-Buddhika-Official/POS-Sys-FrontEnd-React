export const returnKeys = {
  all: ["returns"] as const,
  lookup: (invoiceNo: string) => ["returns", "lookup", invoiceNo] as const,
  history: (page: number) => ["returns", "history", page] as const,
  detail: (id: string) => ["returns", "detail", id] as const,
};