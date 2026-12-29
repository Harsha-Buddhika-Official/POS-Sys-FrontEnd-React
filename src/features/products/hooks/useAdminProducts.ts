import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { productAdminService } from "../services/productAdminService";
import { productKeys } from "./productKeys";

export function useAdminProducts() {
  return useQuery({
    queryKey: productKeys.admin,
    queryFn: productAdminService.getAll,
  });
}

/** admin list එකයි sale screen එකේ list එකයි දෙකම අලුත් වෙනවා */
function useRefreshProducts() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: productKeys.all });
}

export function useSaveProduct() {
  const refresh = useRefreshProducts();
  return useMutation({ mutationFn: productAdminService.save, onSettled: refresh });
}

export function useRestockProduct() {
  const refresh = useRefreshProducts();
  return useMutation({ mutationFn: productAdminService.restock, onSettled: refresh });
}

export function useSetProductActive() {
  const refresh = useRefreshProducts();
  return useMutation({ mutationFn: productAdminService.setActive, onSettled: refresh });
}