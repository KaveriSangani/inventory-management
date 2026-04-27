package com.finalProject.InventoryManagementSystem.Controllers;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.finalProject.InventoryManagementSystem.Entities.SubCategory;
import com.finalProject.InventoryManagementSystem.Services.SubCategoryService;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/api")
public class SubCategoryController {
    @Autowired
    private SubCategoryService subCategoryService;

    // Get all subcategories
    @GetMapping("/subcategories")
    public ResponseEntity<List<SubCategory>> getAllSubCategories() {
        List<SubCategory> subCategories = subCategoryService.getAllSubCategories();
        return ResponseEntity.ok(subCategories);
    }

    // Create a new subcategory
    @PostMapping("/subcategories")
    public ResponseEntity<SubCategory> saveSubCategory(@RequestBody SubCategory subCategory) {
        if (subCategory.getSubCatId() == null) {
            return ResponseEntity.badRequest().body(null);
        }
        SubCategory savedSubCategory = subCategoryService.addSubCategory(subCategory);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedSubCategory);
    }

    // Get subcategory by ID
    @GetMapping("/subcategories/{id}")
    public ResponseEntity<SubCategory> getSubCategoryById(@PathVariable Long id) {
        SubCategory subCategory = subCategoryService.getByIdSubCategory(id);
        return ResponseEntity.ok(subCategory);
    }

    // Update subcategory
    @PutMapping("/subcategories/{id}")
    public ResponseEntity<SubCategory> updateSubCategory(@PathVariable Long id, @RequestBody SubCategory subCategoryDetails) {
        SubCategory updatedSubCategory = subCategoryService.updateSubCategory(id, subCategoryDetails);
        return ResponseEntity.ok(updatedSubCategory);
    }

    // Delete subcategory
    @DeleteMapping("/subcategories/{id}")
    public ResponseEntity<Void> deleteSubCategory(@PathVariable Long id) {
        subCategoryService.deleteSubCategory(id);
        return ResponseEntity.noContent().build();
    }
 // Add this endpoint to your SubCategoryController.java
    @GetMapping("/subcategories/byCategory")
    public ResponseEntity<List<SubCategory>> getSubCategoriesByCategory(
        @RequestParam Long categoryId) {
        List<SubCategory> subCategories = subCategoryService.getSubCategoriesByCategory(categoryId);
        return new ResponseEntity<>(subCategories, HttpStatus.OK);
    }
 // In SubCategoryController.java
    
   
}