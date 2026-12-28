import { categoryApi } from "../api/categoryApi";

export const categoryService = {
  getActive: () => categoryApi.getActive(),
};