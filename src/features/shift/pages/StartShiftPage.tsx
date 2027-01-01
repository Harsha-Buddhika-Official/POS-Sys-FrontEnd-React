import { useState } from "react";
import { Link, Navigate } from "react-router";
import { AuthLayout } from "../../../components/layout/AuthLayout";
import { Button } from "../../../components/ui/Button";
import { FullScreenMessage } from "../../../components/ui/FullScreenMessage";
import { NumericKeypad } from "../../../components/ui/NumericKeypad";
import { formatCents } from "../../../lib/money";
import { useCurrentUser, useLogout } from "../../auth/hooks/useAuth";
import { useStoreSettings } from "../../settings/hooks/useStoreSettings";
import { useCurrentShift, useOpenShift } from "../hooks/useShift";

export function StartShiftPage() {
  const [digits, setDigits] = useState("");
  const [now] = useState(() => new Date());
  const { data: user } = useCurrentUser();
  const shift = useCurrentShift();
  const settings = useStoreSettings();
  const openShift = useOpenShift();
  const logout = useLogout();

  if (shift.data) return <Navigate to="/pos" replace />;
  if (shift.isPending || settings.isPending) {
    return <FullScreenMessage>Loading...</FullScreenMessage>;
  }

  const loadError =
    (shift.data === undefined ? shift.error : null) ??
    (settings.data === undefined ? settings.error : null);

  if (loadError) {
    return (
      <FullScreenMessage>
        <p>{loadError.message}</p>
        <Button onClick={() => { shift.refetch(); settings.refetch(); }}>Retry</Button>
      </FullScreenMessage>
    );
  }

  const drawerEnabled = settings.data?.cashDrawerEnabled ?? false;
  const canStart = !openShift.isPending && (!drawerEnabled || digits !== "");
  const errorMessage = openShift.error?.message ?? logout.error?.message;

  return (
    <AuthLayout>
      <header className="mb-6 text-center">
        <h1 className="text-2xl font-bold text-ink">Start Shift</h1>
        <p className="mt-2 text-muted">
          {user?.role === "ADMIN" ? "Admin" : "Cashier"}: {user?.fullName}
        </p>
        <p className="text-sm text-muted">
          {now.toLocaleString("en-US", { dateStyle: "long", timeStyle: "short" })}
        </p>
      </header>

      {errorMessage && (
        <p role="alert" className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {errorMessage}
        </p>
      )}

      {drawerEnabled && (
        <>
          <div className="mb-6 text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Opening cash balance
            </p>
            <p className="mt-2 text-4xl font-bold text-primary">
              {formatCents(Number(digits) * 100)}
            </p>
          </div>
          <NumericKeypad value={digits} onChange={setDigits} disabled={openShift.isPending} />
        </>
      )}

      <Button
        className="mt-6 w-full"
        disabled={!canStart}
        onClick={() => openShift.mutate(drawerEnabled ? Number(digits) * 100 : null)}
      >
        {openShift.isPending ? "Starting..." : "Start Shift"}
      </Button>

      {user?.role === "ADMIN" && (
        <Link to="/" className="mt-4 block text-center text-sm font-semibold text-primary">
          Back to Dashboard
        </Link>
      )}
      
      <button
        type="button"
        className="mt-4 w-full text-sm text-muted underline"
        disabled={logout.isPending}
        onClick={() => logout.mutate()}
      >
        Logout
      </button>
    </AuthLayout>
  );
}