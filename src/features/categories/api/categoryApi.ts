import { apiRequest } from "../../../lib/apiClient";
import type { Category } from "../types";

export const categoryApi = {
  getActive: () => apiRequest<Category[]>("/categories/active"),
  getAll: () => apiRequest<Category[]>("/categories"),
  create: (name: string) =>
    apiRequest<Category>("/categories", { method: "POST", body: { name } }),
  update: (id: string, name: string) =>
    apiRequest<Category>(`/categories/${id}`, { method: "PUT", body: { name } }),
  setActive: (id: string, active: boolean) =>
    apiRequest<void>(`/categories/${id}/${active ? "reactivate" : "deactivate"}`, { method: "PATCH" }),
};