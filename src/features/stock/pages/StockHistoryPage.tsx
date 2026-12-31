import { useState } from "react";
import { Pagination } from "../../../components/ui/Pagination";
import { useAdminProducts } from "../../products/hooks/useAdminProducts";
import { useStockMovements } from "../hooks/useStockMovements";

const HEADERS = ["Date", "Product", "Change", "Reason", "Note", "By"];

export function StockHistoryPage() {
  const [page, setPage] = useState(0);
  const [productId, setProductId] = useState("");
  const products = useAdminProducts();
  const movements = useStockMovements(page, productId);
  const error = movements.error ?? products.error;

  return (
    <main className="flex h-full flex-col gap-5 p-4 md:p-6">
      <h1 className="text-2xl font-bold text-ink">Stock History</h1>

      <select
        value={productId}
        aria-label="Filter by product"
        onChange={(e) => {
          setProductId(e.target.value);
          setPage(0); // filter වෙනස් වුණාම මුල් page එකට
        }}
        className="w-full rounded-xl border border-gray-200 bg-surface px-4 py-3 sm:max-w-md"
      >
        <option value="">All products</option>
        {products.data?.map((p) => (
          <option key={p.id} value={p.id}>{p.name} ({p.sku})</option>
        ))}
      </select>

      {error && <p role="alert" className="text-red-700">{error.message}</p>}
      {movements.isPending && <p className="text-muted">Loading...</p>}
      {movements.data?.content.length === 0 && <p className="text-muted">No stock movements</p>}

      <div className="min-h-0 flex-1 overflow-auto rounded-2xl border border-gray-200">
        <table className="w-full min-w-180 text-left text-sm">
          <thead className="sticky top-0 bg-surface text-xs uppercase text-muted">
            <tr>{HEADERS.map((h) => <th key={h} className="px-4 py-3">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {movements.data?.content.map((m) => (
              <tr key={m.id}>
                <td className="px-4 py-3">{new Date(m.createdAt).toLocaleString("en-GB")}</td>
                <td className="px-4 py-3">
                  <p className="font-medium text-ink">{m.productName}</p>
                  <p className="text-xs text-muted">{m.sku}</p>
                </td>
                <td className={`px-4 py-3 font-bold ${m.changeQty > 0 ? "text-green-700" : "text-red-700"}`}>
                  {m.changeQty > 0 ? `+${m.changeQty}` : m.changeQty}
                </td>
                <td className="px-4 py-3">{m.reason}</td>
                <td className="px-4 py-3">{m.note ?? "-"}</td>
                <td className="px-4 py-3">{m.createdByName}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination
        page={page}
        totalPages={movements.data?.page.totalPages ?? 0}
        busy={movements.isPlaceholderData}
        onChange={setPage}
      />
    </main>
  );
}