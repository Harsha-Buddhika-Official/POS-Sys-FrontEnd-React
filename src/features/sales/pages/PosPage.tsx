import { useEffect, useState } from "react";
import { Toast } from "../../../components/ui/Toast";
import { CategoryTabs } from "../../categories/components/CategoryTabs";
import { useActiveCategories } from "../../categories/hooks/useCategories";
import { CustomerPicker } from "../../customers/components/CustomerPicker";
import { ProductCard } from "../../products/components/ProductCard";
import { useProductFilter } from "../../products/hooks/useProductFilter";
import { useBarcodeLookup, useSellableProducts } from "../../products/hooks/useProducts";
import type { SaleProduct } from "../../products/types";
import { CartPanel } from "../components/CartPanel";
import { PaymentDialog } from "../components/PaymentDialog";
import { PosHeader } from "../components/PosHeader";
import { useSaleCart } from "../hooks/useSaleCart";
import { cartTotals } from "../services/cartService";

export function PosPage() {
  const products = useSellableProducts();
  const categories = useActiveCategories();
  const filter = useProductFilter(products.data ?? []);
  const cart = useSaleCart();
  const lookup = useBarcodeLookup();
  const [picking, setPicking] = useState(false);
  const [paying, setPaying] = useState(false);
  const [scanMessage, setScanMessage] = useState<string | null>(null);
  const [toast, setToast] = useState<{ id: number } | null>(null);
  const error = products.error ?? categories.error;

  // refresh කළාම cart එකේ price/discount/stock එකත් අලුත් වෙන්න
  const cartLines = cart.lines.map((line) => ({
    ...line,
    product: products.data?.find((p) => p.id === line.product.id) ?? line.product,
  }));

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 2000);
    return () => clearTimeout(timer);
  }, [toast]);

  const addToCart = (product: SaleProduct) => {
    cart.add(product);
    setToast({ id: Date.now() });
  };

  const handleEnter = async () => {
    const term = filter.search.trim();
    setScanMessage(null);

    if (/^\d{12}$/.test(term)) {
      filter.setSearch("");
      try {
        const product = await lookup.mutateAsync(term);
        if (product) addToCart(product);
        else setScanMessage(`No sellable product for barcode ${term}`);
      } catch (e) {
        setScanMessage(e instanceof Error ? e.message : "Barcode lookup failed");
      }
    } else if (term && filter.filtered.length === 1) {
      addToCart(filter.filtered[0]);
      filter.setSearch("");
    }
  };

  return (
    <div className="flex h-full flex-col overflow-y-auto lg:flex-row lg:overflow-hidden">
      <main className="flex h-[75dvh] min-w-0 shrink-0 flex-col gap-5 p-4 md:p-6 lg:h-full lg:flex-1 lg:shrink">
        <PosHeader
          search={filter.search}
          onSearchChange={filter.setSearch}
          onEnter={handleEnter}
          onRefresh={() => products.refetch()}
        />
        <CategoryTabs
          categories={categories.data ?? []}
          selectedId={filter.categoryId}
          onSelect={filter.setCategoryId}
          // onRefresh={() => categories.refetch()}
        />

        {scanMessage && <p role="alert" className="text-red-700">{scanMessage}</p>}
        {error && <p role="alert" className="text-red-700">{error.message}</p>}
        {products.isPending && <p className="text-muted">Loading products...</p>}
        {products.data && filter.filtered.length === 0 && (
          <p className="text-muted">No products found</p>
        )}

        <div className="grid min-h-0 flex-1 auto-rows-max grid-cols-2 gap-4 overflow-y-auto sm:grid-cols-3 2xl:grid-cols-4">
          {filter.filtered.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              inCart={cart.lines.find((l) => l.product.id === p.id)?.quantity ?? 0}
              onAdd={addToCart}
            />
          ))}
        </div>
      </main>

      <CartPanel
        lines={cartLines}
        customer={cart.customer}
        onChangeCustomer={() => setPicking(true)}
        onChangeQuantity={cart.changeQuantity}
        onClear={cart.clear}
        onCheckout={() => setPaying(true)}
      />

      {picking && (
        <CustomerPicker onSelect={cart.setCustomer} onClose={() => setPicking(false)} />
      )}
      {paying && (
        <PaymentDialog
          lines={cartLines}
          customerId={cart.customer?.id}
          totalCents={cartTotals(cartLines).total}
          onPaid={cart.clear}
          onClose={() => setPaying(false)}
        />
      )}
      {toast && <Toast message="Item added to cart" />}
    </div>
  );
}