export type Role = "ADMIN" | "CASHIER";

export interface AuthUser {
  id: string;
  username: string;
  fullName: string;
  role: Role;
}

export interface LoginRequest {
  username: string;
  password: string;
}