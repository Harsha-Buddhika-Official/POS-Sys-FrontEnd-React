import { Navigate } from "react-router";
import { useCurrentUser } from "../features/auth/hooks/useAuth";
import { HomePage } from "./HomePage";

export function RootPage() {
  const { data: user } = useCurrentUser();
  return user?.role === "ADMIN" ? <HomePage /> : <Navigate to="/pos" replace />;
}