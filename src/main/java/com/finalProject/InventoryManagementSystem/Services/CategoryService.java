package com.finalProject.InventoryManagementSystem.Services;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.finalProject.InventoryManagementSystem.Entities.Category;
import com.finalProject.InventoryManagementSystem.Repositories.CategoryRepo;

@Service
public class CategoryService {
    @Autowired
    private CategoryRepo categoryRepo;

    public Category addCategory(Category ct) {
        // Ensure that the ID is not null and unique
        if (ct.getCatId() == null) {
            throw new IllegalArgumentException("Category ID cannot be null");
        }
        
        // Initialize subCategories to an empty list if it is null
        if (ct.getSubCategories() == null) {
            ct.setSubCategories(new ArrayList<>());
        }
        
        return categoryRepo.save(ct);
    }
    public List<Category> getAllCategories() {
        return categoryRepo.findAll();
    }

    public Category getByIdCategory(Long id) {
        Optional<Category> category = categoryRepo.findById(id);
        return category.orElse(null);
    }

    public void deleteCategory(Long id) {
        categoryRepo.deleteById(id);
    }

    public Category updateCategory(Long id, Category categoryDetails) {
        // Check if the category exists
        Category category = getByIdCategory(id);
        if (category == null) {
            throw new IllegalArgumentException("Category not found with ID: " + id);
        }
        category.setCatName(categoryDetails.getCatName());
        category.setCatDescription(categoryDetails.getCatDescription());
        return categoryRepo.save(category); // Save the updated category
    }
}