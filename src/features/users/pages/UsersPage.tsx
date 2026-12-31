import { useState } from "react";
import { Button } from "../../../components/ui/Button";
import { useCurrentUser } from "../../auth/hooks/useAuth";
import { PasswordDialog } from "../components/PasswordDialog";
import { UserFormDialog } from "../components/UserFormDialog";
import { useSetUserActive, useUsers } from "../hooks/useUsers";
import type { User } from "../types";

export function UsersPage() {
  const { data: me } = useCurrentUser();
  const users = useUsers();
  const setActive = useSetUserActive();
  const [editing, setEditing] = useState<User | "new" | null>(null);
  const [resetting, setResetting] = useState<User | null>(null);
  const error = users.error ?? setActive.error;

  const toggle = (u: User) => {
    const active = u.status !== "ACTIVE";
    if (active || window.confirm(`Deactivate ${u.username}?`)) setActive.mutate({ id: u.id, active });
  };

  return (
    <main className="h-full space-y-5 overflow-auto p-4 md:p-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-ink">Users</h1>
        <Button onClick={() => setEditing("new")}>Add User</Button>
      </div>
      {error && <p role="alert" className="text-red-700">{error.message}</p>}
      {users.isPending && <p className="text-muted">Loading...</p>}
      <ul className="divide-y divide-gray-100 rounded-2xl border border-gray-200">
        {users.data?.map((u) => (
          <li key={u.id} className="flex flex-wrap items-center gap-4 p-4">
            <div className={`flex-1 ${u.status === "ACTIVE" ? "" : "opacity-50"}`}>
              <p className="font-medium text-ink">{u.fullName}</p>
              <p className="text-sm text-muted">{u.username} • {u.role} • {u.status}</p>
            </div>
            <button type="button" className="font-semibold text-primary" onClick={() => setEditing(u)}>Edit</button>
            {u.id !== me?.id && (
              <>
                <button type="button" className="text-primary" onClick={() => setResetting(u)}>Reset password</button>
                <button type="button" className="text-muted underline" disabled={setActive.isPending} onClick={() => toggle(u)}>
                  {u.status === "ACTIVE" ? "Deactivate" : "Activate"}
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
      {editing && <UserFormDialog user={editing === "new" ? null : editing} isSelf={editing !== "new" && editing.id === me?.id} onClose={() => setEditing(null)} />}
      {resetting && <PasswordDialog target={resetting} onClose={() => setResetting(null)} />}
    </main>
  );
}