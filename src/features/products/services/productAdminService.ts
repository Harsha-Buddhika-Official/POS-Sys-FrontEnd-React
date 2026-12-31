import { productApi } from "../api/productApi";
import type { ProductForm, ProductUpdateRequest } from "../types";

const MONEY = /^\d+(\.\d{1,2})?$/;
const WHOLE = /^\d+$/;

export type FormErrors = Partial<Record<keyof ProductForm, string>>;

export function validateProduct(f: ProductForm, isNew: boolean): FormErrors {
  const errors: FormErrors = {};
  if (!f.name.trim()) errors.name = "Name is required";
  if (!f.categoryId) errors.categoryId = "Category is required";
  if (!MONEY.test(f.costPrice)) errors.costPrice = "Enter a valid amount";
  if (!MONEY.test(f.sellingPrice)) errors.sellingPrice = "Enter a valid amount";
  if (!WHOLE.test(f.minimumStock)) errors.minimumStock = "Enter a whole number";
  if (isNew && !WHOLE.test(f.initialStock)) errors.initialStock = "Enter a whole number";

  if (f.discountType) {
    const value = Number(f.discountValue);
    const limit = f.discountType === "PERCENTAGE" ? 100 : Number(f.sellingPrice);
    if (!MONEY.test(f.discountValue) || value <= 0 || value >= limit) {
      errors.discountValue = `Must be more than 0 and less than ${limit}`;
    }
  }
  if (f.imageUrl.trim() && !/^https?:\/\//i.test(f.imageUrl.trim())) {
    errors.imageUrl = "Must start with http:// or https://";
  }
  return errors;
}

const toRequest = (f: ProductForm): ProductUpdateRequest => ({
  name: f.name.trim(),
  description: f.description.trim() || null,
  categoryId: f.categoryId,
  costPrice: Number(f.costPrice),
  sellingPrice: Number(f.sellingPrice),
  discountType: f.discountType || null,
  discountValue: f.discountType ? Number(f.discountValue) : null,
  minimumStock: Number(f.minimumStock),
  imageUrl: f.imageUrl.trim() || null,
});

export const productAdminService = {
  getAll: () => productApi.getAll(),

  /** id = null නම් අලුත් product එකක් */
  save({ id, form }: { id: string | null; form: ProductForm }) {
    return id === null
      ? productApi.create({ ...toRequest(form), initialStock: Number(form.initialStock) })
      : productApi.update(id, toRequest(form));
  },

  restock: ({ id, quantity }: { id: string; quantity: number }) =>
    productApi.restock(id, quantity),

  setActive: ({ id, active }: { id: string; active: boolean }) =>
    productApi.setActive(id, active),

  adjustStock: ({ id, change, note }: { id: string; change: number; note: string }) =>
    productApi.adjustStock(id, change, note.trim()),
};