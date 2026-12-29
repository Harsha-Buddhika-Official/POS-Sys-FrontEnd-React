import { useState } from "react";
import { Link, Navigate } from "react-router";
import { AuthLayout } from "../../../components/layout/AuthLayout";
import { Button } from "../../../components/ui/Button";
import { FullScreenMessage } from "../../../components/ui/FullScreenMessage";
import { NumericKeypad } from "../../../components/ui/NumericKeypad";
import { formatCents } from "../../../lib/money";
import { useLogout } from "../../auth/hooks/useAuth";
import { useCloseShift, useCurrentShift } from "../hooks/useShift";

export function CloseShiftPage() {
  const [digits, setDigits] = useState("");
  const [confirming, setConfirming] = useState(false);
  const shift = useCurrentShift();
  const closeShift = useCloseShift();
  const logout = useLogout();

  if (closeShift.isSuccess) {
    return (
      <AuthLayout>
        <div className="space-y-4 text-center">
          <h1 className="text-2xl font-bold text-ink">Shift Closed</h1>
          {logout.error && <p role="alert" className="text-red-700">{logout.error.message}</p>}
          <Button className="w-full" disabled={logout.isPending} onClick={() => logout.mutate()}>
            Logout
          </Button>
          <Link to="/" className="block text-sm text-muted underline">Continue</Link>
        </div>
      </AuthLayout>
    );
  }

  if (shift.isPending) return <FullScreenMessage>Loading...</FullScreenMessage>;
  if (shift.data === null && closeShift.isIdle) return <Navigate to="/" replace />;
  if (!shift.data) {
    return (
      <FullScreenMessage>
        <p>{closeShift.error?.message ?? shift.error?.message}</p>
        <Link to="/" className="underline">Back</Link>
      </FullScreenMessage>
    );
  }

  const { id, openedAt, openingCash } = shift.data;
  // අද store setting එක නෙවෙයි, shift එක open කළේ කොහොමද කියන එක
  const counting = openingCash != null;
  const closingCents = counting ? Number(digits) * 100 : null;

  return (
    <AuthLayout>
      <header className="mb-6 text-center">
        <h1 className="text-2xl font-bold text-ink">End Of Shift</h1>
        <p className="mt-2 text-sm text-muted">
          Opened {new Date(openedAt).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" })}
        </p>
      </header>

      {closeShift.error && (
        <p role="alert" className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {closeShift.error.message}
        </p>
      )}

      {counting && (
        <>
          <div className="mb-6 rounded-2xl border border-gray-200 bg-surface p-5 text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">Counted cash</p>
            <p className="mt-2 text-4xl font-bold text-ink">{formatCents(Number(digits) * 100)}</p>
          </div>
          <NumericKeypad value={digits} onChange={setDigits} disabled={confirming || closeShift.isPending} />
        </>
      )}

      {confirming ? (
        <div className="mt-6 space-y-3 text-center">
          <p className="font-medium text-ink">
            Close this shift{closingCents !== null && ` with ${formatCents(closingCents)}`}? This cannot be undone.
          </p>
          <Button
            className="w-full"
            disabled={closeShift.isPending}
            onClick={() => closeShift.mutate({ id, closingCents })}
          >
            {closeShift.isPending ? "Closing..." : "Yes, Close Shift"}
          </Button>
          <button type="button" className="text-sm text-muted underline" disabled={closeShift.isPending} onClick={() => setConfirming(false)}>
            Back
          </button>
        </div>
      ) : (
        <>
          <Button className="mt-6 w-full" disabled={counting && digits === ""} onClick={() => setConfirming(true)}>
            Close Shift
          </Button>
          <Link to="/" className="mt-4 block text-center text-sm text-muted underline">Cancel</Link>
        </>
      )}
    </AuthLayout>
  );
}