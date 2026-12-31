import { apiRequest } from "../../../lib/apiClient";
import type { StoreSettings, StoreSettingsRequest } from "../types";

export const storeSettingsApi = {
  get: () => apiRequest<StoreSettings>("/store-settings"),

  save: (body: StoreSettingsRequest) =>
    apiRequest<StoreSettings>("/store-settings", { method: "PUT", body }),
};