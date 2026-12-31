import { useState } from "react";
import { Button } from "../../../components/ui/Button";
import { Modal } from "../../../components/ui/Modal";
import { TextField } from "../../../components/ui/TextField";
import { useCurrentUser } from "../../auth/hooks/useAuth";
import { useChangeMyPassword, useResetPassword } from "../hooks/useUsers";
import { validatePassword } from "../services/userService";
import type { User } from "../types";

export function PasswordDialog({ target, onClose }: { target?: User; onClose: () => void }) {
  const { data: me } = useCurrentUser();
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const change = useChangeMyPassword();
  const reset = useResetPassword();
  const busy = change.isPending || reset.isPending;
  const done = change.isSuccess || reset.isSuccess;
  const error = formError ?? change.error?.message ?? reset.error?.message;

  const submit = () => {
    const invalid =
      validatePassword(next, target?.username ?? me?.username ?? "") ??
      (next !== confirm ? "Passwords do not match" : null);
    setFormError(invalid);
    if (invalid || busy) return;
    if (target) reset.mutate({ id: target.id, newPassword: next });
    else change.mutate({ currentPassword: current, newPassword: next });
  };

  return (
    <Modal title={target ? `Reset password: ${target.username}` : "Change Password"} busy={busy} hideCancel={done} onClose={onClose}>
      {done ? (
        <div className="space-y-4">
          <p className="text-ink">Password updated.</p>
          <Button className="w-full" onClick={onClose}>Done</Button>
        </div>
      ) : (
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); submit(); }}>
          {!target && <TextField label="Current password" type="password" autoComplete="current-password" value={current} onChange={(e) => setCurrent(e.target.value)} />}
          <TextField label="New password" type="password" autoComplete="new-password" value={next} onChange={(e) => setNext(e.target.value)} />
          <TextField label="Confirm password" type="password" autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />
          {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
          <Button type="submit" className="w-full" disabled={busy}>Save</Button>
        </form>
      )}
    </Modal>
  );
}