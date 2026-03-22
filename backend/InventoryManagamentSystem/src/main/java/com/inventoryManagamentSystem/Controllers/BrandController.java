package com.inventoryManagamentSystem.Controllers;

import com.inventoryManagamentSystem.Entities.Brand;
import com.inventoryManagamentSystem.Service.BrandService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:8081")
@RestController
@RequestMapping("/brands")
public class BrandController {

    private final BrandService brandService;


    public BrandController(BrandService brandService) {
        this.brandService = brandService;
    }

    //add
    @PostMapping
    public ResponseEntity<Brand> addBrand(@RequestBody Brand brand){
        return ResponseEntity.ok(brandService.addBrand(brand));
    }
    //delete
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBrandById(@PathVariable Long id){
        brandService.deleteBrand(id);
        return ResponseEntity.noContent().build();
    }
    //update
    @PutMapping("/{id}")
    public ResponseEntity<Brand> updateBrand(@PathVariable Long id , @RequestBody Brand brand){
        return ResponseEntity.ok(brandService.updateBrand(id,brand));
    }
    //get
    @GetMapping("/{id}")
    public ResponseEntity<Brand> getBrandById(@PathVariable Long id){
        return ResponseEntity.ok(brandService.getBrandById(id));
    }

    //getAll
    @GetMapping
    public ResponseEntity<List<Brand>> getAllBrand(){
        return ResponseEntity.ok(brandService.getALlBrand());
    }
}
