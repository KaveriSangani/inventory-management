package com.finalProject.InventoryManagementSystem.Services;

import java.io.IOException;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.finalProject.InventoryManagementSystem.Entities.Products;
import com.finalProject.InventoryManagementSystem.Entities.SubCategory;
import com.finalProject.InventoryManagementSystem.Repositories.ProductRepo;
import com.finalProject.InventoryManagementSystem.Repositories.SubCateoryRepo;

@Service
public class ProductService {

    @Autowired
    private ProductRepo productRepo;

    @Autowired
   private SubCateoryRepo subCategoryRepository; // Inject the SubCategory repository

    public Products addProduct(Products pd, MultipartFile imageFile, Long subCategoryId) throws IOException {
        // Fetch the SubCategory based on the provided ID
        SubCategory subCategory = subCategoryRepository.findById(subCategoryId)
                .orElseThrow(() -> new RuntimeException("SubCategory not found"));
        pd.setSubCategory(subCategory); // Set the fetched SubCategory

        // Existing image handling code
        if (imageFile != null && !imageFile.isEmpty()) {
            pd.setImageName(imageFile.getOriginalFilename());
            pd.setImageType(imageFile.getContentType());
            pd.setImageData(imageFile.getBytes());
        }
        
        return productRepo.save(pd);
    }

    public List<Products> getAllProducts() {
        return productRepo.findAllWithSubCategory(); // Use custom query
    }

 // ProductService.java
    public Products getByIdProduct(Long id) {
        Optional<Products> productOpt = productRepo.findById(id);
        if (productOpt.isPresent()) {
            Products product = productOpt.get();
            if (product.getImageData() != null) {
                // Encode image to Base64
                String base64Image = "data:" + product.getImageType() + ";base64," + 
                    java.util.Base64.getEncoder().encodeToString(product.getImageData());
                product.setImageDataBase64(base64Image);
            }
            return product;
        } else {
            return null;
        }
    }

    public void deleteProduct(Long id) {
        productRepo.deleteById(id);
    }

    public List<Products> getProductsByStatus(String status) {
        return productRepo.findByStatus(status);
    }

    public Products updateProduct(Long id, Products product, MultipartFile imageFile, Long subCategoryId) throws IOException {
        // Find the existing product
        Products existingProduct = productRepo.findById(id).orElseThrow(() -> new RuntimeException("Product not found"));
        
        // Update the fields
        existingProduct.setPname(product.getPname());
        existingProduct.setPprice(product.getPprice());

        // Fetch and set the SubCategory using the repository
      SubCategory subCategory = subCategoryRepository.findById(subCategoryId)
                .orElseThrow(() -> new RuntimeException("SubCategory not found"));
        existingProduct.setSubCategory(subCategory); // Update the subcategory reference

        existingProduct.setSupplier(product.getSupplier());
        existingProduct.setDiscount(product.getDiscount());
        existingProduct.setQuantity(product.getQuantity());
        existingProduct.setStatus(product.getStatus());

        // Handle image if provided
        if (imageFile != null && !imageFile.isEmpty()) {
            existingProduct.setImageName(imageFile.getOriginalFilename());
            existingProduct.setImageType(imageFile.getContentType());
            existingProduct.setImageData(imageFile.getBytes());
        }

        return productRepo.save(existingProduct);
    }
    public List<Products> searchProducts(String query) {
        if (query == null || query.isEmpty()) {
            return productRepo.findAll(); // Return all products if no query
        }
        
        return productRepo.findAll().stream()
            .filter(product -> 
                product.getPname().toLowerCase().contains(query.toLowerCase()) ||
                product.getSupplier().toLowerCase().contains(query.toLowerCase()) ||
              //  (product.getSubCategory() != null && product.getSubCategory().getSubCatName().toLowerCase().contains(query.toLowerCase())) || // Access subcategory name
                product.getStatus().toLowerCase().contains(query.toLowerCase()) ||
                product.getPprice().toString().contains(query) ||
                product.getPid().toString().contains(query) ||
                product.getQuantity().toString().contains(query)
            )
            .collect(Collectors.toList());
    }

    public byte[] getProductImage(Long id) {
        // Logic to retrieve the image data for the product with the given ID
        Products product = getByIdProduct(id);
        if (product != null && product.getImageData() != null) {
            return product.getImageData(); // Assuming you have a method to get the image data
        }
        return null; // Return null if no image data is found
    }
 // Add this method to the ProductService
    public List<Products> getProductsBySubCategory(Long subCatId) {
        return productRepo.findBySubCategorySubCatId(subCatId);
    }
}