package com.inventoryManagamentSystem.Service;

import com.inventoryManagamentSystem.Entities.Brand;
import com.inventoryManagamentSystem.Entities.Category;
import com.inventoryManagamentSystem.Repositories.BrandRepo;
import com.inventoryManagamentSystem.Repositories.CategoryRepo;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class BrandService {

    private final BrandRepo brandRepo;
    private  final CategoryRepo categoryRepo;

    BrandService(BrandRepo brandRepo, CategoryRepo categoryRepo){
        this.categoryRepo=categoryRepo;
        this.brandRepo = brandRepo;
    }
    //add Brand
    public Brand addBrand(Brand brand){

        if(brand.getCategoryList() != null){

            List<Category> categoryList = new ArrayList<>();

            for(Category category : brand.getCategoryList()){

                Category existingCategory = categoryRepo.findById(category.getCategoryId())
                        .orElseThrow(() -> new RuntimeException(
                                "Category not found with ID: " + category.getCategoryId()
                        ));

                categoryList.add(existingCategory);
            }

            brand.setCategoryList(categoryList);
        }

        return brandRepo.save(brand);
    }
    //delete Brand
    public void  deleteBrand(Long id){
        if(!brandRepo.existsById(id))
            throw new RuntimeException("Id not found");
         brandRepo.deleteById(id);
    }
    //updateBrand
    public Brand updateBrand(Long id, Brand brand){
        Brand existingBrand =getBrandById(id);

        existingBrand.setBrandName(brand.getBrandName());

        return  brandRepo.save(existingBrand);
    }
    //getBrand
    public Brand getBrandById(Long id){
        return brandRepo.findById(id).orElseThrow(()-> new RuntimeException("Id not found"));
    }

    //getAll
    public List<Brand> getALlBrand(){
        return brandRepo.findAll();
    }
}
