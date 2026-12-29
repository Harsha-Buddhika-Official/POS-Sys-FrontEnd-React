import BackspaceOutlined from "@mui/icons-material/BackspaceOutlined";
import { useEffect } from "react";

interface NumericKeypadProps {
  value: string;
  onChange: (value: string) => void;
  maxLength?: number;
  disabled?: boolean;
}

const DIGITS = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];
const KEY_CLASS =
  "flex h-14 items-center justify-center rounded-xl bg-gray-100 text-xl font-bold text-ink transition hover:bg-gray-200 active:scale-95 disabled:opacity-50 sm:h-16";

export function NumericKeypad({ value, onChange, maxLength = 9, disabled }: NumericKeypadProps) {
  const press = (digit: string) => {
    const next = value === "0" ? digit : value + digit;
    if (next.length <= maxLength) onChange(next);
  };
  const backspace = () => onChange(value.slice(0, -1));

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (disabled || e.target instanceof HTMLInputElement || e.ctrlKey || e.metaKey || e.altKey) return;
      if (/^[0-9]$/.test(e.key)) press(e.key);
      else if (e.key === "Backspace") backspace();
      else if (e.key === "Delete") onChange("");
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  });

  return (
    <div className="grid grid-cols-3 gap-3">
      {DIGITS.map((d) => (
        <button key={d} type="button" className={KEY_CLASS} disabled={disabled} onClick={() => press(d)}>
          {d}
        </button>
      ))}
      <button type="button" className={KEY_CLASS} disabled={disabled} onClick={() => onChange("")}>
        Clear
      </button>
      <button type="button" className={KEY_CLASS} disabled={disabled} onClick={() => press("0")}>
        0
      </button>
      <button type="button" className={KEY_CLASS} disabled={disabled} onClick={backspace} aria-label="Backspace">
        <BackspaceOutlined />
      </button>
    </div>
  );
}