import { useEffect, useRef, type ReactNode } from "react";

interface Props {
  title: string;
  busy?: boolean;
  onClose: () => void;
  children: ReactNode;
  hideCancel?: boolean;
}

export function Modal({ title, busy, onClose, children, hideCancel }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => ref.current?.showModal(), []);

  return (
    <dialog
      ref={ref}
      onCancel={(e) => {
        e.preventDefault();
        if (!busy) onClose();
      }}
      className="m-auto max-h-[95dvh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-3xl bg-white p-6 shadow-xl backdrop:bg-black/40"
    >
      <h2 className="mb-4 text-xl font-bold text-ink">{title}</h2>
      {children}
      {!hideCancel && (
        <button type="button" disabled={busy} onClick={onClose} className="mt-3 w-full text-sm text-muted">
          Cancel
        </button>
      )}
    </dialog>
  );
}