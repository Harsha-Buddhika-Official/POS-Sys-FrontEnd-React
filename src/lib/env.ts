const apiBaseUrl = import.meta.env.VITE_API_BASE_URL;

if (!apiBaseUrl) {
  throw new Error("Missing env variable: VITE_API_BASE_URL");
}

export const env = { apiBaseUrl } as const;