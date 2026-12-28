import { useState } from "react";
import type { SaleProduct } from "../types";

export function useProductFilter(products: SaleProduct[]) {
  const [search, setSearch] = useState("");
  const [categoryId, setCategoryId] = useState<string | null>(null); // null = All

  const term = search.trim().toLowerCase();

  const filtered = products.filter(
    (p) =>
      (categoryId === null || p.categoryId === categoryId) &&
      (term === "" ||
        p.name.toLowerCase().includes(term) ||
        p.sku.toLowerCase().includes(term) ||
        p.barcode === term),
  );

  return { search, setSearch, categoryId, setCategoryId, filtered };
}