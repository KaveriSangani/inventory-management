package com.finalProject.InventoryManagementSystem.Entities;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.Lob;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
import com.fasterxml.jackson.annotation.JsonProperty.Access;

@Entity
public class SubCategory {
    @Id
    private Long subCatId; // Manual ID assignment
    private String subCatName;
    @Lob
    private String subCatDescription;

    @ManyToOne
    @JoinColumn(name = "cat_id", nullable = false) // Ensure this is not nullable
    @JsonProperty(access = Access.WRITE_ONLY) // Allow deserialization
    private Category category; // Reference to the parent category

    @OneToMany(mappedBy = "subCategory") // Establishing one-to-many relationship with Product
    private List<Products> products; // List of products in this subcategory

    // Getters and Setters
    public Long getSubCatId() {
        return subCatId;
    }

    public void setSubCatId(Long subCatId) {
        this.subCatId = subCatId;
    }

    public String getSubCatName() {
        return subCatName;
    }

    public void setSubCatName(String subCatName) {
        this.subCatName = subCatName;
    }

    public String getSubCatDescription() {
        return subCatDescription;
    }

    public void setSubCatDescription(String subCatDescription) {
        this.subCatDescription = subCatDescription;
    }

    public Category getCategory() {
        return category;
    }

    public void setCategory(Category category) {
        this.category = category;
    }

    public List<Products> getProducts() {
        return products;
    }

    public void setProducts(List<Products> products) {
        this.products = products;
    }
}