import { useMutation } from "@tanstack/react-query";
import { saleService } from "../services/saleService";

export function useReceipt() {
  return useMutation({ mutationFn: saleService.printReceipt });
}