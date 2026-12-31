import { ApiError } from "../../../lib/apiError";
import { storeSettingsApi } from "../api/storeSettingsApi";
import type { StoreSettings, StoreSettingsRequest } from "../types";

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

  save: (form: StoreSettingsRequest) =>
    storeSettingsApi.save({
      ...form,
      storeName: form.storeName.trim(),
      address: form.address.trim(),
      phone: form.phone.trim(),
      receiptFooterText: form.receiptFooterText.trim(),
    }),
};