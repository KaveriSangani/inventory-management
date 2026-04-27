package com.finalProject.InventoryManagementSystem.Repositories;



import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.finalProject.InventoryManagementSystem.Entities.Products;


@Repository
public interface ProductRepo extends JpaRepository<Products,Long> {
	 List<Products> findByStatus(String status);
	// Add this repository method
	 @Query("SELECT p FROM Products p LEFT JOIN FETCH p.subCategory WHERE p.subCategory.subCatId = ?1")
	 List<Products> findBySubCategorySubCatId(Long subCatId);
	 @Query("SELECT p FROM Products p LEFT JOIN FETCH p.subCategory")
	 List<Products> findAllWithSubCategory();
}

