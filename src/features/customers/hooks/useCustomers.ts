import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useDebouncedValue } from "../../../hooks/useDebouncedValue";
import { customerService } from "../services/customerService";
import { customerKeys } from "./customerKeys";

export function useCustomers() {
  return useQuery({
    queryKey: customerKeys.list,
    queryFn: customerService.getAll,
  });
}

/** අකුරු 2කට අඩු නම් request එකක් යන්නේ නැහැ */
export function useCustomerSearch(term: string) {
  const debounced = useDebouncedValue(term.trim());

  return useQuery({
    queryKey: customerKeys.search(debounced),
    queryFn: () => customerService.search(debounced),
    enabled: debounced.length >= 2,
  });
}

function useRefreshCustomers() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: customerKeys.all });
}

export function useSaveCustomer() {
  const refresh = useRefreshCustomers();
  return useMutation({ mutationFn: customerService.save, onSettled: refresh });
}

export function useSetCustomerActive() {
  const refresh = useRefreshCustomers();
  return useMutation({ mutationFn: customerService.setActive, onSettled: refresh });
}