import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { productKeys } from "../../products/hooks/productKeys";
import { saleHistoryService } from "../services/saleHistoryService";
import { saleKeys } from "./saleKeys";

export function useSaleHistory(page: number) {
  return useQuery({
    queryKey: saleKeys.history(page),
    queryFn: () => saleHistoryService.getPage(page),
    placeholderData: keepPreviousData,
  });
}

export function useSaleDetail(id: string) {
  return useQuery({
    queryKey: saleKeys.detail(id),
    queryFn: () => saleHistoryService.getById(id),
  });
}

export function useVoidSale() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: saleHistoryService.voidSale,
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: saleKeys.all });
      // void කළාම stock ආපහු එනවා
      queryClient.invalidateQueries({ queryKey: productKeys.all });
    },
  });
}