import { userApi } from "../api/userApi";
import type { UserCreateRequest } from "../types";

const USERNAME = /^[A-Za-z0-9._-]{3,50}$/;

export const validateUsername = (username: string) =>
  USERNAME.test(username.trim()) ? null : "3-50 letters, numbers, . _ -";

export function validatePassword(password: string, username: string) {
  if (password.length < 8) return "At least 8 characters";
  if (new TextEncoder().encode(password).length > 72) return "Password is too long";
  if (password.toLowerCase() === username.trim().toLowerCase()) {
    return "Password cannot be the username";
  }
  return null;
}

export const userService = {
  getAll: () => userApi.getAll(),

  create: (user: UserCreateRequest) =>
    userApi.create({ ...user, username: user.username.trim(), fullName: user.fullName.trim() }),

  update: ({ id, fullName, role }: { id: string; fullName: string; role: UserCreateRequest["role"] }) =>
    userApi.update(id, { fullName: fullName.trim(), role }),

  setActive: ({ id, active }: { id: string; active: boolean }) => userApi.setActive(id, active),

  resetPassword: ({ id, newPassword }: { id: string; newPassword: string }) =>
    userApi.resetPassword(id, newPassword),

  changeMyPassword: ({ currentPassword, newPassword }: { currentPassword: string; newPassword: string }) =>
    userApi.changeMyPassword(currentPassword, newPassword),
};