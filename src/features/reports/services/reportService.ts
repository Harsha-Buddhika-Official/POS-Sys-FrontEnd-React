import { reportApi } from "../api/reportApi";
import type { DateRange } from "../types";

const TOP_LIMIT = 5;
const DAY_MS = 24 * 60 * 60 * 1000;

/** local date එක. toISOString() UTC නිසා උදේ 5.30ට කලින් ඊයේ date එක දෙනවා */
const toDateString = (date: Date) => date.toLocaleDateString("en-CA");

export function lastDays(days: number): DateRange {
  const today = new Date();
  const from = new Date(today);
  from.setDate(today.getDate() - (days - 1)); // දෙපැත්තම inclusive
  return { from: toDateString(from), to: toDateString(today) };
}

export function rangeError({ from, to }: DateRange) {
  if (!from || !to) return "Select both dates";
  if (from > to) return "Start date is after end date";
  const days = (Date.parse(to) - Date.parse(from)) / DAY_MS + 1;
  return days > 366 ? "Maximum range is 366 days" : null;
}

export const reportService = {
  salesSummary: (range: DateRange) => reportApi.salesSummary(range),
  dailySales: (range: DateRange) => reportApi.dailySales(range),
  topProducts: (range: DateRange) => reportApi.topProducts(range, TOP_LIMIT),
  profit: (range: DateRange) => reportApi.profit(range),
  lowStock: () => reportApi.lowStock(),
};