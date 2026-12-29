import { apiRequest } from "../../../lib/apiClient";
import type { CreateSaleRequest, ReceiptResponse, SaleResponse } from "../types";

export const saleApi = {
  create: (body: CreateSaleRequest) =>
    apiRequest<SaleResponse>("/sales", { method: "POST", body }),

  printReceipt: (saleId: string) =>
    apiRequest<ReceiptResponse>(`/sales/${saleId}/receipt`, { method: "POST" }),
};