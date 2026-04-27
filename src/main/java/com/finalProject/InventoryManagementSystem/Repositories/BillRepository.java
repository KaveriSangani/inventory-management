package com.finalProject.InventoryManagementSystem.Repositories;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.finalProject.InventoryManagementSystem.Entities.Bill;



public interface BillRepository  extends JpaRepository<Bill, Long>{

	Optional<Bill> findByBillNumber(String billNumber);

}
