import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { rangeError, reportService } from "../services/reportService";
import type { DateRange } from "../types";

function useRangeReport<T>(name: string, range: DateRange, fetcher: (range: DateRange) => Promise<T>) {
  return useQuery({
    queryKey: ["reports", name, range.from, range.to],
    queryFn: () => fetcher(range),
    enabled: rangeError(range) === null,
    placeholderData: keepPreviousData,
    staleTime: 0,
  });
}

export const useSalesSummary = (range: DateRange) => useRangeReport("summary", range, reportService.salesSummary);
export const useDailySales = (range: DateRange) => useRangeReport("daily", range, reportService.dailySales);
export const useTopProducts = (range: DateRange) => useRangeReport("top", range, reportService.topProducts);
export const useProfit = (range: DateRange) => useRangeReport("profit", range, reportService.profit);

export function useLowStock() {
  return useQuery({ queryKey: ["reports", "low-stock"], queryFn: reportService.lowStock });
}