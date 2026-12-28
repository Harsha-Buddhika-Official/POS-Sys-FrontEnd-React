import { apiRequest } from "../../../lib/apiClient";
import type { StoreSettings } from "../types";

export const storeSettingsApi = {
  get: () => apiRequest<StoreSettings>("/store-settings"),
};