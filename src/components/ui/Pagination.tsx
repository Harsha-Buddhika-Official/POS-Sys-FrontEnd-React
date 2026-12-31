import { Button } from "./Button";

interface Props {
  page: number; // 0 ඉඳන්
  totalPages: number;
  busy?: boolean;
  onChange: (page: number) => void;
}

export function Pagination({ page, totalPages, busy, onChange }: Props) {
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-4">
      <Button disabled={busy || page === 0} onClick={() => onChange(page - 1)}>Previous</Button>
      <span className="text-muted">Page {page + 1} of {totalPages}</span>
      <Button disabled={busy || page + 1 >= totalPages} onClick={() => onChange(page + 1)}>Next</Button>
    </div>
  );
}