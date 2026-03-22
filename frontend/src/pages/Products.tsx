import { useState } from "react";
import { Link } from "react-router-dom";
import { Plus, Search, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { ErrorState } from "@/components/ErrorState";
import { DeleteConfirmDialog } from "@/components/DeleteConfirmDialog";
import { useProducts, useDeleteProduct } from "@/hooks/useProducts";
import { toast } from "sonner";

const Products = () => {
  const { data: products, isLoading, isError, refetch } = useProducts();
  const deleteProduct = useDeleteProduct();
  const [search, setSearch] = useState("");
  const [deleteId, setDeleteId] = useState<number | null>(null);

  if (isLoading) return <LoadingSpinner />;
  if (isError) return <ErrorState message="Failed to load products" onRetry={refetch} />;

  const filtered = (products ?? []).filter((p) =>
    p.productName.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = () => {
    if (deleteId === null) return;
    console.log("Deleting product with ID:", deleteId);
    deleteProduct.mutate(deleteId, {
      onSuccess: () => { 
        console.log("Delete successful, showing toast");
        toast.success("Product deleted"); 
        setDeleteId(null); 
      },
      onError: (error) => {
        console.error("Delete error:", error);
        toast.error("Failed to delete product");
      },
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Products</h1>
        <Button asChild>
          <Link to="/add-product"><Plus className="mr-2 h-4 w-4" />Add Product</Link>
        </Button>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search products…" value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" />
      </div>

      {filtered.length === 0 ? (
        <p className="text-muted-foreground py-8 text-center">No products found.</p>
      ) : (
        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead className="hidden md:table-cell">Description</TableHead>
                <TableHead>Qty</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="hidden lg:table-cell">Category</TableHead>
                <TableHead className="hidden lg:table-cell">Brand</TableHead>
                <TableHead className="hidden xl:table-cell">Supplier</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((p) => (
                <TableRow key={p.productId}>
                  <TableCell className="font-medium">{p.productName}</TableCell>
                  <TableCell className="hidden md:table-cell max-w-[200px] truncate text-muted-foreground">{p.description}</TableCell>
                  <TableCell className="tabular-nums">{p.quantity}</TableCell>
                  <TableCell>
                    <Badge variant={p.availability ? "default" : "destructive"}>
                      {p.availability ? "Available" : "Unavailable"}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">{p.category?.categoryName ?? "—"}</TableCell>
                  <TableCell className="hidden lg:table-cell">{p.brand?.brandName ?? "—"}</TableCell>
                  <TableCell className="hidden xl:table-cell">{p.supplier?.name ?? "—"}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" asChild>
                        <Link to={`/edit-product/${p.productId}`}><Pencil className="h-4 w-4" /></Link>
                      </Button>
                      <Button variant="ghost" size="icon" onClick={() => setDeleteId(p.productId)}>
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <DeleteConfirmDialog
        open={deleteId !== null}
        onOpenChange={(open) => { if (!open) setDeleteId(null); }}
        onConfirm={handleDelete}
        title="Delete this product?"
        description="This will permanently remove the product from your inventory."
      />
    </div>
  );
};

export default Products;
