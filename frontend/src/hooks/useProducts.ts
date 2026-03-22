import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { productService } from "@/services/productService";

export function useProducts() {
  return useQuery({ queryKey: ["products"], queryFn: productService.getAll });
}

export function useProduct(id: number) {
  return useQuery({ queryKey: ["products", id], queryFn: () => productService.getById(id), enabled: !!id });
}

export function useCreateProduct() {
  const qc = useQueryClient();
  return useMutation({ mutationFn: productService.create, onSuccess: () => qc.invalidateQueries({ queryKey: ["products"] }) });
}

export function useUpdateProduct() {
  const qc = useQueryClient();
  return useMutation({ mutationFn: ({ id, data }: { id: number; data: Record<string, unknown> }) => productService.update(id, data), onSuccess: () => qc.invalidateQueries({ queryKey: ["products"] }) });
}

export function useDeleteProduct() {
  const qc = useQueryClient();
  return useMutation({ 
    mutationFn: productService.delete, 
    onSuccess: () => {
      console.log("Product deleted successfully, refetching products list");
      // Invalidate and immediately refetch the products list
      qc.invalidateQueries({ queryKey: ["products"], refetchType: "all" });
    },
    onError: (error) => {
      console.error("Delete product error:", error);
    }
  });
}
