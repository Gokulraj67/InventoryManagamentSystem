export interface Brand {
  id: number;
  brandName: string;
}

export interface Category {
  categoryId: number;
  categoryName: string;
}

export interface Supplier {
  supplierId: number;
  name: string;
  vendorName: string;
  contact: string;
}

export interface Product {
  productId: number;
  productName: string;
  description: string;
  quantity: number;
  availability: boolean;
  category: Category;
  brand: Brand;
  supplier: Supplier;
}

export interface ProductFormData {
  productName: string;
  description: string;
  quantity: number;
  availability: boolean;
  categoryId: number;
  brandId: number;
  supplierId: number;
}
