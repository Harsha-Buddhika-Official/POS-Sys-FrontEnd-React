import type { ReactNode } from "react";

export function FullScreenMessage({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-4 p-4 text-center text-muted">
      {children}
    </div>
  );
}