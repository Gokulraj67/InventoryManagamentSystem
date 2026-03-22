package com.inventoryManagamentSystem.Service;

import com.inventoryManagamentSystem.Entities.Brand;
import com.inventoryManagamentSystem.Entities.Category;
import com.inventoryManagamentSystem.Entities.Product;
import com.inventoryManagamentSystem.Entities.Supplier;
import com.inventoryManagamentSystem.Repositories.BrandRepo;
import com.inventoryManagamentSystem.Repositories.CategoryRepo;
import com.inventoryManagamentSystem.Repositories.ProductRepo;
import com.inventoryManagamentSystem.Repositories.SupplierRepo;
import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ProductService {

    private ProductRepo productRepo;
   private final CategoryRepo categoryRepo;
   private final BrandRepo brandRepo;
   private final SupplierRepo supplierRepo;

    public ProductService(ProductRepo productRepo, CategoryRepo categoryRepo, BrandRepo brandRepo, SupplierRepo supplierRepo) {
        this.productRepo = productRepo;
        this.categoryRepo = categoryRepo;
        this.brandRepo = brandRepo;
        this.supplierRepo = supplierRepo;
    }

    // add product
    public Product addProduct(Product product){

        // CATEGORY
        if(product.getCategory() != null){
            Category category = categoryRepo.findById(
                    product.getCategory().getCategoryId()
            ).orElseThrow(() -> new RuntimeException("Category not found"));

            product.setCategory(category);
        }

        // BRAND
        if(product.getBrand() != null){
            Brand brand = brandRepo.findById(
                    product.getBrand().getId()
            ).orElseThrow(() -> new RuntimeException("Brand not found"));

            product.setBrand(brand);
        }

        // SUPPLIER
        if(product.getSupplier() != null){
            Supplier supplier = supplierRepo.findById(
                    product.getSupplier().getSupplierId()
            ).orElseThrow(() -> new RuntimeException("Supplier not found"));

            product.setSupplier(supplier);
        }

        return productRepo.save(product);
    }

    @Transactional
    //delete product
    public void deleteProduct(Long id){
        if(!productRepo.existsById(id))
            throw new RuntimeException("id not found");
        productRepo.deleteById(id);
    }

    //getBy id
    public Product getById(Long id){
        return productRepo.findById(id).orElseThrow(()-> new RuntimeException("Id not found"));
    }

    //getAll
    public List<Product> getAllProduct(){
        return productRepo.findAll();
    }

    // update product
    public Product updateProduct(Long id , Product product){

        Product existingProduct = getById(id);

        existingProduct.setProductName(product.getProductName());
        existingProduct.setDescription(product.getDescription());
        existingProduct.setAvailability(product.isAvailability());
        existingProduct.setQuantity(product.getQuantity());

        // CATEGORY
        if(product.getCategory() != null){
            Category category = categoryRepo.findById(
                    product.getCategory().getCategoryId()
            ).orElseThrow(() -> new RuntimeException("Category not found"));

            existingProduct.setCategory(category);
        }

        // BRAND
        if(product.getBrand() != null){
            Brand brand = brandRepo.findById(
                    product.getBrand().getId()
            ).orElseThrow(() -> new RuntimeException("Brand not found"));

            existingProduct.setBrand(brand);
        }

        // SUPPLIER
        if(product.getSupplier() != null){
            Supplier supplier = supplierRepo.findById(
                    product.getSupplier().getSupplierId()
            ).orElseThrow(() -> new RuntimeException("Supplier not found"));

            existingProduct.setSupplier(supplier);
        }

        return productRepo.save(existingProduct);
    }
}
