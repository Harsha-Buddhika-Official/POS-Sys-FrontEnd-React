import { Navigate, Outlet } from "react-router";
import { Button } from "../../components/ui/Button";
import { FullScreenMessage } from "../../components/ui/FullScreenMessage";
import { useCurrentUser } from "../../features/auth/hooks/useAuth";
import { useCurrentShift } from "../../features/shift/hooks/useShift";

export function ShiftGuard() {
  const { data: user } = useCurrentUser();
  const shift = useCurrentShift();

  if (user?.role === "ADMIN") return <Outlet />;
  if (shift.isPending) return <FullScreenMessage>Loading...</FullScreenMessage>;

  if (shift.data === undefined) {
    return (
      <FullScreenMessage>
        <p>{shift.error?.message}</p>
        <Button onClick={() => shift.refetch()}>Retry</Button>
      </FullScreenMessage>
    );
  }

  return shift.data ? <Outlet /> : <Navigate to="/shift/start" replace />;
}