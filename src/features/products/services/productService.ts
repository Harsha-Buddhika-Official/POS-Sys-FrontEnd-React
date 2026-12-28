import { ApiError } from "../../../lib/apiError";
import { productApi } from "../api/productApi";
import type { Product, SaleProduct } from "../types";

const safeImageUrl = (url: string | null) =>
  url && /^https?:\/\//i.test(url) ? url : null;

const toSaleProduct = (p: Product): SaleProduct => ({
  id: p.id,
  sku: p.sku,
  barcode: p.barcode,
  name: p.name,
  categoryId: p.categoryId,
  categoryName: p.categoryName,
  priceCents: Math.round((p.discountPrice ?? p.sellingPrice) * 100),
  originalPriceCents: p.discountPrice == null ? null : Math.round(p.sellingPrice * 100),
  discountLabel:
    p.discountType === "PERCENTAGE" ? `${p.discountValue}% OFF`
      : p.discountType === "FIXED" ? `Rs. ${p.discountValue} OFF`
        : null,
  stock: p.stockQuantity,
  imageUrl: safeImageUrl(p.imageUrl),
});

export const productService = {
  async getSellable(): Promise<SaleProduct[]> {
    return (await productApi.getSellable()).map(toSaleProduct);
  },

  async findByBarcode(barcode: string): Promise<SaleProduct | null> {
    try {
      const p = await productApi.getByBarcode(barcode);
      return p.status === "ACTIVE" && p.stockQuantity > 0 ? toSaleProduct(p) : null;
    } catch (error) {
      if (error instanceof ApiError && error.status === 404) return null;
      throw error;
    }
  },
};