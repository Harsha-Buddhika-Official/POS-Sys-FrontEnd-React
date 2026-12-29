import { categoryApi } from "../api/categoryApi";

export const categoryService = {
  getActive: () => categoryApi.getActive(),
  getAll: () => categoryApi.getAll(),

  save: ({ id, name }: { id: string | null; name: string }) =>
    id === null ? categoryApi.create(name.trim()) : categoryApi.update(id, name.trim()),

  setActive: ({ id, active }: { id: string; active: boolean }) =>
    categoryApi.setActive(id, active),
};