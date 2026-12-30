import { returnHistoryApi } from "../api/returnHistoryApi";

const PAGE_SIZE = 20;

export const returnHistoryService = {
  getPage: (page: number) => returnHistoryApi.getPage(page, PAGE_SIZE),

  getById: (id: string) => returnHistoryApi.getById(id),
};