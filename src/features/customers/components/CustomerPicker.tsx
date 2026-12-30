import { useState } from "react";
import { Button } from "../../../components/ui/Button";
import { Modal } from "../../../components/ui/Modal";
import { TextField } from "../../../components/ui/TextField";
import { useCustomerSearch, useSaveCustomer } from "../hooks/useCustomers";
import { validateCustomer } from "../services/customerService";
import type { Customer } from "../types";

interface Props {
  onSelect: (customer: Customer | null) => void;
  onClose: () => void;
}

export function CustomerPicker({ onSelect, onClose }: Props) {
  const [term, setTerm] = useState("");
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const results = useCustomerSearch(term);
  const save = useSaveCustomer();

  const pick = (customer: Customer | null) => {
    onSelect(customer);
    onClose();
  };

  const startAdding = () => {
    // search එකේ type කළේ number එකක් නම් phone එකට දානවා
    if (/^\+?[\d\s-]+$/.test(term)) setPhone(term);
    else setName(term);
    setAdding(true);
  };

  const addCustomer = () => {
    const form = { name, phone, email: "", address: "" };
    const errors = validateCustomer(form);
    setFormError(errors.name ?? errors.phone ?? null);
    if (!errors.name && !errors.phone && !save.isPending) {
      save.mutate({ id: null, form }, { onSuccess: pick });
    }
  };

  return (
    <Modal title={adding ? "New Customer" : "Select Customer"} busy={save.isPending} onClose={onClose}>
      {adding ? (
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); addCustomer(); }}>
          <TextField label="Name" value={name} maxLength={150} onChange={(e) => setName(e.target.value)} autoFocus />
          <TextField label="Phone" value={phone} inputMode="tel" required onChange={(e) => setPhone(e.target.value)} />
          {(formError ?? save.error?.message) && (
            <p role="alert" className="text-sm text-red-700">{formError ?? save.error?.message}</p>
          )}
          <Button type="submit" className="w-full" disabled={save.isPending}>
            {save.isPending ? "Saving..." : "Save and Select"}
          </Button>
        </form>
      ) : (
        <div className="space-y-3">
          <TextField label="Search by name or phone" value={term} onChange={(e) => setTerm(e.target.value)} autoFocus />
          {results.error && <p role="alert" className="text-sm text-red-700">{results.error.message}</p>}
          {results.data?.length === 0 && <p className="text-muted">No customers found</p>}
          <ul className="max-h-60 space-y-2 overflow-y-auto">
            {term.trim().length >= 2 && results.data?.map((c) => (
              <li key={c.id}>
                <button type="button" onClick={() => pick(c)} className="w-full rounded-lg bg-surface px-3 py-2 text-left">
                  <span className="block text-ink">{c.name}</span>
                  <span className="text-sm text-muted">{c.phone ?? "No phone"}</span>
                </button>
              </li>
            ))}
          </ul>
          <Button className="w-full" onClick={startAdding}>+ New Customer</Button>
          <button type="button" onClick={() => pick(null)} className="w-full text-sm font-semibold text-primary">
            Use Walk-in Customer
          </button>
        </div>
      )}
    </Modal>
  );
}