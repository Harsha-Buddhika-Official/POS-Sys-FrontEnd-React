import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  const required = (key: string): string => {
    const value = env[key];
    if (!value) throw new Error(`Missing env variable: ${key}`);
    return value;
  };

  return {
    plugins: [
      react(),
      babel({ presets: [reactCompilerPreset()] }),
      tailwindcss(),
    ],
    server: {
      port: Number(required("DEV_SERVER_PORT")),
      strictPort: true,
      proxy: {
        [required("VITE_API_BASE_URL")]: { target: required("BACKEND_URL") },
      },
    },
  };
});