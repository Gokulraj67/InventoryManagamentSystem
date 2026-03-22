package com.inventoryManagamentSystem.Service;

import com.inventoryManagamentSystem.Entities.Brand;
import com.inventoryManagamentSystem.Entities.Category;
import com.inventoryManagamentSystem.Entities.Product;
import com.inventoryManagamentSystem.Repositories.BrandRepo;
import com.inventoryManagamentSystem.Repositories.CategoryRepo;
import com.inventoryManagamentSystem.Repositories.ProductRepo;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;


@Service
public class CategoryService {

    private CategoryRepo categoryRepo;
    private final BrandRepo brandRepo;
    private final ProductRepo productRepo;

    public CategoryService(CategoryRepo categoryRepo, BrandRepo brandRepo, ProductRepo productRepo){
        this.categoryRepo = categoryRepo;
        this.brandRepo = brandRepo;
        this.productRepo = productRepo;
    }


    //addCategory
    public Category addCategory(Category category) {


        // getting list of products
        List<Product> products = new ArrayList<>();
        if (category.getProducts() != null) {
            for (Product product : category.getProducts()) {
                products.add(product);
            }
        }
        category.setProducts(products);

        // getting list of brands
        List<Brand> brandList =  new ArrayList<>();
        if(category.getBrandList()!=null){
            for(Brand brand :  category.getBrandList()){
                brandList.add(brand);
            }
        }
        category.setBrandList(brandList);


        return categoryRepo.save(category);
    }


    // Get all categories
    public List<Category> getAllCategories() {
        return categoryRepo.findAll();
    }




    //deleteCategory
    public void deleteCategory(Long id){
        if(!categoryRepo.existsById(id))
            throw new RuntimeException("Id not found !");
        categoryRepo.deleteById(id);
    }

    //getCategory
    public Category getCategoryById(Long id){
        return categoryRepo.findById(id).orElseThrow(()-> new RuntimeException("Id not found !"));
    }
    //updateCategory
    public Category updateCategory(Long id , Category category){
        Category existingCategory = getCategoryById(id);

        existingCategory.setCategoryName(category.getCategoryName());


        return categoryRepo.save(existingCategory);

    }

}
