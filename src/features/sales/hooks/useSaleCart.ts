import { useQuery, useQueryClient } from "@tanstack/react-query";
import type { Customer } from "../../customers/types";
import type { SaleProduct } from "../../products/types";
import { addLine, changeLine } from "../services/cartService";
import type { CartLine } from "../types";

interface Draft {
  lines: CartLine[];
  customer: Customer | null;
}

export const saleDraftKey = ["sale-draft"] as const;
const EMPTY: Draft = { lines: [], customer: null };

export function useSaleCart() {
  const queryClient = useQueryClient();
  const { data } = useQuery({
    queryKey: saleDraftKey,
    queryFn: () => EMPTY,
    initialData: EMPTY,
    enabled: false,        // server request එකක් නැහැ
    gcTime: Infinity,      // page එකෙන් ගියත් මැකෙන්නේ නැහැ
  });

  const update = (change: (draft: Draft) => Draft) =>
    queryClient.setQueryData<Draft>(saleDraftKey, (prev = EMPTY) => change(prev));

  return {
    lines: data.lines,
    customer: data.customer,
    add: (product: SaleProduct) => update((d) => ({ ...d, lines: addLine(d.lines, product) })),
    changeQuantity: (id: string, delta: number) =>
      update((d) => ({ ...d, lines: changeLine(d.lines, id, delta) })),
    setCustomer: (customer: Customer | null) => update((d) => ({ ...d, customer })),
    clear: () => update(() => EMPTY),
  };
}