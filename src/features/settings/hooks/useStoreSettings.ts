import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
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

export function useSaveStoreSettings() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: storeSettingsService.save,
    onSuccess: (settings) => {
      queryClient.setQueryData(storeSettingsKeys.all, settings);
    },
  });
}