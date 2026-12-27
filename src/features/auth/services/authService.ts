import { ApiError } from "../../../lib/apiError";
import { authApi } from "../api/authApi";
import type { AuthUser, LoginRequest } from "../types";

const isUnauthorized = (error: unknown) =>
  error instanceof ApiError && error.status === 401;

export const authService = {
  login({ username, password }: LoginRequest): Promise<AuthUser> {
    return authApi.login({ username: username.trim(), password });
  },

  async getCurrentUser(): Promise<AuthUser | null> {
    try {
      return await authApi.me();
    } catch (error) {
      if (isUnauthorized(error)) return null;
      throw error;
    }
  },

  async logout(): Promise<void> {
    try {
      await authApi.logout();
    } catch (error) {
      if (!isUnauthorized(error)) throw error;
    }
  },
};