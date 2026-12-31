export const saleKeys = {
  all: ["sales"] as const,
  history: (page: number) => ["sales", "history", page] as const,
  detail: (id: string) => ["sales", "detail", id] as const,
};