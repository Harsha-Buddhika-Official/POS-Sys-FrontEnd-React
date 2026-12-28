import { useMutation, useQuery } from "@tanstack/react-query";
import { productService } from "../services/productService";
import { productKeys } from "./productKeys";

export function useSellableProducts() {
  return useQuery({
    queryKey: productKeys.sellable,
    queryFn: productService.getSellable,
  });
}

export function useBarcodeLookup() {
  return useMutation({ mutationFn: productService.findByBarcode });
}