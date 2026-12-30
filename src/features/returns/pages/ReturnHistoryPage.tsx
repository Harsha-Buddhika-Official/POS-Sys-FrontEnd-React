import { useState } from "react";
import { Button } from "../../../components/ui/Button";
import { ReturnDetailDialog } from "../components/ReturnDetailDialog";
import { ReturnHistoryTable } from "../components/ReturnHistoryTable";
import { useReturnHistory } from "../hooks/useReturnHistory";

export function ReturnHistoryPage() {
  const [page, setPage] = useState(0);
  const [viewing, setViewing] = useState<string | null>(null);
  const history = useReturnHistory(page);
  const totalPages = history.data?.page.totalPages ?? 0;

  return (
    <main className="flex h-full flex-col gap-5 p-4 md:p-6">
      <h1 className="text-2xl font-bold text-ink">Return History</h1>

      {history.error && <p role="alert" className="text-red-700">{history.error.message}</p>}
      {history.isPending && <p className="text-muted">Loading...</p>}
      {history.data?.content.length === 0 && <p className="text-muted">No returns yet</p>}
      {!!history.data?.content.length && (
        <ReturnHistoryTable rows={history.data.content} onView={setViewing} />
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-4">
          <Button disabled={page === 0} onClick={() => setPage(page - 1)}>Previous</Button>
          <span className="text-muted">Page {page + 1} of {totalPages}</span>
          <Button disabled={history.isPlaceholderData || page + 1 >= totalPages} onClick={() => setPage(page + 1)}>
            Next
          </Button>
        </div>
      )}

      {viewing && <ReturnDetailDialog id={viewing} onClose={() => setViewing(null)} />}
    </main>
  );
}