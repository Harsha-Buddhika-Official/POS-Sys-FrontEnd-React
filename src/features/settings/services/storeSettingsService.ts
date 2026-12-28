import { ApiError } from "../../../lib/apiError";
import { storeSettingsApi } from "../api/storeSettingsApi";
import type { StoreSettings } from "../types";

export const storeSettingsService = {
  /** null = admin තාම store settings හදලා නැහැ */
  async get(): Promise<StoreSettings | null> {
    try {
      return await storeSettingsApi.get();
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) return null;
      throw error;
    }
  },
};