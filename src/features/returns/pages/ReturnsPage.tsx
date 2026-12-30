import { useState } from "react";
import { Button } from "../../../components/ui/Button";
import { TextField } from "../../../components/ui/TextField";
import { ExchangeWorkspace } from "../components/ExchangeWorkspace";
import { useReturnLookup } from "../hooks/useReturns";

export function ReturnsPage() {
  const [input, setInput] = useState("");
  const [invoiceNo, setInvoiceNo] = useState("");
  const lookup = useReturnLookup(invoiceNo);

  return (
    <main className="h-full space-y-5 overflow-y-auto p-4 md:p-6">
      <h1 className="text-2xl font-bold text-ink">Returns / Exchange</h1>
      <form className="flex max-w-md items-end gap-3" onSubmit={(e) => { e.preventDefault(); setInvoiceNo(input.trim()); }}>
        <div className="flex-1">
          <TextField label="Invoice number" placeholder="INV-20261230-0001" value={input} onChange={(e) => setInput(e.target.value)} autoFocus />
        </div>
        <Button type="submit">Find</Button>
      </form>
      {lookup.error && <p role="alert" className="text-red-700">{lookup.error.message}</p>}
      {lookup.isLoading && <p className="text-muted">Searching...</p>}
      {lookup.data && (
        <ExchangeWorkspace key={lookup.data.saleId} sale={lookup.data} onDone={() => { setInput(""); setInvoiceNo(""); }} />
      )}
    </main>
  );
}