import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { productKeys } from "../../products/hooks/productKeys";
import { categoryService } from "../services/categoryService";

export const categoryKeys = {
  all: ["categories"] as const,
  active: ["categories", "active"] as const,
  list: ["categories", "list"] as const,
};

export function useActiveCategories() {
  return useQuery({
    queryKey: categoryKeys.active,
    queryFn: categoryService.getActive,
  });
}

export function useAllCategories() {
  return useQuery({
    queryKey: categoryKeys.list,
    queryFn: categoryService.getAll,
  });
}

function useRefreshCategories() {
  const queryClient = useQueryClient();
  return () => {
    queryClient.invalidateQueries({ queryKey: categoryKeys.all });
    // product එකේ categoryName එකත් වෙනස් වෙන්න පුළුවන්
    queryClient.invalidateQueries({ queryKey: productKeys.all });
  };
}

export function useSaveCategory() {
  const refresh = useRefreshCategories();
  return useMutation({ mutationFn: categoryService.save, onSettled: refresh });
}

export function useSetCategoryActive() {
  const refresh = useRefreshCategories();
  return useMutation({ mutationFn: categoryService.setActive, onSettled: refresh });
}