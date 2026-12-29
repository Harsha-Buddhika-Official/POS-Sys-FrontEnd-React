import { useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { Button } from "../ui/Button";

interface Props {
  isPending: boolean;
  error: string | undefined;
  onLogout: () => void;
  onCancel: () => void;
}

export function LogoutDialog({ isPending, error, onLogout, onCancel }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const navigate = useNavigate();

  useEffect(() => ref.current?.showModal(), []);

  return (
    <dialog
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        if (!isPending) onCancel();
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-sm rounded-3xl bg-white p-6 text-center shadow-xl backdrop:bg-black/40"
    >
      <h2 className="text-xl font-bold text-ink">Your shift is still open</h2>
      <p className="mt-2 text-muted">Close the shift before you leave if your work is finished.</p>
      {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}

      <div className="mt-6 space-y-3">
        <Button
          className="w-full"
          autoFocus
          disabled={isPending}
          onClick={() => {
            onCancel();
            navigate("/shift/close");
          }}
        >
          Close Shift
        </Button>
        <button
          type="button"
          disabled={isPending}
          onClick={onLogout}
          className="w-full rounded-xl border border-primary py-3 font-semibold text-primary disabled:opacity-50"
        >
          {isPending ? "Logging out..." : "Logout only (keep shift open)"}
        </button>
        <button type="button" disabled={isPending} onClick={onCancel} className="w-full text-sm text-muted">
          Cancel
        </button>
      </div>
    </dialog>
  );
}