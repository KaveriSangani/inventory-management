package com.finalProject.InventoryManagementSystem.Services;

import org.springframework.stereotype.Service;

import jakarta.annotation.PostConstruct;
import java.io.File;

@Service
public class BillService {

    public static final String BILL_DIRECTORY = "bills/";

    @PostConstruct
    public void init() {
        File directory = new File(BILL_DIRECTORY);
        if (!directory.exists()) {
            boolean created = directory.mkdir(); // Create the directory
            if (created) {
                System.out.println("Bill directory created: " + directory.getAbsolutePath());
            } else {
                System.out.println("Failed to create bill directory.");
            }
        } else {
            System.out.println("Bill directory already exists: " + directory.getAbsolutePath());
        }
    }

    // Other methods related to bill operations can be added here
}