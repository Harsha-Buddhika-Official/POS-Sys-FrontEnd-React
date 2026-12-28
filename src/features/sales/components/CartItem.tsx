import Add from "@mui/icons-material/Add";
import Remove from "@mui/icons-material/Remove";
import { formatCents } from "../../../lib/money";
import { lineAmounts } from "../services/cartService";
import type { CartLine } from "../types";

interface Props {
  line: CartLine;
  onChangeQuantity: (id: string, delta: number) => void;
}

const STEP = "flex size-8 items-center justify-center rounded-full bg-white disabled:opacity-40";

export function CartItem({ line, onChangeQuantity }: Props) {
  const { product, quantity } = line;
  const { net, discount } = lineAmounts(line);

  return (
    <li className="flex items-center justify-between gap-2 rounded-xl border border-gray-200 p-3">
      <div>
        <p className="font-medium text-ink">{product.name}</p>
        <p className="text-sm text-muted">{formatCents(net)}</p>
        {discount > 0 && <p className="text-xs text-red-600">Saved {formatCents(discount)}</p>}
      </div>
      <div className="flex items-center gap-2 rounded-full bg-gray-100 p-1">
        <button type="button" aria-label="Decrease" className={STEP} onClick={() => onChangeQuantity(product.id, -1)}>
          <Remove fontSize="small" />
        </button>
        <span className="w-6 text-center font-semibold">{quantity}</span>
        <button type="button" aria-label="Increase" className={STEP} disabled={quantity >= product.stock} onClick={() => onChangeQuantity(product.id, 1)}>
          <Add fontSize="small" />
        </button>
      </div>
    </li>
  );
}