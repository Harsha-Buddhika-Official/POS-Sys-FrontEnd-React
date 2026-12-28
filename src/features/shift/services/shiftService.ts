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
};