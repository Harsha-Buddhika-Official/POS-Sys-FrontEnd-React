import type { ReturnReason } from "./types";

export const REASONS: Record<ReturnReason, string> = {
  DEFECTIVE: "Defective (not restocked)",
  WRONG_ITEM: "Wrong item",
  CUSTOMER_CHANGED_MIND: "Customer changed mind",
  OTHER: "Other",
};