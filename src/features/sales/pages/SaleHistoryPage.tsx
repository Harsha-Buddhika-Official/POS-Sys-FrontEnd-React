import { useState } from "react";
import { Pagination } from "../../../components/ui/Pagination";
import { formatAmount } from "../../../lib/money";
import { SaleDetailDialog } from "../components/SaleDetailDialog";
import { useSaleHistory } from "../hooks/useSaleHistory";

const HEADERS = ["Date", "Invoice", "Customer", "Cashier", "Total", "Status", ""];

export function SaleHistoryPage() {
  const [page, setPage] = useState(0);
  const [viewing, setViewing] = useState<string | null>(null);
  const history = useSaleHistory(page);

  return (
    <main className="flex h-full flex-col gap-5 p-4 md:p-6">
      <h1 className="text-2xl font-bold text-ink">Sales History</h1>
      {history.error && <p role="alert" className="text-red-700">{history.error.message}</p>}
      {history.isPending && <p className="text-muted">Loading...</p>}
      {history.data?.content.length === 0 && <p className="text-muted">No sales yet</p>}

      <div className="min-h-0 flex-1 overflow-auto rounded-2xl border border-gray-200">
        <table className="w-full min-w-180 text-left text-sm">
          <thead className="sticky top-0 bg-surface text-xs uppercase text-muted">
            <tr>{HEADERS.map((h) => <th key={h} className="px-4 py-3">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {history.data?.content.map((s) => (
              <tr key={s.id}>
                <td className="px-4 py-3">{new Date(s.createdAt).toLocaleString("en-GB")}</td>
                <td className="px-4 py-3">{s.invoiceNo}</td>
                <td className="px-4 py-3">{s.customerName ?? "Walk-in"}</td>
                <td className="px-4 py-3">{s.cashierName}</td>
                <td className="px-4 py-3 font-semibold">{formatAmount(s.total)}</td>
                <td className={`px-4 py-3 ${s.status === "VOIDED" ? "text-red-700" : ""}`}>{s.status}</td>
                <td className="px-4 py-3 text-right">
                  <button type="button" onClick={() => setViewing(s.id)} className="font-semibold text-primary">View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination page={page} totalPages={history.data?.page.totalPages ?? 0} busy={history.isPlaceholderData} onChange={setPage} />
      {viewing && <SaleDetailDialog id={viewing} onClose={() => setViewing(null)} />}
    </main>
  );
}