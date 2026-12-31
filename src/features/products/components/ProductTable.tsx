import { formatCents } from "../../../lib/money";
import type { AdminProduct } from "../types";

interface Props {
  products: AdminProduct[];
  onRestock: (product: AdminProduct) => void;
  onToggle: (product: AdminProduct) => void;
  onEdit: (product: AdminProduct) => void;
  onAdjust: (product: AdminProduct) => void;
}

const money = (n: number) => formatCents(Math.round(n * 100));
const HEADERS = ["Product", "Category", "Cost", "Price", "Stock", "Status", ""];

export function ProductTable({ products, onRestock, onToggle, onEdit, onAdjust }: Props) {
  return (
    <div className="min-h-0 flex-1 overflow-auto rounded-2xl border border-gray-200">
      <table className="w-full min-w-200 text-left text-sm">
        <thead className="sticky top-0 bg-surface text-xs uppercase text-muted">
          <tr>{HEADERS.map((h) => <th key={h} className="px-4 py-3">{h}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {products.map((p) => {
            const active = p.status === "ACTIVE";
            const low = p.stockQuantity <= p.minimumStock;

            return (
              <tr key={p.id} className={active ? "" : "opacity-60"}>
                <td className="px-4 py-3">
                  <p className="font-medium text-ink">{p.name}</p>
                  <p className="text-xs text-muted">{p.sku} • {p.barcode}</p>
                </td>
                <td className="px-4 py-3">{p.categoryName}</td>
                <td className="px-4 py-3">{money(p.costPrice)}</td>
                <td className="px-4 py-3">
                  <p className="font-semibold text-primary-dark">{money(p.discountPrice ?? p.sellingPrice)}</p>
                  {p.discountPrice != null && (
                    <p className="text-xs text-gray-400 line-through">{money(p.sellingPrice)}</p>
                  )}
                </td>
                <td className={`px-4 py-3 ${low ? "font-bold text-red-700" : ""}`}>
                  {p.stockQuantity}{low && " (Low)"}
                </td>
                <td className="px-4 py-3">{active ? "Active" : "Inactive"}</td>
                <td className="whitespace-nowrap px-4 py-3 text-right">
                  <button type="button" onClick={() => onEdit(p)} className="mr-4 font-semibold text-primary">
                    Edit
                  </button>
                  <button type="button" disabled={!active} onClick={() => onRestock(p)} className="mr-4 font-semibold text-primary disabled:opacity-40">
                    Restock
                  </button>
                  <button type="button" onClick={() => onAdjust(p)} className="mr-4 font-semibold text-primary">
                    Adjust
                  </button>
                  <button type="button" onClick={() => onToggle(p)} className="text-muted underline">
                    {active ? "Deactivate" : "Activate"}
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}