package com.finalProject.InventoryManagementSystem.Repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.finalProject.InventoryManagementSystem.Entities.Category;



@Repository
public interface CategoryRepo  extends JpaRepository<Category,Long>{

}
