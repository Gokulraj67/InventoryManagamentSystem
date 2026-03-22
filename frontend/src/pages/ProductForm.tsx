import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { ErrorState } from "@/components/ErrorState";
import { useProduct, useCreateProduct, useUpdateProduct } from "@/hooks/useProducts";
import { useBrands } from "@/hooks/useBrands";
import { useCategories } from "@/hooks/useCategories";
import { useSuppliers } from "@/hooks/useSuppliers";
import { toast } from "sonner";

const ProductForm = () => {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();
  const productQuery = useProduct(Number(id));
  const brands = useBrands();
  const categories = useCategories();
  const suppliers = useSuppliers();
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();

  const [form, setForm] = useState({
    productName: "",
    description: "",
    quantity: 0,
    availability: true,
    categoryId: "",
    brandId: "",
    supplierId: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isEdit && productQuery.data) {
      const p = productQuery.data;
      setForm({
        productName: p.productName,
        description: p.description ?? "",
        quantity: p.quantity,
        availability: p.availability,
        categoryId: p.category?.categoryId?.toString() ?? "",
        brandId: p.brand?.id?.toString() ?? "",
        supplierId: p.supplier?.supplierId?.toString() ?? "",
      });
    }
  }, [isEdit, productQuery.data]);

  const isLoading = (isEdit && productQuery.isLoading) || brands.isLoading || categories.isLoading || suppliers.isLoading;
  if (isLoading) return <LoadingSpinner />;
  if (isEdit && productQuery.isError) return <ErrorState message="Failed to load product" onRetry={productQuery.refetch} />;

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.productName.trim()) e.productName = "Name is required";
    if (form.quantity < 0) e.quantity = "Quantity must be ≥ 0";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;

    const payload: Record<string, unknown> = {
      productName: form.productName.trim(),
      description: form.description.trim(),
      quantity: form.quantity,
      availability: form.availability,
    };
    if (form.categoryId) payload.category = { categoryId: Number(form.categoryId) };
    if (form.brandId) payload.brand = { id: Number(form.brandId) };
    if (form.supplierId) payload.supplier = { supplierId: Number(form.supplierId) };

    const onSuccess = () => {
      toast.success(isEdit ? "Product updated" : "Product created");
      navigate("/products");
    };
    const onError = () => toast.error(isEdit ? "Failed to update" : "Failed to create");

    if (isEdit) {
      updateProduct.mutate({ id: Number(id), data: payload }, { onSuccess, onError });
    } else {
      createProduct.mutate(payload, { onSuccess, onError });
    }
  };

  const isSaving = createProduct.isPending || updateProduct.isPending;

  return (
    <div className="max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle>{isEdit ? "Edit Product" : "Add Product"}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <Label htmlFor="productName">Product Name *</Label>
              <Input id="productName" value={form.productName} onChange={(e) => setForm({ ...form, productName: e.target.value })} />
              {errors.productName && <p className="text-sm text-destructive">{errors.productName}</p>}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="quantity">Quantity</Label>
                <Input id="quantity" type="number" min={0} value={form.quantity} onChange={(e) => setForm({ ...form, quantity: Number(e.target.value) })} />
                {errors.quantity && <p className="text-sm text-destructive">{errors.quantity}</p>}
              </div>
              <div className="flex items-center gap-3 pt-6">
                <Switch checked={form.availability} onCheckedChange={(v) => setForm({ ...form, availability: v })} />
                <Label>Available</Label>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className="space-y-1.5">
                <Label>Category</Label>
                <Select value={form.categoryId} onValueChange={(v) => setForm({ ...form, categoryId: v })}>
                  <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    {(categories.data ?? []).map((c) => (
                      <SelectItem key={c.categoryId} value={c.categoryId.toString()}>{c.categoryName}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Brand</Label>
                <Select value={form.brandId} onValueChange={(v) => setForm({ ...form, brandId: v })}>
                  <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    {(brands.data ?? []).map((b) => (
                      <SelectItem key={b.id} value={b.id.toString()}>{b.brandName}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Supplier</Label>
                <Select value={form.supplierId} onValueChange={(v) => setForm({ ...form, supplierId: v })}>
                  <SelectTrigger><SelectValue placeholder="Select" /></SelectTrigger>
                  <SelectContent>
                    {(suppliers.data ?? []).map((s) => (
                      <SelectItem key={s.supplierId} value={s.supplierId.toString()}>{s.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <Button type="submit" disabled={isSaving}>{isSaving ? "Saving…" : isEdit ? "Update Product" : "Create Product"}</Button>
              <Button type="button" variant="outline" onClick={() => navigate("/products")}>Cancel</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default ProductForm;
