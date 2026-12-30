import { apiRequest } from "../../../lib/apiClient";
import type { ExchangeRequest, ExchangeResponse, ReturnLookup } from "../types";

export const returnApi = {
  lookup: (invoiceNo: string) =>
    apiRequest<ReturnLookup>(`/returns/lookup?invoiceNo=${encodeURIComponent(invoiceNo)}`),

  exchange: (body: ExchangeRequest) =>
    apiRequest<ExchangeResponse>("/returns/exchange", { method: "POST", body }),
};