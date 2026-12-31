import type { AuthUser, Role } from "../auth/types";

export interface User extends AuthUser {
  status: "ACTIVE" | "INACTIVE";
  createdAt: string;
}

export interface UserCreateRequest {
  username: string;
  password: string;
  fullName: string;
  role: Role;
}

export interface UserUpdateRequest {
  fullName: string;
  role: Role;
}