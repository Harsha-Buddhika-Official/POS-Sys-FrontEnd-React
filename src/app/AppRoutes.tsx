import { Navigate, Route, Routes } from "react-router";
import { LoginPage } from "../features/auth/pages/LoginPage";
import { GuestRoute } from "./guards/GuestRoute";
import { ProtectedRoute } from "./guards/ProtectedRoute";
import { HomePage } from "./HomePage";
import { StartShiftPage } from "../features/shift/pages/StartShiftPage";
import { ShiftGuard } from "./guards/ShiftGuard";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<GuestRoute />}>
        <Route path="/login" element={<LoginPage />} />
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route path="/shift/start" element={<StartShiftPage />} />
        <Route element={<ShiftGuard />}>
          <Route path="/" element={<HomePage />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}