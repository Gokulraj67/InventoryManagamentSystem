package com.inventoryManagamentSystem.Repositories;

import com.inventoryManagamentSystem.Entities.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ProductRepo extends JpaRepository<Product,Long> {

}
