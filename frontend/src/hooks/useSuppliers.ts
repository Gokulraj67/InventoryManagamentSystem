import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supplierService } from "@/services/supplierService";
import type { Supplier } from "@/types";

export function useSuppliers() {
  return useQuery({ queryKey: ["suppliers"], queryFn: supplierService.getAll });
}

export function useCreateSupplier() {
  const qc = useQueryClient();
  return useMutation({ mutationFn: (data: Partial<Supplier>) => supplierService.create(data), onSuccess: () => qc.invalidateQueries({ queryKey: ["suppliers"] }) });
}

export function useUpdateSupplier() {
  const qc = useQueryClient();
  return useMutation({ mutationFn: ({ id, data }: { id: number; data: Partial<Supplier> }) => supplierService.update(id, data), onSuccess: () => qc.invalidateQueries({ queryKey: ["suppliers"] }) });
}

export function useDeleteSupplier() {
  const qc = useQueryClient();
  return useMutation({ mutationFn: supplierService.delete, onSuccess: () => qc.invalidateQueries({ queryKey: ["suppliers"], refetchType: "all" }) });
}
