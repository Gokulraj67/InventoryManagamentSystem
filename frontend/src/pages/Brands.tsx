import { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { ErrorState } from "@/components/ErrorState";
import { DeleteConfirmDialog } from "@/components/DeleteConfirmDialog";
import { useBrands, useCreateBrand, useUpdateBrand, useDeleteBrand } from "@/hooks/useBrands";
import { toast } from "sonner";

const Brands = () => {
  const { data: brands, isLoading, isError, refetch } = useBrands();
  const createBrand = useCreateBrand();
  const updateBrand = useUpdateBrand();
  const deleteBrand = useDeleteBrand();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [deleteId, setDeleteId] = useState<number | null>(null);

  if (isLoading) return <LoadingSpinner />;
  if (isError) return <ErrorState message="Failed to load brands" onRetry={refetch} />;

  const openCreate = () => { setEditId(null); setName(""); setDialogOpen(true); };
  const openEdit = (id: number, brandName: string) => { setEditId(id); setName(brandName); setDialogOpen(true); };

  const handleSave = () => {
    if (!name.trim()) { toast.error("Brand name is required"); return; }
    const onSuccess = () => { toast.success(editId ? "Brand updated" : "Brand created"); setDialogOpen(false); };
    const onError = () => toast.error("Operation failed");
    if (editId) {
      updateBrand.mutate({ id: editId, data: { brandName: name.trim() } }, { onSuccess, onError });
    } else {
      createBrand.mutate({ brandName: name.trim() }, { onSuccess, onError });
    }
  };

  const handleDelete = () => {
    if (deleteId === null) return;
    deleteBrand.mutate(deleteId, {
      onSuccess: () => { toast.success("Brand deleted"); setDeleteId(null); },
      onError: () => toast.error("Failed to delete"),
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Brands</h1>
        <Button onClick={openCreate}><Plus className="mr-2 h-4 w-4" />Add Brand</Button>
      </div>

      {(brands ?? []).length === 0 ? (
        <p className="text-muted-foreground text-center py-8">No brands yet.</p>
      ) : (
        <div className="rounded-lg border">
          <Table>
            <TableHeader><TableRow><TableHead>Brand Name</TableHead><TableHead className="text-right">Actions</TableHead></TableRow></TableHeader>
            <TableBody>
              {(brands ?? []).map((b) => (
                <TableRow key={b.id}>
                  <TableCell className="font-medium">{b.brandName}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" onClick={() => openEdit(b.id, b.brandName)}><Pencil className="h-4 w-4" /></Button>
                      <Button variant="ghost" size="icon" onClick={() => setDeleteId(b.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>{editId ? "Edit Brand" : "Add Brand"}</DialogTitle></DialogHeader>
          <div className="space-y-3 py-2">
            <Label htmlFor="brandName">Brand Name</Label>
            <Input id="brandName" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} disabled={createBrand.isPending || updateBrand.isPending}>
              {createBrand.isPending || updateBrand.isPending ? "Saving…" : "Save"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <DeleteConfirmDialog open={deleteId !== null} onOpenChange={(o) => { if (!o) setDeleteId(null); }} onConfirm={handleDelete} title="Delete this brand?" />
    </div>
  );
};

export default Brands;
