import BarChart from "@mui/icons-material/BarChart";
import Dashboard from "@mui/icons-material/Dashboard";
import DescriptionOutlined from "@mui/icons-material/DescriptionOutlined";
import EventBusy from "@mui/icons-material/EventBusy";
import Inventory2Outlined from "@mui/icons-material/Inventory2Outlined";
import Logout from "@mui/icons-material/Logout";
import PeopleOutlined from "@mui/icons-material/PeopleOutlined";
import SettingsOutlined from "@mui/icons-material/SettingsOutlined";
import { useState } from "react";
import { NavLink } from "react-router";
import { useCurrentUser, useLogout } from "../../features/auth/hooks/useAuth";
import type { Role } from "../../features/auth/types";
import { useCurrentShift } from "../../features/shift/hooks/useShift";
import { LogoutDialog } from "./LogoutDialog";
import SwapHoriz from "@mui/icons-material/SwapHoriz";
import ManageHistory from "@mui/icons-material/ManageHistory";
import GroupsOutlined from "@mui/icons-material/GroupsOutlined";
import KeyOutlined from "@mui/icons-material/KeyOutlined";
import { PasswordDialog } from "../../features/users/components/PasswordDialog";
import ReceiptLongOutlined from "@mui/icons-material/ReceiptLongOutlined";
import MoreTime from "@mui/icons-material/MoreTime";

// to නැති ඒවා = page එක තාම හදලා නැහැ
const NAV: { label: string; icon: typeof Dashboard; roles: Role[]; to?: string }[] = [
  // { label: "Sale", icon: Dashboard, roles: ["ADMIN", "CASHIER"], to: "/pos" },
  // { label: "Products", icon: Inventory2Outlined, roles: ["ADMIN"], to: "/products" },
  // { label: "Returns", icon: SwapHoriz, roles: ["ADMIN", "CASHIER"], to: "/returns" },
  // { label: "Return history", icon: ManageHistory, roles: ["ADMIN"], to: "/returns/history" },
  // { label: "Reports", icon: BarChart, roles: ["ADMIN"], to: "/" },
  // { label: "Customers", icon: PeopleOutlined, roles: ["ADMIN", "CASHIER"], to: "/customers" },
  // { label: "Stock history", icon: DescriptionOutlined, roles: ["ADMIN"] },
  // { label: "Settings", icon: SettingsOutlined, roles: ["ADMIN"] },

  // 1. Daily cashier operations
  { label: "Sale", icon: Dashboard, roles: ["ADMIN", "CASHIER"], to: "/pos" },

  { label: "Returns", icon: SwapHoriz, roles: ["ADMIN", "CASHIER"], to: "/returns" },
  { label: "Customers", icon: PeopleOutlined, roles: ["ADMIN", "CASHIER"], to: "/customers" },

  // 2. Inventory management
  { label: "Products", icon: Inventory2Outlined, roles: ["ADMIN"], to: "/products" },
  { label: "Stock history", icon: DescriptionOutlined, roles: ["ADMIN"], to: "/stock-history" },

  // 3. Transaction history
  { label: "Return History", icon: ManageHistory, roles: ["ADMIN"], to: "/returns/history" },
  { label: "Sales history", icon: ReceiptLongOutlined, roles: ["ADMIN", "CASHIER"], to: "/sales" },

  // 4. Business monitoring
  { label: "Reports", icon: BarChart, roles: ["ADMIN"], to: "/" },

  // 5. Administration
  { label: "Users", icon: GroupsOutlined, roles: ["ADMIN"], to: "/users" },
  { label: "Settings", icon: SettingsOutlined, roles: ["ADMIN"], to: "/settings" },
];

const BASE = "flex justify-center rounded-lg border-l-4 p-3";
const IDLE = "border-transparent text-muted";

export function Sidebar() {
  const { data: user } = useCurrentUser();
  const { data: shift } = useCurrentShift();
  const logout = useLogout();
  const [confirmLogout, setConfirmLogout] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);
  const canStartShift = user?.role === "ADMIN" && shift === null;

  return (
    <nav className="flex shrink-0 justify-around gap-2 bg-white p-2 shadow-md md:w-20 md:flex-col md:justify-start md:gap-4 md:py-6">
      {NAV.filter((i) => user && i.roles.includes(user.role)).map(({ label, icon: Icon, to }) =>
        to ? (
          <NavLink
            key={label}
            to={to}
            end
            title={label}
            aria-label={label}
            className={({ isActive }) =>
              `${BASE} ${isActive ? "border-primary-dark bg-surface text-primary-dark" : `${IDLE} hover:bg-surface`}`
            }
          >
            <Icon fontSize="large" />
          </NavLink>
        ) : (
          <button key={label} type="button" disabled title={`${label} (coming soon)`} aria-label={label} className={`${BASE} ${IDLE} opacity-40`}>
            <Icon fontSize="large" />
          </button>
        ),
      )}

      {canStartShift && (
        <NavLink to="/shift/start" title="Start Shift" aria-label="Start Shift" className={`${BASE} ${IDLE} hover:bg-surface md:mt-auto`}>
          <MoreTime />
        </NavLink>
      )}

      {shift && (
        <NavLink to="/shift/close" title="Close Shift" aria-label="Close Shift" className={`${BASE} ${IDLE} hover:bg-surface md:mt-auto`}>
          <EventBusy />
        </NavLink>
      )}
      <button type="button" title="Change password" aria-label="Change password" className={`${BASE} ${IDLE} hover:bg-surface ${shift || canStartShift ? "" : "md:mt-auto"}`} onClick={() => setChangingPassword(true)}>
        <KeyOutlined />
      </button>
      {changingPassword && <PasswordDialog onClose={() => setChangingPassword(false)} />}
      <button
        type="button"
        title="Logout"
        aria-label="Logout"
        className={`${BASE} ${IDLE} hover:bg-surface`}
        disabled={logout.isPending}
        onClick={() => (shift ? setConfirmLogout(true) : logout.mutate())}
      >
        <Logout />
      </button>

      {confirmLogout && (
        <LogoutDialog
          isPending={logout.isPending}
          error={logout.error?.message}
          onLogout={() => logout.mutate()}
          onCancel={() => setConfirmLogout(false)}
        />
      )}
    </nav>
  );
}