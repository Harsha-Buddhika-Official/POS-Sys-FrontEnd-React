import { apiRequest } from "../../../lib/apiClient";
import type { Customer, CustomerRequest } from "../types";

export const customerApi = {
  getAll: () => apiRequest<Customer[]>("/customers"),

  search: (term: string) =>
    apiRequest<Customer[]>(`/customers?search=${encodeURIComponent(term)}`),

  create: (body: CustomerRequest) =>
    apiRequest<Customer>("/customers", { method: "POST", body }),

  update: (id: string, body: CustomerRequest) =>
    apiRequest<Customer>(`/customers/${id}`, { method: "PUT", body }),

  setActive: (id: string, active: boolean) =>
    apiRequest<void>(`/customers/${id}/${active ? "reactivate" : "deactivate"}`, {
      method: "PATCH",
    }),
};