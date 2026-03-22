import { Link } from "react-router-dom";
import { Package, Tag, Layers, Truck, Plus, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LoadingSpinner } from "@/components/LoadingSpinner";
import { ErrorState } from "@/components/ErrorState";
import { useProducts } from "@/hooks/useProducts";
import { useBrands } from "@/hooks/useBrands";
import { useCategories } from "@/hooks/useCategories";
import { useSuppliers } from "@/hooks/useSuppliers";

const Dashboard = () => {
  const products = useProducts();
  const brands = useBrands();
  const categories = useCategories();
  const suppliers = useSuppliers();

  const isLoading = products.isLoading || brands.isLoading || categories.isLoading || suppliers.isLoading;
  const isError = products.isError || brands.isError || categories.isError || suppliers.isError;

  if (isLoading) return <LoadingSpinner />;
  if (isError) return <ErrorState message="Failed to load dashboard data" onRetry={() => { products.refetch(); brands.refetch(); categories.refetch(); suppliers.refetch(); }} />;

  const productList = products.data ?? [];
  const lowStock = productList.filter((p) => p.quantity < 10);
  const unavailable = productList.filter((p) => !p.availability);

  const stats = [
    { label: "Total Products", value: productList.length, icon: Package, color: "text-primary" },
    { label: "Brands", value: brands.data?.length ?? 0, icon: Tag, color: "text-emerald-600" },
    { label: "Categories", value: categories.data?.length ?? 0, icon: Layers, color: "text-amber-600" },
    { label: "Suppliers", value: suppliers.data?.length ?? 0, icon: Truck, color: "text-sky-600" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Dashboard</h1>
          <p className="text-sm text-muted-foreground mt-1">Overview of your inventory</p>
        </div>
        <Button asChild>
          <Link to="/add-product"><Plus className="mr-2 h-4 w-4" />Add Product</Link>
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{s.label}</CardTitle>
              <s.icon className={`h-5 w-5 ${s.color}`} />
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold tabular-nums">{s.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {(lowStock.length > 0 || unavailable.length > 0) && (
        <div className="space-y-4">
          <h2 className="text-lg font-medium text-foreground flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-amber-500" />
            Stock Alerts
          </h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {lowStock.length > 0 && (
              <Card className="border-amber-200 bg-amber-50/50">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-amber-700">Low Stock ({lowStock.length})</CardTitle>
                </CardHeader>
                <CardContent className="space-y-1">
                  {lowStock.slice(0, 5).map((p) => (
                    <p key={p.productId} className="text-sm text-amber-800">
                      {p.productName} — <span className="font-medium tabular-nums">{p.quantity} left</span>
                    </p>
                  ))}
                  {lowStock.length > 5 && <p className="text-xs text-amber-600">+{lowStock.length - 5} more</p>}
                </CardContent>
              </Card>
            )}
            {unavailable.length > 0 && (
              <Card className="border-destructive/30 bg-destructive/5">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-destructive">Unavailable ({unavailable.length})</CardTitle>
                </CardHeader>
                <CardContent className="space-y-1">
                  {unavailable.slice(0, 5).map((p) => (
                    <p key={p.productId} className="text-sm text-destructive/80">{p.productName}</p>
                  ))}
                  {unavailable.length > 5 && <p className="text-xs text-destructive/60">+{unavailable.length - 5} more</p>}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        <Button variant="outline" asChild><Link to="/brands">Manage Brands</Link></Button>
        <Button variant="outline" asChild><Link to="/categories">Manage Categories</Link></Button>
        <Button variant="outline" asChild><Link to="/suppliers">Manage Suppliers</Link></Button>
      </div>
    </div>
  );
};

export default Dashboard;
