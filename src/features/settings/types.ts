export interface StoreSettings {
  storeName: string;
  address?: string;
  phone?: string;
  cashDrawerEnabled: boolean;
  receiptFooterText?: string;
  updatedAt: string;
}

export interface StoreSettingsRequest {
  storeName: string;
  address: string;
  phone: string;
  cashDrawerEnabled: boolean;
  receiptFooterText: string;
}