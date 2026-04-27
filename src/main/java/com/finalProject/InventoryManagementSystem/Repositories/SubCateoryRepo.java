package com.finalProject.InventoryManagementSystem.Repositories;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.finalProject.InventoryManagementSystem.Entities.SubCategory;

public interface SubCateoryRepo extends JpaRepository<SubCategory, Long> {
    List<SubCategory> findByCategoryCatId(Long categoryId);


	
}
