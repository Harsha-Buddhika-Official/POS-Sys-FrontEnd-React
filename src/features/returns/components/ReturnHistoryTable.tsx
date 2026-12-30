import { formatAmount } from "../../../lib/money";
import { REASONS } from "../reasons";
import type { ReturnSummary } from "../types";

const HEADERS = ["Date", "Original", "Exchange", "Reason", "Cashier", "Credited", "Paid", ""];

export function ReturnHistoryTable({ rows, onView }: { rows: ReturnSummary[]; onView: (id: string) => void }) {
  return (
    <div className="min-h-0 flex-1 overflow-auto rounded-2xl border border-gray-200">
      <table className="w-full min-w-200 text-left text-sm">
        <thead className="sticky top-0 bg-surface text-xs uppercase text-muted">
          <tr>{HEADERS.map((h) => <th key={h} className="px-4 py-3">{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {rows.map((r) => (
            <tr key={r.id}>
              <td className="px-4 py-3">{new Date(r.createdAt).toLocaleString("en-GB")}</td>
              <td className="px-4 py-3">{r.originalInvoiceNo}</td>
              <td className="px-4 py-3">{r.exchangeInvoiceNo}</td>
              <td className="px-4 py-3">{REASONS[r.reason]}</td>
              <td className="px-4 py-3">{r.cashierName}</td>
              <td className="px-4 py-3">{formatAmount(r.totalCredited)}</td>
              <td className="px-4 py-3 font-semibold text-primary-dark">{formatAmount(r.amountPaid)}</td>
              <td className="px-4 py-3 text-right">
                <button type="button" onClick={() => onView(r.id)} className="font-semibold text-primary">View</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}