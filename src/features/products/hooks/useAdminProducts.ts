import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { productAdminService } from "../services/productAdminService";
import { productKeys } from "./productKeys";

export function useAdminProducts() {
  return useQuery({
    queryKey: productKeys.admin,
    queryFn: productAdminService.getAll,
  });
}

function useRefreshProducts() {
  const queryClient = useQueryClient();
  return () => {
    queryClient.invalidateQueries({ queryKey: productKeys.all });
    queryClient.invalidateQueries({ queryKey: ["stock-movements"] });
  };
}

export function useAdjustStock() {
  const refresh = useRefreshProducts();
  return useMutation({ mutationFn: productAdminService.adjustStock, onSettled: refresh });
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