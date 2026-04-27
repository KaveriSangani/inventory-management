package com.finalProject.InventoryManagementSystem.Entities;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;

@Entity
public class Supplier {
	@Id
	private Long inVoiceNo;
	private String supplierName;
	private String supplierContact;
	private String description;
	public Long getInVoiceNo() {
		return inVoiceNo;
	}
	public void setInVoiceNo(Long inVoiceNo) {
		this.inVoiceNo = inVoiceNo;
	}
	public String getSupplierName() {
		return supplierName;
	}
	public void setSupplierName(String supplierName) {
		this.supplierName = supplierName;
	}
	public String getSupplierContact() {
		return supplierContact;
	}
	public void setSupplierContact(String supplierContact) {
		this.supplierContact = supplierContact;
	}
	public String getDescription() {
		return description;
	}
	public void setDescription(String description) {
		this.description = description;
	}
	

}
