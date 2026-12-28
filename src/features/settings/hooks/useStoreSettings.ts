import { useQuery } from "@tanstack/react-query";
import { storeSettingsService } from "../services/storeSettingsService";

export const storeSettingsKeys = {
  all: ["store-settings"] as const,
};

export function useStoreSettings() {
  return useQuery({
    queryKey: storeSettingsKeys.all,
    queryFn: storeSettingsService.get,
  });
}