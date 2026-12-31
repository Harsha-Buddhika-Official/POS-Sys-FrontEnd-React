import { useState } from "react";
import { Button } from "../../../components/ui/Button";
import { TextField } from "../../../components/ui/TextField";
import { CategoryDialog } from "../../categories/components/CategoryDialog";
import { ProductFormDialog } from "../components/ProductFormDialog";
import { ProductTable } from "../components/ProductTable";
import { RestockDialog } from "../components/RestockDialog";
import { StatusDialog } from "../components/StatusDialog";
import { useAdminProducts } from "../hooks/useAdminProducts";
import type { AdminProduct } from "../types";
import { AdjustStockDialog } from "../components/AdjustStockDialog";

export function ProductsPage() {
  const products = useAdminProducts();
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<AdminProduct | "new" | null>(null);
  const [showCategories, setShowCategories] = useState(false);
  const [restocking, setRestocking] = useState<AdminProduct | null>(null);
  const [toggling, setToggling] = useState<AdminProduct | null>(null);
  const [adjusting, setAdjusting] = useState<AdminProduct | null>(null);

  const term = search.trim().toLowerCase();
  const filtered = (products.data ?? []).filter((p) =>
    `${p.name} ${p.sku} ${p.barcode} ${p.categoryName}`.toLowerCase().includes(term),
  );

  return (
    <main className="flex h-full flex-col gap-5 p-4 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-ink">Products</h1>
        <div className="flex gap-3">
          <button type="button" onClick={() => setShowCategories(true)} className="rounded-xl border border-primary px-5 font-semibold text-primary">
            Categories
          </button>
          <Button onClick={() => setEditing("new")}>Add Product</Button>
        </div>
      </div>
      <div className="sm:max-w-md">
        <TextField label="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      {products.error && <p role="alert" className="text-red-700">{products.error.message}</p>}
      {products.isPending && <p className="text-muted">Loading products...</p>}
      {products.data && (
        <ProductTable products={filtered} onEdit={setEditing} onRestock={setRestocking} onToggle={setToggling} onAdjust={setAdjusting} />
      )}

      {editing && <ProductFormDialog product={editing === "new" ? null : editing} onClose={() => setEditing(null)} />}
      {showCategories && <CategoryDialog onClose={() => setShowCategories(false)} />}
      {restocking && <RestockDialog product={restocking} onClose={() => setRestocking(null)} />}
      {toggling && <StatusDialog product={toggling} onClose={() => setToggling(null)} />}
      {adjusting && <AdjustStockDialog product={adjusting} onClose={() => setAdjusting(null)} />}    </main>
  );
}