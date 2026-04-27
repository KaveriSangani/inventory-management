package com.finalProject.InventoryManagementSystem.Repositories;



import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.finalProject.InventoryManagementSystem.Entities.EmployeeDet;



@Repository
public interface EmployeeRepo  extends JpaRepository<EmployeeDet,Long> {

}
