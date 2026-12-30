import { useState, type ComponentProps } from "react";
import { Button } from "../../../components/ui/Button";
import { Modal } from "../../../components/ui/Modal";
import { TextField } from "../../../components/ui/TextField";
import { useSaveCustomer } from "../hooks/useCustomers";
import { validateCustomer } from "../services/customerService";
import type { Customer, CustomerForm } from "../types";

export function CustomerFormDialog({ customer, onClose }: { customer: Customer | null; onClose: () => void }) {
  const [form, setForm] = useState<CustomerForm>({
    name: customer?.name ?? "",
    phone: customer?.phone ?? "",
    email: customer?.email ?? "",
    address: customer?.address ?? "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof CustomerForm, string>>>({});
  const save = useSaveCustomer();

  const field = (key: keyof CustomerForm, label: string, extra?: ComponentProps<"input">) => (
    <div>
      <TextField label={label} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} {...extra} />
      {errors[key] && <p className="mt-1 text-xs text-red-700">{errors[key]}</p>}
    </div>
  );

  const handleSubmit: ComponentProps<"form">["onSubmit"] = (e) => {
    e.preventDefault();
    const found = validateCustomer(form);
    setErrors(found);
    if (Object.keys(found).length === 0 && !save.isPending) {
      save.mutate({ id: customer?.id ?? null, form }, { onSuccess: onClose });
    }
  };

  return (
    <Modal title={customer ? "Edit Customer" : "New Customer"} busy={save.isPending} onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {field("name", "Name", { maxLength: 150, autoFocus: true })}
        {field("phone", "Phone", { inputMode: "tel" })}
        {field("email", "Email (optional)", { type: "email" })}
        {field("address", "Address (optional)")}
        {save.error && <p role="alert" className="text-sm text-red-700">{save.error.message}</p>}
        <Button type="submit" className="w-full" disabled={save.isPending}>
          {save.isPending ? "Saving..." : "Save"}
        </Button>
      </form>
    </Modal>
  );
}