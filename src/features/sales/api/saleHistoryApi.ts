import { apiRequest } from "../../../lib/apiClient";
import type { PagedResponse } from "../../../lib/types";
import type { SaleResponse, SaleSummary } from "../types";

export const saleHistoryApi = {
  getPage: (page: number, size: number) =>
    apiRequest<PagedResponse<SaleSummary>>(`/sales?page=${page}&size=${size}`),

  getById: (id: string) => apiRequest<SaleResponse>(`/sales/${id}`),

  voidSale: (id: string, reason: string) =>
    apiRequest<SaleResponse>(`/sales/${id}/void`, { method: "PATCH", body: { reason } }),
};