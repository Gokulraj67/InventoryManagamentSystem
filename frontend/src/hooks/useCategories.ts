import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { categoryService } from "@/services/categoryService";
import type { Category } from "@/types";

export function useCategories() {
  return useQuery({ queryKey: ["categories"], queryFn: categoryService.getAll });
}

export function useCreateCategory() {
  const qc = useQueryClient();
  return useMutation({ mutationFn: (data: Partial<Category>) => categoryService.create(data), onSuccess: () => qc.invalidateQueries({ queryKey: ["categories"] }) });
}

export function useUpdateCategory() {
  const qc = useQueryClient();
  return useMutation({ mutationFn: ({ id, data }: { id: number; data: Partial<Category> }) => categoryService.update(id, data), onSuccess: () => qc.invalidateQueries({ queryKey: ["categories"] }) });
}

export function useDeleteCategory() {
  const qc = useQueryClient();
  return useMutation({ mutationFn: categoryService.delete, onSuccess: () => qc.invalidateQueries({ queryKey: ["categories"], refetchType: "all" }) });
}
