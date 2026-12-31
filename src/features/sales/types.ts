import type { SaleProduct } from "../products/types";

export interface CartLine {
  product: SaleProduct;
  quantity: number;
}

export type PaymentMethod = "CASH" | "CARD" | "OTHER";

export interface PaymentRequest {
  method: PaymentMethod;
  amount: number;
  referenceNo?: string;
}

export interface CreateSaleRequest {
  customerId?: string;
  items: { productId: string; quantity: number }[];
  payments: PaymentRequest[];
}

export interface SaleItemResponse {
  id: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  discount: number;
  lineTotal: number;
}

export interface SaleResponse {
  id: string;
  invoiceNo: string;
  status: "COMPLETED" | "VOIDED";
  cashierName: string;
  customerName: string | null;
  subtotal: number;
  discount: number;
  total: number;
  items: SaleItemResponse[];
  payments: { id: string; method: PaymentMethod; amount: number; referenceNo: string | null }[];
  changeGiven: number | null;
  createdAt: string;
  voidReason?: string;
  voidedByName?: string;
  voidedAt?: string;
}

export interface ReceiptResponse {
  printType: "ORIGINAL" | "REPRINT";
  printedAt: string;
  storeName: string;
  storeAddress: string | null;
  storePhone: string | null;
  footerText: string | null;
  sale: SaleResponse;
}

// අන්තිමට
export interface SaleSummary {
  id: string;
  invoiceNo: string;
  status: "COMPLETED" | "VOIDED";
  customerName: string | null;
  cashierName: string;
  total: number;
  createdAt: string;
}