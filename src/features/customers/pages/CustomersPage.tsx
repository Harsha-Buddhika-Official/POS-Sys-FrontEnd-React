import { useState } from "react";
import { Button } from "../../../components/ui/Button";
import { TextField } from "../../../components/ui/TextField";
import { useCurrentUser } from "../../auth/hooks/useAuth";
import { CustomerFormDialog } from "../components/CustomerFormDialog";
import { CustomerStatusDialog } from "../components/CustomerStatusDialog";
import { useCustomers } from "../hooks/useCustomers";
import type { Customer } from "../types";

export function CustomersPage() {
  const { data: user } = useCurrentUser();
  const customers = useCustomers();
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<Customer | "new" | null>(null);
  const [toggling, setToggling] = useState<Customer | null>(null);
  const isAdmin = user?.role === "ADMIN";

  const term = search.trim().toLowerCase();
  const rows = (customers.data ?? []).filter((c) =>
    `${c.name} ${c.phone ?? ""} ${c.email ?? ""}`.toLowerCase().includes(term),
  );

  return (
    <main className="flex h-full flex-col gap-5 p-4 md:p-6">
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-ink">Customers</h1>
        <Button onClick={() => setEditing("new")}>Add Customer</Button>
      </div>
      <div className="sm:max-w-md">
        <TextField label="Search" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      {customers.error && <p role="alert" className="text-red-700">{customers.error.message}</p>}
      {customers.isPending && <p className="text-muted">Loading...</p>}

      <div className="min-h-0 flex-1 overflow-auto rounded-2xl border border-gray-200">
        <table className="w-full min-w-160 text-left text-sm">
          <thead className="sticky top-0 bg-surface text-xs uppercase text-muted">
            <tr>{["Name", "Phone", "Email", "Status", ""].map((h) => <th key={h} className="px-4 py-3">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {rows.map((c) => (
              <tr key={c.id} className={c.status === "ACTIVE" ? "" : "opacity-60"}>
                <td className="px-4 py-3 font-medium text-ink">{c.name}</td>
                <td className="px-4 py-3">{c.phone ?? "-"}</td>
                <td className="px-4 py-3">{c.email ?? "-"}</td>
                <td className="px-4 py-3">{c.status === "ACTIVE" ? "Active" : "Inactive"}</td>
                <td className="whitespace-nowrap px-4 py-3 text-right">
                  {isAdmin && (
                    <>
                      <button type="button" onClick={() => setEditing(c)} className="mr-4 font-semibold text-primary">Edit</button>
                      <button type="button" onClick={() => setToggling(c)} className="text-muted underline">
                        {c.status === "ACTIVE" ? "Deactivate" : "Activate"}
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editing && <CustomerFormDialog customer={editing === "new" ? null : editing} onClose={() => setEditing(null)} />}
      {toggling && <CustomerStatusDialog customer={toggling} onClose={() => setToggling(null)} />}
    </main>
  );
}