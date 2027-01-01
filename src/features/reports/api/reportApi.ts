import { apiRequest } from "../../../lib/apiClient";
import type { DailySales, DateRange, LowStock, Profit, SalesSummary, TopProduct } from "../types";

const query = (params: Record<string, string>) => new URLSearchParams(params).toString();

export const reportApi = {
  salesSummary: ({ from, to }: DateRange) =>
    apiRequest<SalesSummary>(`/reports/sales-summary?${query({ from, to })}`),

  dailySales: ({ from, to }: DateRange) =>
    apiRequest<DailySales[]>(`/reports/daily-sales?${query({ from, to })}`),

  topProducts: ({ from, to }: DateRange, limit: number) =>
    apiRequest<TopProduct[]>(`/reports/top-products?${query({ from, to, limit: String(limit) })}`),

  profit: ({ from, to }: DateRange) =>
    apiRequest<Profit>(`/reports/profit?${query({ from, to })}`),

  lowStock: () => apiRequest<LowStock[]>("/reports/low-stock"),
};