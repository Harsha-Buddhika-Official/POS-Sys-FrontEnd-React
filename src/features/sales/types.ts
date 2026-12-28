import type { SaleProduct } from "../products/types";

export interface CartLine {
  product: SaleProduct;
  quantity: number;
}