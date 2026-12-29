import { useState } from "react";
import { TextField } from "../../../components/ui/TextField";
import { ProductTable } from "../components/ProductTable";
import { RestockDialog } from "../components/RestockDialog";
import { StatusDialog } from "../components/StatusDialog";
import { useAdminProducts } from "../hooks/useAdminProducts";
import type { AdminProduct } from "../types";

export function ProductsPage() {
  const products = useAdminProducts();
  const [search, setSearch] = useState("");
  const [restocking, setRestocking] = useState<AdminProduct | null>(null);
  const [toggling, setToggling] = useState<AdminProduct | null>(null);

  const term = search.trim().toLowerCase();
  const filtered = (products.data ?? []).filter((p) =>
    `${p.name} ${p.sku} ${p.barcode} ${p.categoryName}`.toLowerCase().includes(term),
  );

  return (
    <main className="flex h-full flex-col gap-5 p-4 md:p-6">
      <h1 className="text-2xl font-bold text-ink">Products</h1>
      <div className="sm:max-w-md">
        <TextField label="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      {products.error && <p role="alert" className="text-red-700">{products.error.message}</p>}
      {products.isPending && <p className="text-muted">Loading products...</p>}
      {products.data && (
        <ProductTable products={filtered} onRestock={setRestocking} onToggle={setToggling} />
      )}

      {restocking && <RestockDialog product={restocking} onClose={() => setRestocking(null)} />}
      {toggling && <StatusDialog product={toggling} onClose={() => setToggling(null)} />}
    </main>
  );
}