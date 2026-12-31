import { useState } from "react";
import { formatAmount } from "../../../lib/money";
import { DailySalesChart } from "../components/DailySalesChart";
import { StatCard } from "../components/StatCard";
import { useDailySales, useLowStock, useProfit, useSalesSummary, useTopProducts } from "../hooks/useReports";
import { lastDays, rangeError } from "../services/reportService";

const PANEL = "rounded-2xl border border-gray-200 p-5";

export function DashboardPage() {
  const [range, setRange] = useState(() => lastDays(30));
  const summary = useSalesSummary(range);
  const daily = useDailySales(range);
  const top = useTopProducts(range);
  const profit = useProfit(range);
  const lowStock = useLowStock();

  const invalid = rangeError(range);
  const error = [summary, daily, top, profit, lowStock].find((q) => q.error)?.error;
  const s = summary.data;
  const p = profit.data;

  return (
    <main className="h-full space-y-5 overflow-y-auto p-4 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-ink">Dashboard</h1>
        <div className="flex flex-wrap gap-2">
          {(["from", "to"] as const).map((key) => (
            <input
              key={key}
              type="date"
              aria-label={key === "from" ? "Start date" : "End date"}
              value={range[key]}
              onChange={(e) => setRange({ ...range, [key]: e.target.value })}
              className="rounded-xl border border-gray-200 bg-surface px-3 py-2"
            />
          ))}
        </div>
      </div>

      {invalid && <p role="alert" className="text-red-700">{invalid}</p>}
      {error && <p role="alert" className="text-red-700">{error.message}</p>}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Net sales" value={s ? formatAmount(s.netSales) : "..."} hint={s && `${s.saleCount} sales`} />
        <StatCard label="Profit" value={p ? formatAmount(p.profit) : "..."} hint={p?.marginPercent != null ? `${p.marginPercent}% margin` : undefined} />
        <StatCard label="Cash" value={s ? formatAmount(s.cashReceived) : "..."} hint={s && `Card ${formatAmount(s.cardReceived)}`} />
        <StatCard label="Discounts" value={s ? formatAmount(s.discount) : "..."} hint={s && `${s.exchangeCount} exchanges`} />
      </div>

      <section className={PANEL}>
        <h2 className="mb-4 font-semibold text-ink">Daily net sales</h2>
        <DailySalesChart days={daily.data ?? []} />
      </section>

      <div className="grid gap-5 lg:grid-cols-2">
        <section className={PANEL}>
          <h2 className="mb-3 font-semibold text-ink">Top products</h2>
          {top.data?.length === 0 && <p className="text-muted">No sales</p>}
          {top.data?.map((t) => (
            <p key={t.productId} className="flex justify-between gap-3 py-1">
              <span>{t.productName} × {t.unitsSold}</span>
              <span className="font-semibold">{formatAmount(t.netRevenue)}</span>
            </p>
          ))}
        </section>
        <section className={PANEL}>
          <h2 className="mb-3 font-semibold text-ink">Low stock</h2>
          {lowStock.data?.length === 0 && <p className="text-muted">All products are stocked</p>}
          {lowStock.data?.map((l) => (
            <p key={l.productId} className="flex justify-between gap-3 py-1">
              <span>{l.name}</span>
              <span className="font-semibold text-red-700">{l.stockQuantity} / min {l.minimumStock}</span>
            </p>
          ))}
        </section>
      </div>
    </main>
  );
}