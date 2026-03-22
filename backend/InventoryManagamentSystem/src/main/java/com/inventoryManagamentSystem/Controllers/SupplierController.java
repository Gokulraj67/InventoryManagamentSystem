package com.inventoryManagamentSystem.Controllers;

import com.inventoryManagamentSystem.Entities.Supplier;
import com.inventoryManagamentSystem.Service.SupplierService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.service.annotation.DeleteExchange;

import java.util.List;

@CrossOrigin(origins = "http://localhost:8081")
@RestController
@RequestMapping("/suppliers")
public class SupplierController {
    private final SupplierService supplierService;

    public SupplierController(SupplierService supplierService) {
        this.supplierService = supplierService;
    }

    //add
    @PostMapping
    public ResponseEntity<Supplier> addSupplier(@RequestBody Supplier supplier){
        return  ResponseEntity.ok(supplierService.addSupplier(supplier));
    }

    //delete
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSupplier(@PathVariable Long id){
        supplierService.deleteSupplierById(id);
        return ResponseEntity.noContent().build();
    }

    //update
    @PutMapping("/{id}")
    public ResponseEntity<Supplier> updateSupplier(@PathVariable Long id , @RequestBody Supplier supplier){
        return ResponseEntity.ok(supplierService.updateSupplier(id,supplier));
    }

    //get
    @GetMapping("/{id}")
    public  ResponseEntity<Supplier> getSupplierById(@PathVariable Long id){
        return ResponseEntity.ok(supplierService.getSupplierById(id));
    }

    @GetMapping
    public ResponseEntity<List<Supplier>> getAllSupplier(){
        return ResponseEntity.ok(supplierService.getAllSupplier());
    }
}
