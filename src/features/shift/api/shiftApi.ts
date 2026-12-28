import { apiRequest } from "../../../lib/apiClient";
import type { OpenShiftRequest, Shift } from "../types";

export const shiftApi = {
  current: () => apiRequest<Shift | undefined>("/shifts/current"),

  open: (body: OpenShiftRequest) =>
    apiRequest<Shift>("/shifts", { method: "POST", body }),
};