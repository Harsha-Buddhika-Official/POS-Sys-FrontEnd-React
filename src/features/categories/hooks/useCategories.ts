import { useQuery } from "@tanstack/react-query";
import { categoryService } from "../services/categoryService";

export const categoryKeys = {
  active: ["categories", "active"] as const,
};

export function useActiveCategories() {
  return useQuery({
    queryKey: categoryKeys.active,
    queryFn: categoryService.getActive,
  });
}