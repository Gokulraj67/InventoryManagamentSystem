import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { brandService } from "@/services/brandService";
import type { Brand } from "@/types";

export function useBrands() {
  return useQuery({ queryKey: ["brands"], queryFn: brandService.getAll });
}

export function useCreateBrand() {
  const qc = useQueryClient();
  return useMutation({ mutationFn: (data: Partial<Brand>) => brandService.create(data), onSuccess: () => qc.invalidateQueries({ queryKey: ["brands"] }) });
}

export function useUpdateBrand() {
  const qc = useQueryClient();
  return useMutation({ mutationFn: ({ id, data }: { id: number; data: Partial<Brand> }) => brandService.update(id, data), onSuccess: () => qc.invalidateQueries({ queryKey: ["brands"] }) });
}

export function useDeleteBrand() {
  const qc = useQueryClient();
  return useMutation({ mutationFn: brandService.delete, onSuccess: () => qc.invalidateQueries({ queryKey: ["brands"], refetchType: "all" }) });
}
