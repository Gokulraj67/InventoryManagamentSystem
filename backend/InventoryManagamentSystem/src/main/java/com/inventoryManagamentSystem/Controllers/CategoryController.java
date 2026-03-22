package com.inventoryManagamentSystem.Controllers;

import com.inventoryManagamentSystem.Entities.Category;
import com.inventoryManagamentSystem.Repositories.CategoryRepo;
import com.inventoryManagamentSystem.Service.CategoryService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:8081")
@RestController
@RequestMapping("/categories")
public class CategoryController {

    private final CategoryService categoryService;
    public CategoryController (CategoryService categoryService){
        this.categoryService=categoryService;
    }

    //add
    @PostMapping
    public ResponseEntity<Category> addCategory(@RequestBody Category category){
        return ResponseEntity.ok(categoryService.addCategory(category));
    }

    //delete
    @DeleteMapping("/{id}")
    public  ResponseEntity<Void> deleteCategory(@PathVariable Long id ){
        categoryService.deleteCategory(id);
        return ResponseEntity.noContent().build();
    }

    //update
    @PutMapping("/{id}")
    public ResponseEntity<Category> updateCategory(@PathVariable Long id , @RequestBody Category category){
        return ResponseEntity.ok(categoryService.updateCategory(id,category));
    }

    //get
    @GetMapping("/{id}")
    public ResponseEntity<Category> getById(@PathVariable Long id ){
        return ResponseEntity.ok(categoryService.getCategoryById(id));
    }

    @GetMapping
     public List<Category> getAllCategory(){
        return categoryService.getAllCategories();
     }
}
