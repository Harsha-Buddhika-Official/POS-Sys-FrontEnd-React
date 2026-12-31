import { useState } from "react";
import { Button } from "../../../components/ui/Button";
import { Modal } from "../../../components/ui/Modal";
import { TextField } from "../../../components/ui/TextField";
import type { Role } from "../../auth/types";
import { useCreateUser, useUpdateUser } from "../hooks/useUsers";
import { validatePassword, validateUsername } from "../services/userService";
import type { User } from "../types";

export function UserFormDialog({ user, isSelf, onClose }: { user: User | null; isSelf: boolean; onClose: () => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState(user?.fullName ?? "");
  const [role, setRole] = useState<Role>(user?.role ?? "CASHIER");
  const [formError, setFormError] = useState<string | null>(null);
  const create = useCreateUser();
  const update = useUpdateUser();
  const busy = create.isPending || update.isPending;
  const error = formError ?? create.error?.message ?? update.error?.message;

  const submit = () => {
    const invalid =
      (!fullName.trim() ? "Full name is required" : null) ??
      (user ? null : (validateUsername(username) ?? validatePassword(password, username)));
    setFormError(invalid);
    if (invalid || busy) return;
    if (user) update.mutate({ id: user.id, fullName, role }, { onSuccess: onClose });
    else create.mutate({ username, password, fullName, role }, { onSuccess: onClose });
  };

  return (
    <Modal title={user ? `Edit ${user.username}` : "New User"} busy={busy} onClose={onClose}>
      <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); submit(); }}>
        {!user && (
          <>
            <TextField label="Username" autoComplete="off" maxLength={50} value={username} onChange={(e) => setUsername(e.target.value)} />
            <TextField label="Password" type="password" autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </>
        )}
        <TextField label="Full name" maxLength={100} value={fullName} onChange={(e) => setFullName(e.target.value)} />
        <select value={role} disabled={isSelf} onChange={(e) => setRole(e.target.value as Role)} aria-label="Role" className="w-full rounded-xl border border-gray-200 bg-surface px-4 py-3">
          <option value="CASHIER">Cashier</option>
          <option value="ADMIN">Admin</option>
        </select>
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        <Button type="submit" className="w-full" disabled={busy}>Save</Button>
      </form>
    </Modal>
  );
}