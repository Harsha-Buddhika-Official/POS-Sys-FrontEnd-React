import { apiRequest } from "../../../lib/apiClient";
import type { User, UserCreateRequest, UserUpdateRequest } from "../types";

export const userApi = {
  getAll: () => apiRequest<User[]>("/users"),

  create: (body: UserCreateRequest) =>
    apiRequest<User>("/users", { method: "POST", body }),

  update: (id: string, body: UserUpdateRequest) =>
    apiRequest<User>(`/users/${id}`, { method: "PUT", body }),

  setActive: (id: string, active: boolean) =>
    apiRequest<void>(`/users/${id}/${active ? "reactivate" : "deactivate"}`, { method: "PATCH" }),

  resetPassword: (id: string, newPassword: string) =>
    apiRequest<void>(`/users/${id}/reset-password`, { method: "PATCH", body: { newPassword } }),

  changeMyPassword: (currentPassword: string, newPassword: string) =>
    apiRequest<void>("/users/me/password", { method: "PATCH", body: { currentPassword, newPassword } }),
};