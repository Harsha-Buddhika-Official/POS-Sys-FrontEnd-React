import { apiRequest } from "../../../lib/apiClient";
import type { AuthUser, LoginRequest } from "../types";

export const authApi = {
  login: (body: LoginRequest) =>
    apiRequest<AuthUser>("/auth/login", {
      method: "POST",
      body,
      skipAuthRedirect: true,
    }),

  me: () => apiRequest<AuthUser>("/auth/me", { skipAuthRedirect: true }),

  logout: () =>
    apiRequest<void>("/auth/logout", {
      method: "POST",
      skipAuthRedirect: true,
    }),
};