import { apiRequest } from "../../../lib/apiClient";
import type { Category } from "../types";

export const categoryApi = {
  getActive: () => apiRequest<Category[]>("/categories/active"),
};