import { centsToAmount } from "../../../lib/money";
import { shiftApi } from "../api/shiftApi";
import type { Shift } from "../types";

export const shiftService = {
  async getCurrent(): Promise<Shift | null> {
    // TanStack Query එක undefined භාර ගන්නේ නැහැ
    return (await shiftApi.current()) ?? null;
  },

  /** openingCents = null නම් cash drawer එක off */
  open(openingCents: number | null): Promise<Shift> {
    return shiftApi.open(
      openingCents === null ? {} : { openingCash: centsToAmount(openingCents) },
    );
  },

  /** closingCents = null නම් මේ shift එකට cash ගණන් කිරීමක් නැහැ */
  close({ id, closingCents }: { id: string; closingCents: number | null }): Promise<Shift> {
    return shiftApi.close(
      id,
      closingCents === null ? {} : { closingCash: centsToAmount(closingCents) },
    );
  },
};