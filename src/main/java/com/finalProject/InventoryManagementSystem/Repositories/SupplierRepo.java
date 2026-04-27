package com.finalProject.InventoryManagementSystem.Repositories;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.finalProject.InventoryManagementSystem.Entities.Supplier;



@Repository
public interface SupplierRepo extends JpaRepository<Supplier, Long>{
  
}
