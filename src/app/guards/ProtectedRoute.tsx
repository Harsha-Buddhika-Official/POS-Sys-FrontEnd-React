import { Navigate, Outlet } from "react-router";
import { Button } from "../../components/ui/Button";
import { FullScreenMessage } from "../../components/ui/FullScreenMessage";
import { useCurrentUser } from "../../features/auth/hooks/useAuth";
import type { Role } from "../../features/auth/types";

export function ProtectedRoute({ allow }: { allow?: Role[] }) {
  const { data: user, isPending, error, refetch } = useCurrentUser();

  if (isPending) return <FullScreenMessage>Loading...</FullScreenMessage>;

  if (error && user === undefined) {
    return (
      <FullScreenMessage>
        <p>{error.message}</p>
        <Button onClick={() => refetch()}>Retry</Button>
      </FullScreenMessage>
    );
  }

  if (!user) return <Navigate to="/login" replace />;
  if (allow && !allow.includes(user.role)) return <Navigate to="/" replace />;

  return <Outlet />;
}