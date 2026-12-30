import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { returnHistoryService } from "../services/returnHistoryService";
import { returnKeys } from "./returnKeys";

export function useReturnHistory(page: number) {
  return useQuery({
    queryKey: returnKeys.history(page),
    queryFn: () => returnHistoryService.getPage(page),
    placeholderData: keepPreviousData,
  });
}

export function useReturnDetail(id: string | null) {
  return useQuery({
    queryKey: returnKeys.detail(id ?? ""),
    queryFn: () => returnHistoryService.getById(id!),
    enabled: id !== null,
  });
}