import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { stockMovementService } from "../services/stockMovementService";

export const stockKeys = {
  all: ["stock-movements"] as const,
  list: (page: number, productId: string) => ["stock-movements", page, productId] as const,
};

export function useStockMovements(page: number, productId: string) {
  return useQuery({
    queryKey: stockKeys.list(page, productId),
    queryFn: () => stockMovementService.getPage(page, productId),
    placeholderData: keepPreviousData,
  });
}