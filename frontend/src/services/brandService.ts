import api from "./api";
import type { Brand } from "@/types";

export const brandService = {
  getAll: () => api.get<Brand[]>("/brands").then((r) => r.data),
  getById: (id: number) => api.get<Brand>(`/brands/${id}`).then((r) => r.data),
  create: (data: Partial<Brand>) => api.post<Brand>("/brands", data).then((r) => r.data),
  update: (id: number, data: Partial<Brand>) => api.put<Brand>(`/brands/${id}`, data).then((r) => r.data),
  delete: (id: number) => api.delete(`/brands/${id}`),
};
