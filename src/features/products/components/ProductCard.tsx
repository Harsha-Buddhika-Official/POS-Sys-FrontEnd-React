import Add from "@mui/icons-material/Add";
import Check from "@mui/icons-material/Check";
import Inventory2Outlined from "@mui/icons-material/Inventory2Outlined";
import { formatCents } from "../../../lib/money";
import type { SaleProduct } from "../types";

interface Props {
  product: SaleProduct;
  inCart: number;
  onAdd: (product: SaleProduct) => void;
}

export function ProductCard({ product, inCart, onAdd }: Props) {
  const selected = inCart > 0;

  return (
    <button
      type="button"
      onClick={() => onAdd(product)}
      disabled={inCart >= product.stock}
      className={`relative flex flex-col rounded-2xl border-2 bg-white p-5 text-left shadow-[0_4px_20px_rgba(0,0,0,0.06)] transition hover:-translate-y-0.5 disabled:cursor-not-allowed ${selected ? "border-primary-soft" : "border-transparent"}`}
    >
      {product.discountLabel && (
        <span className="absolute left-2 top-2 z-10 rounded-md bg-red-600 px-2 py-1 text-xs font-bold text-white">
          {product.discountLabel}
        </span>
      )}
      {selected && (
        <span className="absolute right-2 top-2 rounded-md bg-primary px-2 py-1 text-xs font-bold text-white">In Cart</span>
      )}
      <span className="flex aspect-[9/7] w-full items-center justify-center overflow-hidden rounded-xl bg-surface text-muted">
        {product.imageUrl ? (
          <img src={product.imageUrl} alt="" loading="lazy" className="size-full object-cover" />
        ) : (
          <Inventory2Outlined fontSize="large" />
        )}
      </span>
      <span className="mt-4 text-xs font-medium uppercase tracking-wide text-gray-500">{product.categoryName}</span>
      <span className="mt-1 line-clamp-2 text-ink">{product.name}</span>
      {product.stock <= 5 && <span className="text-xs text-red-700">Only {product.stock} left</span>}
      <span className="mt-auto flex w-full items-center justify-between pt-4">
        <span className="flex flex-col">
          {product.originalPriceCents !== null && (
            <span className="text-xs text-gray-400 line-through">{formatCents(product.originalPriceCents)}</span>
          )}
          <span className="font-bold text-primary-dark">{formatCents(product.priceCents)}</span>
        </span>
        <span className={`flex size-10 items-center justify-center rounded-full ${selected ? "bg-primary text-white" : "bg-orange-50 text-primary"}`}>
          {selected ? <Check /> : <Add />}
        </span>
      </span>
    </button>
  );
}