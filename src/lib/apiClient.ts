import { ApiError } from "./apiError";
import { env } from "./env";

type Method = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

interface RequestOptions {
  method?: Method;
  body?: unknown;
  skipAuthRedirect?: boolean;
}

let onUnauthorized: ((message: string) => void) | null = null;

export function setUnauthorizedHandler(handler: (message: string) => void) {
  onUnauthorized = handler;
}

function readCookie(name: string): string | null {
  const match = document.cookie
    .split("; ")
    .find((c) => c.startsWith(`${name}=`));
  return match ? decodeURIComponent(match.slice(name.length + 1)) : null;
}

async function send(path: string, init: RequestInit): Promise<Response> {
  try {
    return await fetch(`${env.apiBaseUrl}${path}`, {
      ...init,
      credentials: "same-origin",
    });
  } catch {
    throw new ApiError(0, "Cannot reach the server");
  }
}

async function getCsrfToken(): Promise<string> {
  if (!readCookie("XSRF-TOKEN")) {
    await send("/auth/csrf", { method: "GET" });
  }
  const token = readCookie("XSRF-TOKEN");
  if (!token) throw new ApiError(0, "Could not get a security token");
  return token;
}

export async function apiRequest<T>(
  path: string,
  { method = "GET", body, skipAuthRedirect = false }: RequestOptions = {},
): Promise<T> {
  const headers: Record<string, string> = { Accept: "application/json" };

  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (method !== "GET") headers["X-XSRF-TOKEN"] = await getCsrfToken();

  const execute = () =>
    send(path, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    });

  let response = await execute();

  if (response.status === 403 && method !== "GET") {
    const peek = await response.clone().json().catch(() => null);
    if (peek?.message === "Invalid or missing CSRF token") {
      await send("/auth/csrf", { method: "GET" });
      headers["X-XSRF-TOKEN"] = await getCsrfToken();
      response = await execute();
    }
  }

  if (!response.ok) {
    const data = await response.json().catch(() => null);
    const message: string = data?.message ?? "Something went wrong";
    if (response.status === 401 && !skipAuthRedirect) onUnauthorized?.(message);
    throw new ApiError(response.status, message, data);
  }

  if (response.status === 204) return undefined as T;
  return (await response.json()) as T;
}