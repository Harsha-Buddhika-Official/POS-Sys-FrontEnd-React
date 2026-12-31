import { useState } from "react";
import { ReturnDetailDialog } from "../components/ReturnDetailDialog";
import { ReturnHistoryTable } from "../components/ReturnHistoryTable";
import { useReturnHistory } from "../hooks/useReturnHistory";
import { Pagination } from "../../../components/ui/Pagination";

export function ReturnHistoryPage() {
  const [page, setPage] = useState(0);
  const [viewing, setViewing] = useState<string | null>(null);
  const history = useReturnHistory(page);

  return (
    <main className="flex h-full flex-col gap-5 p-4 md:p-6">
      <h1 className="text-2xl font-bold text-ink">Return History</h1>

      {history.error && <p role="alert" className="text-red-700">{history.error.message}</p>}
      {history.isPending && <p className="text-muted">Loading...</p>}
      {history.data?.content.length === 0 && <p className="text-muted">No returns yet</p>}
      {!!history.data?.content.length && (
        <ReturnHistoryTable rows={history.data.content} onView={setViewing} />
      )}

      <Pagination page={page} totalPages={history.data?.page.totalPages ?? 0} busy={history.isPlaceholderData} onChange={setPage} />

      {viewing && <ReturnDetailDialog id={viewing} onClose={() => setViewing(null)} />}
    </main>
  );
}