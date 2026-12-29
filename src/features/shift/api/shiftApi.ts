import { apiRequest } from "../../../lib/apiClient";
import type { OpenShiftRequest, Shift } from "../types";

export const shiftApi = {
  current: () => apiRequest<Shift | undefined>("/shifts/current"),

  open: (body: OpenShiftRequest) =>
    apiRequest<Shift>("/shifts", { method: "POST", body }),

  close: (id: string, body: { closingCash?: number }) =>
    apiRequest<Shift>(`/shifts/${id}/close`, { method: "PATCH", body }),
};