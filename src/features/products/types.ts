export interface Product {
  id: string;
  sku: string;
  barcode: string | null;
  name: string;
  categoryId: string;
  categoryName: string;
  sellingPrice: number;
  stockQuantity: number;
  status: "ACTIVE" | "INACTIVE";
  imageUrl: string | null;
  discountType: "PERCENTAGE" | "FIXED" | null;
  discountValue: number | null;
  discountPrice: number | null;
}

export interface SaleProduct {
  id: string;
  sku: string;
  barcode: string | null;
  name: string;
  categoryId: string;
  categoryName: string;
  priceCents: number;
  stock: number;
  imageUrl: string | null;
  originalPriceCents: number | null;
  discountLabel: string | null;
}