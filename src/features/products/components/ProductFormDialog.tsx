import { useState, type ComponentProps } from "react";
import { Button } from "../../../components/ui/Button";
import { Modal } from "../../../components/ui/Modal";
import { TextField } from "../../../components/ui/TextField";
import { ApiError } from "../../../lib/apiError";
import { useAllCategories } from "../../categories/hooks/useCategories";
import { useSaveProduct } from "../hooks/useAdminProducts";
import { validateProduct, type FormErrors } from "../services/productAdminService";
import type { AdminProduct, ProductForm } from "../types";

// edit කරද්දී තියෙන discount එකත් load වෙනවා, නැත්නම් PUT එකෙන් ඒක මැකෙනවා
const toForm = (p: AdminProduct | null): ProductForm => ({
  name: p?.name ?? "",
  description: p?.description ?? "",
  categoryId: p?.categoryId ?? "",
  costPrice: p ? String(p.costPrice) : "",
  sellingPrice: p ? String(p.sellingPrice) : "",
  discountType: p?.discountType ?? "",
  discountValue: p?.discountValue != null ? String(p.discountValue) : "",
  initialStock: "0",
  minimumStock: p ? String(p.minimumStock) : "0",
  imageUrl: p?.imageUrl ?? "",
});

const SELECT = "w-full rounded-xl border border-gray-200 bg-surface px-4 py-3 text-ink";

export function ProductFormDialog({ product, onClose }: { product: AdminProduct | null; onClose: () => void }) {
  const [form, setForm] = useState(() => toForm(product));
  const [errors, setErrors] = useState<FormErrors>({});
  const categories = useAllCategories();
  const save = useSaveProduct();
  const isNew = product === null;

  const serverErrors =
    save.error instanceof ApiError
      ? (save.error.details as { errors?: Record<string, string> } | null)?.errors
      : undefined;

  const set = (key: keyof ProductForm, value: string) => setForm((f) => ({ ...f, [key]: value }));

  const field = (key: keyof ProductForm, label: string, extra?: ComponentProps<"input">) => (
    <div>
      <TextField label={label} value={form[key]} onChange={(e) => set(key, e.target.value)} {...extra} />
      {(errors[key] ?? serverErrors?.[key]) && (
        <p className="mt-1 text-xs text-red-700">{errors[key] ?? serverErrors?.[key]}</p>
      )}
    </div>
  );

  const handleSubmit: ComponentProps<"form">["onSubmit"] = (e) => {
    e.preventDefault();
    if (save.isPending) return;
    const found = validateProduct(form, isNew);
    setErrors(found);
    if (Object.keys(found).length === 0) {
      save.mutate({ id: product?.id ?? null, form }, { onSuccess: onClose });
    }
  };

  return (
    <Modal title={isNew ? "Add Product" : "Edit Product"} busy={save.isPending} onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {field("name", "Name", { maxLength: 150, autoFocus: true })}
        {field("description", "Description", { maxLength: 500 })}

        <label className="block text-xs font-semibold uppercase text-muted">
          Category
          <select value={form.categoryId} onChange={(e) => set("categoryId", e.target.value)} className={`mt-2 ${SELECT}`}>
            <option value="">Select...</option>
            {categories.data
              ?.filter((c) => c.status === "ACTIVE" || c.id === product?.categoryId)
              .map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </label>
        {errors.categoryId && <p className="text-xs text-red-700">{errors.categoryId}</p>}

        <div className="grid grid-cols-2 gap-3">
          {field("costPrice", "Cost (Rs.)", { inputMode: "decimal" })}
          {field("sellingPrice", "Price (Rs.)", { inputMode: "decimal" })}
        </div>

        <label className="block text-xs font-semibold uppercase text-muted">
          Discount
          <select value={form.discountType} onChange={(e) => set("discountType", e.target.value)} className={`mt-2 ${SELECT}`}>
            <option value="">No discount</option>
            <option value="PERCENTAGE">Percentage (%)</option>
            <option value="FIXED">Fixed (Rs.)</option>
          </select>
        </label>
        {form.discountType && field("discountValue", "Discount value", { inputMode: "decimal" })}

        <div className="grid grid-cols-2 gap-3">
          {isNew && field("initialStock", "Initial stock", { inputMode: "numeric" })}
          {field("minimumStock", "Minimum stock", { inputMode: "numeric" })}
        </div>
        {field("imageUrl", "Image URL", { maxLength: 500 })}

        {save.error && <p role="alert" className="text-sm text-red-700">{save.error.message}</p>}
        <Button type="submit" className="w-full" disabled={save.isPending}>
          {save.isPending ? "Saving..." : "Save"}
        </Button>
      </form>
    </Modal>
  );
}