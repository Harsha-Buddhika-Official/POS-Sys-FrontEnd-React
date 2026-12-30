import type { PaymentRequest, SaleResponse } from "../sales/types";

export type ReturnReason = "DEFECTIVE" | "WRONG_ITEM" | "CUSTOMER_CHANGED_MIND" | "OTHER";

export interface ReturnLookupItem {
  saleItemId: string;
  productName: string;
  quantity: number;
  returnableQuantity: number;
  lineTotal: number;
  paidPerUnit: number;
  creditedSoFar: number;
}

export interface ReturnLookup {
  saleId: string;
  invoiceNo: string;
  customerName: string | null;
  soldAt: string;
  returnDeadline: string;
  returnable: boolean;
  notReturnableReason: string | null;
  items: ReturnLookupItem[];
}

export interface ExchangeRequest {
  saleId: string;
  reason: ReturnReason;
  returnedItems: { saleItemId: string; quantity: number }[];
  newItems: { productId: string; quantity: number }[];
  payments: PaymentRequest[];
}

export interface ExchangeResponse {
  id: string;
  totalCredited: number;
  exchangeTotal: number;
  amountPaid: number;
  exchangeSale: SaleResponse;
}