import { apiRequest } from "../../../lib/apiClient";
import type { PagedResponse } from "../../../lib/types";
import type { StockMovement } from "../types";

export const stockMovementApi = {
  getPage: (page: number, size: number, productId?: string) => {
    const params = new URLSearchParams({ page: String(page), size: String(size) });
    if (productId) params.set("productId", productId);

    return apiRequest<PagedResponse<StockMovement>>(`/stock-movements?${params}`);
  },
};