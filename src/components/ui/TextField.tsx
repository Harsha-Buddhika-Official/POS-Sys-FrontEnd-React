import { useId, type ComponentProps, type ReactNode } from "react";

interface TextFieldProps extends ComponentProps<"input"> {
  label: string;
  icon?: ReactNode;
  trailing?: ReactNode;
}

export function TextField({ label, icon, trailing, ...props }: TextFieldProps) {
  const id = useId();

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-xs font-semibold uppercase tracking-wider text-muted">
        {label}
      </label>
      <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-surface px-4 text-muted focus-within:border-primary">
        {icon}
        <input id={id} className="w-full min-w-0 bg-transparent py-3 text-base text-ink outline-none" {...props} />
        {trailing}
      </div>
    </div>
  );
}