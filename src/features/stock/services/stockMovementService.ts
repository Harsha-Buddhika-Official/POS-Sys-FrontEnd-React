import { stockMovementApi } from "../api/stockMovementApi";

const PAGE_SIZE = 20;

export const stockMovementService = {
  /** productId = "" නම් සියලුම products */
  getPage: (page: number, productId: string) =>
    stockMovementApi.getPage(page, PAGE_SIZE, productId || undefined),
};