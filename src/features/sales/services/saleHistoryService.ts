import { saleHistoryApi } from "../api/saleHistoryApi";

const PAGE_SIZE = 20;

export const saleHistoryService = {
  getPage: (page: number) => saleHistoryApi.getPage(page, PAGE_SIZE),

  getById: (id: string) => saleHistoryApi.getById(id),

  voidSale: ({ id, reason }: { id: string; reason: string }) =>
    saleHistoryApi.voidSale(id, reason.trim()),
};