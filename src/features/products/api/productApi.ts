import { apiRequest } from "../../../lib/apiClient";
import type { Product } from "../types";

export const productApi = {
  getSellable: () => apiRequest<Product[]>("/products/sellable"),

  getByBarcode: (barcode: string) =>
    apiRequest<Product>(`/products/barcode/${encodeURIComponent(barcode)}`),
};