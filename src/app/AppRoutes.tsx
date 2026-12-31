import { Navigate, Route, Routes } from "react-router";
import { LoginPage } from "../features/auth/pages/LoginPage";
import { GuestRoute } from "./guards/GuestRoute";
import { ProtectedRoute } from "./guards/ProtectedRoute";
import { AppLayout } from "../components/layout/AppLayout";
import { PosPage } from "../features/sales/pages/PosPage";
import { RootPage } from "./RootPage";
import { StartShiftPage } from "../features/shift/pages/StartShiftPage";
import { ShiftGuard } from "./guards/ShiftGuard";
import { CloseShiftPage } from "../features/shift/pages/CloseShiftPage";
import { ProductsPage } from "../features/products/pages/ProductsPage";
import { ReturnsPage } from "../features/returns/pages/ReturnsPage";
import { ReturnHistoryPage } from "../features/returns/pages/ReturnHistoryPage";
import { CustomersPage } from "../features/customers/pages/CustomersPage";
import { SettingsPage } from "../features/settings/pages/SettingsPage";
import { UsersPage } from "../features/users/pages/UsersPage";
import { SaleHistoryPage } from "../features/sales/pages/SaleHistoryPage";
import { StockHistoryPage } from "../features/stock/pages/StockHistoryPage";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<GuestRoute />}>
        <Route path="/login" element={<LoginPage />} />
      </Route>
      <Route element={<ProtectedRoute />}>
        <Route path="/shift/start" element={<StartShiftPage />} />
        <Route path="/shift/close" element={<CloseShiftPage />} />
        <Route element={<AppLayout />}>
          <Route path="/" element={<RootPage />} />
          <Route path="/customers" element={<CustomersPage />} />
          <Route path="/sales" element={<SaleHistoryPage />} />
        </Route>
        <Route element={<ShiftGuard />}>
          <Route element={<AppLayout />}>
            <Route path="/pos" element={<PosPage />} />
            <Route path="/returns" element={<ReturnsPage />} />
          </Route>
        </Route>
      </Route>
      <Route element={<ProtectedRoute allow={["ADMIN"]} />}>
        <Route element={<AppLayout />}>
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/returns/history" element={<ReturnHistoryPage />} />
          <Route path="/users" element={<UsersPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/stock-history" element={<StockHistoryPage />} />
        </Route>
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}