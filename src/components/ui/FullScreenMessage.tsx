import type { ReactNode } from "react";

export function FullScreenMessage({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 text-muted">
      {children}
    </div>
  );
}