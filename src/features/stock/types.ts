export type StockReason =
  | "INITIAL"
  | "RESTOCK"
  | "SALE"
  | "RETURN"
  | "ADJUSTMENT"
  | "VOID";

export interface StockMovement {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  changeQty: number; // + ආවා, - ගියා
  reason: StockReason;
  saleId: string | null;
  returnId: string | null;
  note: string | null;
  createdByName: string;
  createdAt: string;
}