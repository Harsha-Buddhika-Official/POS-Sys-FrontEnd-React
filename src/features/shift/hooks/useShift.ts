import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ApiError } from "../../../lib/apiError";
import { shiftService } from "../services/shiftService";
import { shiftKeys } from "./shiftKeys";
import { storeSettingsKeys } from "../../settings/hooks/useStoreSettings";
import { saleDraftKey } from "../../sales/hooks/useSaleCart";

export function useCurrentShift() {
  return useQuery({
    queryKey: shiftKeys.current,
    queryFn: shiftService.getCurrent,
  });
}

export function useOpenShift() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: shiftService.open,
    onSuccess: (shift) => {
      queryClient.setQueryData(shiftKeys.current, shift);
    },
    onError: (error) => {
      // 409: shift එක දැනටමත් open, නැත්නම් drawer setting එක වෙනස් වෙලා
      if (error instanceof ApiError && error.status === 409) {
        queryClient.invalidateQueries({ queryKey: shiftKeys.current });
        queryClient.invalidateQueries({ queryKey: storeSettingsKeys.all });
      }
    },
  });
}

export function useCloseShift() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: shiftService.close,
    onSuccess: () => {
      queryClient.removeQueries({ queryKey: saleDraftKey });
      queryClient.setQueryData(shiftKeys.current, null);
    }, onError: () => queryClient.invalidateQueries({ queryKey: shiftKeys.current }),
  });
}