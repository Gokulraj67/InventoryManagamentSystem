import api from "./api";
import type { Supplier } from "@/types";

export const supplierService = {
  getAll: () => api.get<Supplier[]>("/suppliers").then((r) => r.data),
  getById: (id: number) => api.get<Supplier>(`/suppliers/${id}`).then((r) => r.data),
  create: (data: Partial<Supplier>) => api.post<Supplier>("/suppliers", data).then((r) => r.data),
  update: (id: number, data: Partial<Supplier>) => api.put<Supplier>(`/suppliers/${id}`, data).then((r) => r.data),
  delete: (id: number) => api.delete(`/suppliers/${id}`),
};
