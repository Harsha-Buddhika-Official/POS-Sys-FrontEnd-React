import { apiRequest } from "../../../lib/apiClient";
import type { AdminProduct, Product, ProductCreateRequest, ProductUpdateRequest } from "../types";

export const productApi = {
  getSellable: () => apiRequest<Product[]>("/products/sellable"),
  getByBarcode: (barcode: string) =>
    apiRequest<Product>(`/products/barcode/${encodeURIComponent(barcode)}`),

  // admin
  getAll: () => apiRequest<AdminProduct[]>("/products"),
  create: (body: ProductCreateRequest) =>
    apiRequest<AdminProduct>("/products", { method: "POST", body }),
  update: (id: string, body: ProductUpdateRequest) =>
    apiRequest<AdminProduct>(`/products/${id}`, { method: "PUT", body }),
  restock: (id: string, quantity: number) =>
    apiRequest<AdminProduct>(`/products/${id}/restock`, { method: "PATCH", body: { quantity } }),
  setActive: (id: string, active: boolean) =>
    apiRequest<void>(`/products/${id}/${active ? "reactivate" : "deactivate"}`, { method: "PATCH" }),

  adjustStock: (id: string, quantityChange: number, note: string) =>
    apiRequest<AdminProduct>(`/products/${id}/adjust-stock`, {
      method: "PATCH",
      body: { quantityChange, note },
    }),
};