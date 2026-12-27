import { Navigate, Outlet } from "react-router";
import { FullScreenMessage } from "../../components/ui/FullScreenMessage";
import { useCurrentUser } from "../../features/auth/hooks/useAuth";

export function GuestRoute() {
  const { data: user, isPending } = useCurrentUser();

  if (isPending) return <FullScreenMessage>Loading...</FullScreenMessage>;
  return user ? <Navigate to="/" replace /> : <Outlet />;
}