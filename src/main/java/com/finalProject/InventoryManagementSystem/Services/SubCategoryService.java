package com.finalProject.InventoryManagementSystem.Services;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.finalProject.InventoryManagementSystem.Entities.Category;
import com.finalProject.InventoryManagementSystem.Entities.SubCategory;
import com.finalProject.InventoryManagementSystem.Repositories.CategoryRepo;
import com.finalProject.InventoryManagementSystem.Repositories.SubCateoryRepo;

@Service
public class SubCategoryService {
    @Autowired
    private SubCateoryRepo subCategoryRepo;
    @Autowired
    private CategoryRepo categoryRepo; // Add this dependency
    public SubCategory addSubCategory(SubCategory subCategory) {
        // Ensure that the ID is not null and unique
        if (subCategory.getSubCatId() == null) {
            throw new IllegalArgumentException("SubCategory ID cannot be null");
        }
     // Validate and fetch the category
        if (subCategory.getCategory() == null || subCategory.getCategory().getCatId() == null) {
            throw new IllegalArgumentException("Category must be provided");
        }
     // Validate and fetch the category
        Category category = categoryRepo.findById(subCategory.getCategory().getCatId())
            .orElseThrow(() -> new IllegalArgumentException("Category not found"));
        subCategory.setCategory(category); // Attach managed entity
        
        return subCategoryRepo.save(subCategory);
    }

    public List<SubCategory> getAllSubCategories() {
        return subCategoryRepo.findAll();
    }

    public SubCategory getByIdSubCategory(Long id) {
        Optional<SubCategory> subCategory = subCategoryRepo.findById(id);
        return subCategory.orElse(null);
    }

    public void deleteSubCategory(Long id) {
        subCategoryRepo.deleteById(id);
    }

    public SubCategory updateSubCategory(Long id, SubCategory subCategoryDetails) {
        SubCategory subCategory = getByIdSubCategory(id);
        if (subCategory == null) {
            throw new IllegalArgumentException("SubCategory not found with ID: " + id);
        }
        subCategory.setSubCatName(subCategoryDetails.getSubCatName());
        subCategory.setSubCatDescription(subCategoryDetails.getSubCatDescription());
        if (subCategoryDetails.getCategory() != null) {
            Category category = categoryRepo.findById(subCategoryDetails.getCategory().getCatId())
                .orElseThrow(() -> new IllegalArgumentException("Category not found"));
            subCategory.setCategory(category);
        }
        return subCategoryRepo.save(subCategory);
    }
    public List<SubCategory> getSubCategoriesByCategory(Long categoryId) {
        return subCategoryRepo.findByCategoryCatId(categoryId); // Updated method call
    }
}