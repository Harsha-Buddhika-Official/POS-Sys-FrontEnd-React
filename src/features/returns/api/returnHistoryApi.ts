import { apiRequest } from "../../../lib/apiClient";
import type { PagedResponse, ReturnDetail, ReturnSummary } from "../types";

export const returnHistoryApi = {
  getPage: (page: number, size: number) =>
    apiRequest<PagedResponse<ReturnSummary>>(`/returns?page=${page}&size=${size}`),

  getById: (id: string) => apiRequest<ReturnDetail>(`/returns/${id}`),
};