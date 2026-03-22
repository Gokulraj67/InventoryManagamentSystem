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
import { useSuppliers, useCreateSupplier, useUpdateSupplier, useDeleteSupplier } from "@/hooks/useSuppliers";
import { toast } from "sonner";

const Suppliers = () => {
  const { data: suppliers, isLoading, isError, refetch } = useSuppliers();
  const createSup = useCreateSupplier();
  const updateSup = useUpdateSupplier();
  const deleteSup = useDeleteSupplier();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [form, setForm] = useState({ name: "", vendorName: "", contact: "" });
  const [deleteId, setDeleteId] = useState<number | null>(null);

  if (isLoading) return <LoadingSpinner />;
  if (isError) return <ErrorState message="Failed to load suppliers" onRetry={refetch} />;

  const openCreate = () => { setEditId(null); setForm({ name: "", vendorName: "", contact: "" }); setDialogOpen(true); };
  const openEdit = (s: { supplierId: number; name: string; vendorName: string; contact: string }) => {
    setEditId(s.supplierId); setForm({ name: s.name, vendorName: s.vendorName, contact: s.contact }); setDialogOpen(true);
  };

  const handleSave = () => {
    if (!form.name.trim()) { toast.error("Name is required"); return; }
    const payload = { name: form.name.trim(), vendorName: form.vendorName.trim(), contact: form.contact.trim() };
    const onSuccess = () => { toast.success(editId ? "Supplier updated" : "Supplier created"); setDialogOpen(false); };
    const onError = () => toast.error("Operation failed");
    if (editId) {
      updateSup.mutate({ id: editId, data: payload }, { onSuccess, onError });
    } else {
      createSup.mutate(payload, { onSuccess, onError });
    }
  };

  const handleDelete = () => {
    if (deleteId === null) return;
    deleteSup.mutate(deleteId, {
      onSuccess: () => { toast.success("Supplier deleted"); setDeleteId(null); },
      onError: () => toast.error("Failed to delete"),
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Suppliers</h1>
        <Button onClick={openCreate}><Plus className="mr-2 h-4 w-4" />Add Supplier</Button>
      </div>

      {(suppliers ?? []).length === 0 ? (
        <p className="text-muted-foreground text-center py-8">No suppliers yet.</p>
      ) : (
        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Vendor Name</TableHead>
                <TableHead className="hidden sm:table-cell">Contact</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {(suppliers ?? []).map((s) => (
                <TableRow key={s.supplierId}>
                  <TableCell className="font-medium">{s.name}</TableCell>
                  <TableCell>{s.vendorName}</TableCell>
                  <TableCell className="hidden sm:table-cell">{s.contact}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button variant="ghost" size="icon" onClick={() => openEdit(s)}><Pencil className="h-4 w-4" /></Button>
                      <Button variant="ghost" size="icon" onClick={() => setDeleteId(s.supplierId)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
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
          <DialogHeader><DialogTitle>{editId ? "Edit Supplier" : "Add Supplier"}</DialogTitle></DialogHeader>
          <div className="space-y-3 py-2">
            <div className="space-y-1.5">
              <Label>Name *</Label>
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label>Vendor Name</Label>
              <Input value={form.vendorName} onChange={(e) => setForm({ ...form, vendorName: e.target.value })} />
            </div>
            <div className="space-y-1.5">
              <Label>Contact</Label>
              <Input value={form.contact} onChange={(e) => setForm({ ...form, contact: e.target.value })} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSave} disabled={createSup.isPending || updateSup.isPending}>
              {createSup.isPending || updateSup.isPending ? "Saving…" : "Save"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <DeleteConfirmDialog open={deleteId !== null} onOpenChange={(o) => { if (!o) setDeleteId(null); }} onConfirm={handleDelete} title="Delete this supplier?" />
    </div>
  );
};

export default Suppliers;
