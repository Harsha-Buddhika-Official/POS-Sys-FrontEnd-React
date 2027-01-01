import { formatAmount } from "../../../lib/money";
import type { DailySales } from "../types";

export function DailySalesChart({ days }: { days: DailySales[] }) {
  const max = Math.max(1, ...days.map((d) => d.netSales));

  return (
    <div className="flex h-48 items-end gap-px">
      {days.map((d) => (
        <div
          key={d.date}
          title={`${d.date}: ${formatAmount(d.netSales)} (${d.saleCount} sales)`}
          className="min-w-0 flex-1 rounded-t bg-primary"
          style={{ height: `${Math.max(0, (d.netSales / max) * 100)}%` }}
        />
      ))}
    </div>
  );
}