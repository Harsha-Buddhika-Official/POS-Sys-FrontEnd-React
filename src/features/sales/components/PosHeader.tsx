import Search from "@mui/icons-material/Search";
import { useEffect, useRef } from "react";
import { useCurrentUser } from "../../auth/hooks/useAuth";
import { useCurrentShift } from "../../shift/hooks/useShift";
import Sync from "@mui/icons-material/Sync";

interface Props {
  search: string;
  onSearchChange: (value: string) => void;
  onEnter: () => void;
  onRefresh: () => void;
}

export function PosHeader({ search, onSearchChange, onEnter, onRefresh }: Props) {
  const { data: user } = useCurrentUser();
  const { data: shift } = useCurrentShift();
  const inputRef = useRef<HTMLInputElement>(null);

  // වෙන තැනක click කරලා තිබුණත් scanner එකේ අකුරු search box එකට යන්න
  useEffect(() => {
    const focusSearch = (e: KeyboardEvent) => {
      if (e.key.length !== 1 || e.key === " " || e.ctrlKey || e.metaKey || e.altKey) return;
      if (!(document.activeElement instanceof HTMLInputElement)) inputRef.current?.focus();
    };
    window.addEventListener("keydown", focusSearch);
    return () => window.removeEventListener("keydown", focusSearch);
  }, []);

  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <label className="flex w-full items-center gap-3 rounded-xl bg-surface px-4 text-muted sm:max-w-md">
        <Search />
        <input
          ref={inputRef}
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onEnter()}
          placeholder="Scan barcode or search products..."
          aria-label="Search products"
          className="w-full min-w-0 bg-transparent py-3 text-base text-ink outline-none"
          autoFocus
        />
      </label>
      <div className="ml-auto flex items-center gap-4">
        <button type="button" onClick={onRefresh} aria-label="Refresh products" className="border-r border-gray-200 pr-4 text-muted">
          <Sync />
        </button>
        <div className="text-right">
          <p className="font-semibold text-ink">{user?.fullName}</p>
          {shift && (
            <p className="text-sm text-muted">
              Shift • {new Date(shift.openedAt).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })}
            </p>
          )}
        </div>
        <span className="flex size-11 items-center justify-center rounded-full bg-indigo-100 font-semibold text-muted">
          {user?.fullName.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase()}
        </span>
      </div>
    </header>
  );
}