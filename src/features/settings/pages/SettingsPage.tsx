import { useState } from "react";
import { Button } from "../../../components/ui/Button";
import { TextField } from "../../../components/ui/TextField";
import { useSaveStoreSettings, useStoreSettings } from "../hooks/useStoreSettings";
import type { StoreSettings } from "../types";

function SettingsForm({ settings }: { settings: StoreSettings | null }) {
  const [form, setForm] = useState({
    storeName: settings?.storeName ?? "",
    address: settings?.address ?? "",
    phone: settings?.phone ?? "",
    cashDrawerEnabled: settings?.cashDrawerEnabled ?? true,
    receiptFooterText: settings?.receiptFooterText ?? "",
  });
  const save = useSaveStoreSettings();

  const field = (key: "storeName" | "address" | "phone" | "receiptFooterText", label: string) => (
    <TextField label={label} value={form[key]} onChange={(e) => { save.reset(); setForm({ ...form, [key]: e.target.value }); }} />
  );

  return (
    <form className="max-w-md space-y-4" onSubmit={(e) => { e.preventDefault(); if (form.storeName.trim()) save.mutate(form); }}>
      {field("storeName", "Store name")}
      {field("address", "Address")}
      {field("phone", "Phone")}
      {field("receiptFooterText", "Receipt footer")}
      <label className="flex items-center gap-3 text-ink">
        <input type="checkbox" checked={form.cashDrawerEnabled} onChange={(e) => { save.reset(); setForm({ ...form, cashDrawerEnabled: e.target.checked }); }} />
        Count cash drawer at shift start and end
      </label>
      {save.error && <p role="alert" className="text-sm text-red-700">{save.error.message}</p>}
      {save.isSuccess && <p role="status" className="text-sm text-green-700">Saved</p>}
      <Button type="submit" disabled={!form.storeName.trim() || save.isPending}>Save Settings</Button>
    </form>
  );
}

export function SettingsPage() {
  const settings = useStoreSettings();

  return (
    <main className="h-full space-y-5 overflow-auto p-4 md:p-6">
      <h1 className="text-2xl font-bold text-ink">Store Settings</h1>
      {settings.error && <p role="alert" className="text-red-700">{settings.error.message}</p>}
      {settings.isPending && <p className="text-muted">Loading...</p>}
      {settings.data !== undefined && <SettingsForm settings={settings.data} />}
    </main>
  );
}