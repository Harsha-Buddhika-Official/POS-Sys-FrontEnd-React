import { Button } from "../components/ui/Button";
import { FullScreenMessage } from "../components/ui/FullScreenMessage";
import { useCurrentUser, useLogout } from "../features/auth/hooks/useAuth";

export function HomePage() {
  const { data: user } = useCurrentUser();
  const logout = useLogout();

  return (
    <FullScreenMessage>
      <p>{user?.fullName} ({user?.role})</p>
      {logout.error && <p role="alert">{logout.error.message}</p>}
      <Button onClick={() => logout.mutate()} disabled={logout.isPending}>
        Logout
      </Button>
    </FullScreenMessage>
  );
}