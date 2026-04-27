package com.finalProject.InventoryManagementSystem.Controllers;

import java.net.http.HttpHeaders;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.finalProject.InventoryManagementSystem.Entities.Products;
import com.finalProject.InventoryManagementSystem.Services.ProductService;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/api")
public class ProductController {
    @Autowired
    private ProductService productService;
    
    public ProductController(ProductService productService) {
        this.productService = productService;
    }


    @GetMapping("/products")
    public ResponseEntity<List<Products>> getAllProducts() {
        List<Products> products = productService.getAllProducts().stream().map(product -> {
            if (product.getImageData() != null) {
                product.setImageDataBase64(encodeImageToBase64(product.getImageData(), product.getImageType()));
            }
            return product;
        }).collect(Collectors.toList());

        return new ResponseEntity<>(products, HttpStatus.OK);
    }

    // Helper method to encode the image data
    private String encodeImageToBase64(byte[] imageData, String imageType) {
        return "data:" + imageType + ";base64," + java.util.Base64.getEncoder().encodeToString(imageData);
    }

    @GetMapping("/searchProducts")
    public ResponseEntity<List<Products>> searchProducts(
        @RequestParam(required = false) String query) {
        List<Products> products = productService.searchProducts(query);
        return new ResponseEntity<>(products, HttpStatus.OK);
    }
    @PostMapping("/saveProduct")
    public ResponseEntity<?> saveProducts(
        @RequestPart("product") Products product,
        @RequestPart(value = "imageFile", required = false) MultipartFile imageFile,
        @RequestParam Long subCategoryId) {
        
        try {
            Products savedProduct = productService.addProduct(product, imageFile, subCategoryId);
            return new ResponseEntity<>(savedProduct, HttpStatus.CREATED);
        } catch (Exception e) {
            return new ResponseEntity<>(
                Map.of("message", "Error: " + e.getLocalizedMessage()), // More detailed error
                HttpStatus.BAD_REQUEST
            );
        }
    }

    @GetMapping("/editproduct/{id}")
    public Products editProduct(@PathVariable Long id) {
        return productService.getByIdProduct(id);
    }

    @DeleteMapping("/deleteproduct/{id}")
    public ResponseEntity<Void> deleteProduct(@PathVariable Long id) {
        productService.deleteProduct(id);
        return ResponseEntity.noContent().build(); // Return 204 No Content
    }
    
    @PutMapping("/updateproduct/{id}")
    public ResponseEntity<?> updateProduct(
        @PathVariable Long id,
        @RequestPart("product") Products product,
        @RequestPart(value = "imageFile", required = false) MultipartFile imageFile,
        @RequestParam Long subCategoryId) { // Add subCategoryId as a request parameter
        
        try {
            // Set the ID of the product to be updated
            product.setPid(id);
            Products updatedProduct = productService.updateProduct(id, product, imageFile, subCategoryId); // Pass subCategoryId
            return new ResponseEntity<>(updatedProduct, HttpStatus.OK);
        } catch (Exception e) {
            return new ResponseEntity<>(
                Map.of("message", "Error: " + e.getMessage()),
                HttpStatus.INTERNAL_SERVER_ERROR
            );
        }
    }
    @GetMapping("/product/{id}/image")
    public ResponseEntity<byte[]> getProductImage(@PathVariable Long id) {
        Products product = productService.getByIdProduct(id);
        if (product != null && product.getImageData() != null) {
            return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(product.getImageType()))
                .body(product.getImageData());
        }
        return ResponseEntity.notFound().build();
    }
 // Add this new endpoint to the ProductController
    @GetMapping("/products/bySubCategory")
    public ResponseEntity<List<Products>> getProductsBySubCategory(
        @RequestParam Long subCatId) {
        List<Products> products = productService.getProductsBySubCategory(subCatId);
        return new ResponseEntity<>(products, HttpStatus.OK);
    }
}