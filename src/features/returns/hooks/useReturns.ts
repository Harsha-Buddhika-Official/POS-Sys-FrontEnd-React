import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { productKeys } from "../../products/hooks/productKeys";
import { shiftKeys } from "../../shift/hooks/shiftKeys";
import { returnService } from "../services/returnService";
import { returnKeys } from "./returnKeys";

/** invoiceNo හිස් නම් request එකක් යන්නේ නැහැ */
export function useReturnLookup(invoiceNo: string) {
  const normalized = invoiceNo.trim().toUpperCase();

  return useQuery({
    queryKey: returnKeys.lookup(normalized),
    queryFn: () => returnService.lookup(normalized),
    enabled: normalized !== "",
  });
}

export function useExchange() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: returnService.exchange,
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: returnKeys.all });
      queryClient.invalidateQueries({ queryKey: productKeys.all });
      queryClient.invalidateQueries({ queryKey: shiftKeys.current });
    },
  });
}