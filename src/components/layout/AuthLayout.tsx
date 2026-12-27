import type { ReactNode } from "react";
import backgroundImage from "../../assets/Background.jpeg";

export function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main
      className="flex min-h-dvh items-center justify-center bg-surface bg-cover bg-center p-4 sm:p-6"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="w-full max-w-md rounded-3xl border-t-4 border-primary bg-white p-6 shadow-xl sm:p-10">
        {children}
      </div>
    </main>
  );
}