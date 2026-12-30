export const customerKeys = {
  all: ["customers"] as const,
  list: ["customers", "list"] as const,
  search: (term: string) => ["customers", "search", term] as const,
};