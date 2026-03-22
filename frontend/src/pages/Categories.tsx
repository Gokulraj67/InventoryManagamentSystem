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
import { useCategories, useCreateCategory, useUpdateCategory, useDeleteCategory } from "@/hooks/useCategories";
import { toast } from "sonner";

const Categories = () => {
  const { data: categories, isLoading, isError, refetch } = useCategories();
  const createCat = useCreateCategory();
  const updateCat = useUpdateCategory();
  const deleteCat = useDeleteCategory();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [deleteId, setDeleteId] = useState<number | null>(null);

  if (isLoading) return <LoadingSpinner />;
  if (isError) return <ErrorState message="Failed to load categories" onRetry={refetch} />;

  const openCreate = () => { setEditId(null); setName(""); setDialogOpen(true); };
  const openEdit = (id: number, catName: string) => { setEditId(id); setName(catName); setDialogOpen(true); };

  const handleSave = () => {
    if (!name.trim()) { toast.error("Category name is required"); return; }
    const onSuccess = () => { toast.success(editId ? "Category updated" : "Category created"); setDialogOpen(false); };
    const onError = () => toast.error("Operation failed");
    if (editId) {
      updateCat.mutate({ id: editId, data: { categoryName: name.trim() } }, { onSuccess, onError });
    } else {
      createCat.mutate({ categoryName: name.trim() }, { onSuccess, onError });
    }
  };

  const handleDelete = () => {
    if (deleteId === null) return;
    deleteCat.mutate(deleteId, {
      onSuccess: () => { toast.success("Category deleted"); setDeleteId(null); },
      onError: () => toast.error("Failed to delete"),
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Categories</h1>
        <Button onClick={openCreate}><Plus className="mr-2 h-4 w-4" />Add Category</Button>
      </div>

      {(categories ?? []).length === 0 ? (
        <p className="text-muted-foreground text-center py-8">No categories yet.</p>
      ) : (
        <div className="rounded-lg border">
          <Table>
            <TableHeader><TableRow><TableHead>Category Name</TableHead><TableHead className="text-right">Actions</TableHead></TableRow></TableHeader>
            <TableBody>
              {(categories ?? []).map((c) => (
                <TableRow key={c.categoryId}>
                  <TableCell className="font-medium">{c.categoryName}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" onClick={() => openEdit(c.categoryId, c.categoryName)}><Pencil className="h-4 w-4" /></Button>
                      <Button variant="ghost" size="icon" onClick={() => setDeleteId(c.categoryId)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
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
          <DialogHeader><DialogTitle>{editId ? "Edit Category" : "Add Category"}</DialogTitle></DialogHeader>
          <div className="space-y-3 py-2">
            <Label htmlFor="categoryName">Category Name</Label>
            <Input id="categoryName" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} disabled={createCat.isPending || updateCat.isPending}>
              {createCat.isPending || updateCat.isPending ? "Saving…" : "Save"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <DeleteConfirmDialog open={deleteId !== null} onOpenChange={(o) => { if (!o) setDeleteId(null); }} onConfirm={handleDelete} title="Delete this category?" />
    </div>
  );
};

export default Categories;
