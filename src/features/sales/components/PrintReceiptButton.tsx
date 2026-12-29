import { useEffect } from "react";
import { useReceipt } from "../hooks/useReceipt";
import { Receipt } from "./Receipt";

export function PrintReceiptButton({ saleId, changeCents }: { saleId: string; changeCents: number }) {
  const { mutate, data, error, isPending } = useReceipt();

  useEffect(() => {
    if (!data) return;
    // cleanup එක නිසා StrictMode එකේ දෙපාරක් print වෙන්නේ නැහැ
    const timer = setTimeout(() => window.print(), 0);
    return () => clearTimeout(timer);
  }, [data]);

  return (
    <>
      {error && <p role="alert" className="text-sm text-red-700">{error.message}</p>}
      <button
        type="button"
        disabled={isPending}
        onClick={() => mutate(saleId)}
        className="w-full rounded-xl border border-primary py-3 font-semibold text-primary disabled:opacity-50"
      >
        {isPending ? "Preparing..." : "Print Receipt"}
      </button>
      {data && <Receipt receipt={data} changeCents={changeCents} />}
    </>
  );
}