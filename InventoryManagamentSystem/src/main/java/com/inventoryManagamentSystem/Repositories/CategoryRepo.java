package com.inventoryManagamentSystem.Repositories;

import com.inventoryManagamentSystem.Entities.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface CategoryRepo extends JpaRepository<Category,Long> {
}
