import api from "./api";
import type { Category } from "@/types";

export const categoryService = {
  getAll: () => api.get<Category[]>("/categories").then((r) => r.data),
  getById: (id: number) => api.get<Category>(`/categories/${id}`).then((r) => r.data),
  create: (data: Partial<Category>) => api.post<Category>("/categories", data).then((r) => r.data),
  update: (id: number, data: Partial<Category>) => api.put<Category>(`/categories/${id}`, data).then((r) => r.data),
  delete: (id: number) => api.delete(`/categories/${id}`),
};
