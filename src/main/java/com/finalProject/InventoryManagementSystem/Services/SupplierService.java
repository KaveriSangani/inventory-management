package com.finalProject.InventoryManagementSystem.Services;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.finalProject.InventoryManagementSystem.Entities.Supplier;
import com.finalProject.InventoryManagementSystem.Repositories.SupplierRepo;



@Service
public class SupplierService {
	@Autowired
	private SupplierRepo supplierRepo;
	
	public  Supplier addsupplier(Supplier sp) {
		return supplierRepo.save(sp);
	}
	
	public List<Supplier> getAllSuppliers(){
		return supplierRepo.findAll();
		}

	public Supplier getByIdSupplier(Long id) {
		Optional<Supplier> supplier =supplierRepo.findById(id);
		return supplier.orElse(null);
		}
	public void deleteSupplier(Long id) {
		supplierRepo.deleteById(id);
		
	}
}
