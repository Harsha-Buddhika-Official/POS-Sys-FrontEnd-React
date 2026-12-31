import { Navigate } from "react-router";
import { useCurrentUser } from "../features/auth/hooks/useAuth";
import { DashboardPage } from "../features/reports/pages/DashboardPage";

export function RootPage() {
  const { data: user } = useCurrentUser();
  return user?.role === "ADMIN" ? <DashboardPage /> : <Navigate to="/pos" replace />;
}