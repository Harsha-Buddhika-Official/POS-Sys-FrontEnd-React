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

export type DiscountType = "PERCENTAGE" | "FIXED";

export interface AdminProduct extends Product {
  description: string | null;
  costPrice: number;
  minimumStock: number;
}

export interface ProductForm {
  name: string;
  description: string;
  categoryId: string;
  costPrice: string;
  sellingPrice: string;
  discountType: DiscountType | "";
  discountValue: string;
  initialStock: string;
  minimumStock: string;
  imageUrl: string;
}

export interface ProductUpdateRequest {
  name: string;
  description: string | null;
  categoryId: string;
  costPrice: number;
  sellingPrice: number;
  discountType: DiscountType | null;
  discountValue: number | null;
  minimumStock: number;
  imageUrl: string | null;
}

export type ProductCreateRequest = ProductUpdateRequest & { initialStock: number };