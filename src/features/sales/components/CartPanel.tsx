import ArrowForward from "@mui/icons-material/ArrowForward";
import PersonOutlined from "@mui/icons-material/PersonOutlined";
import { Button } from "../../../components/ui/Button";
import { formatCents } from "../../../lib/money";
import { cartTotals } from "../services/cartService";
import type { CartLine } from "../types";
import { CartItem } from "./CartItem";

interface Props {
  lines: CartLine[];
  onChangeQuantity: (id: string, delta: number) => void;
  onClear: () => void;
  onCheckout: () => void;
}

export function CartPanel({ lines, onChangeQuantity, onClear, onCheckout }: Props) {
  const totals = cartTotals(lines);

  return (
    <aside className="flex shrink-0 flex-col bg-white shadow-xl lg:h-full lg:w-88 2xl:w-100">
      <div className="border-b border-gray-200 p-5">
        <div className="flex justify-between">
          <h2 className="text-lg text-ink">Current Sale</h2>
          {lines.length > 0 && (
            <button type="button" className="text-sm text-primary" onClick={onClear}>
              Clear
            </button>
          )}
        </div>
        <div className="mt-4 flex items-center gap-3 rounded-xl border border-gray-200 bg-surface p-4">
          <span className="flex size-10 items-center justify-center rounded-full bg-indigo-100 text-muted">
            <PersonOutlined />
          </span>
          <div className="flex-1">
            <p className="font-medium text-ink">Walk-in Customer</p>
            <p className="text-sm text-muted">No customer attached</p>
          </div>
          <button type="button" disabled title="Coming soon" className="font-semibold text-primary opacity-50">
            Change
          </button>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto p-4">
        {lines.length === 0 ? (
          <p className="text-muted">Cart is empty</p>
        ) : (
          <ul className="space-y-3">
            {lines.map((line) => (
              <CartItem key={line.product.id} line={line} onChangeQuantity={onChangeQuantity} />
            ))}
          </ul>
        )}
      </div>

      <div className="space-y-3 border-t border-gray-200 bg-surface p-5">
        <div className="flex justify-between text-gray-500">
          <span>Subtotal</span>
          <span>{formatCents(totals.subtotal)}</span>
        </div>
        <div className="flex justify-between border-b border-gray-200 pb-3 text-gray-500">
          <span>Discount</span>
          <span>- {formatCents(totals.discount)}</span>
        </div>
        <div className="flex items-center justify-between text-ink">
          <span className="font-semibold">Total</span>
          <span className="text-4xl">{formatCents(totals.total)}</span>
        </div>
        <Button
          className="flex w-full items-center justify-center gap-2 py-4 text-lg"
          disabled={lines.length === 0}
          onClick={onCheckout}
        >
          Complete Sale <ArrowForward />
        </Button>
      </div>
    </aside>
  );
}