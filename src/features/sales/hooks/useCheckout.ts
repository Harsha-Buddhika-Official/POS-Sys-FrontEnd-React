import { useMutation, useQueryClient } from "@tanstack/react-query";
import { productKeys } from "../../products/hooks/productKeys";
import { shiftKeys } from "../../shift/hooks/shiftKeys";
import { saleService } from "../services/saleService";

export function useCheckout() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: saleService.checkout,
    // success වුණත් fail වුණත් stock, price, shift අලුතින් ගන්නවා
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: productKeys.all });
      queryClient.invalidateQueries({ queryKey: shiftKeys.current });
    },
  });
}