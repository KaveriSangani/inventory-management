package com.finalProject.InventoryManagementSystem.Controllers;

import com.finalProject.InventoryManagementSystem.Entities.Bill;
import com.finalProject.InventoryManagementSystem.Services.BillService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.io.BufferedWriter;
import java.io.FileWriter;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api")
public class BillController {

    @Autowired
    private BillService billService; // Inject the BillService

    @PostMapping("/saveBill")
    public String saveBill(@RequestBody Bill bill) {
        // Ensure only one .txt
        String fileName = billService.BILL_DIRECTORY + bill.getBillNumber() + ".txt"; 
        try (BufferedWriter writer = new BufferedWriter(new FileWriter(fileName))) {
            writer.write("Bill Number: " + bill.getBillNumber() + "\n");
            writer.write("Customer Name: " + bill.getCustomerName() + "\n");
            writer.write("Customer Phone: " + bill.getCustomerPhone() + "\n");
            writer.write("Customer Address: " + bill.getCustomerAddress() + "\n");
            writer.write("Total: " + bill.getTotal() + "\n");
            writer.write("Items:\n");
            for (Bill.Item item : bill.getItems()) {
                writer.write(item.getPname() + " - Qty: " + item.getQuantity() + ", Price: " + item.getPprice() + ", Total: " + item.getTotal() + "\n");
            }
            return "Bill saved successfully";
        } catch (IOException e) {
            e.printStackTrace();
            return "Error saving bill: " + e.getMessage();
        }
    }

    @GetMapping("/bills")
    public List<String> getAllBills() {
        try {
            return Files.list(Paths.get(billService.BILL_DIRECTORY))
                    .map(Path::getFileName)
                    .map(Path::toString)
                    .map(filename -> filename.replace(".txt", "")) // Remove .txt extension
                    .collect(Collectors.toList());
        } catch (IOException e) {
            e.printStackTrace();
            return List.of();
        }
    }

    @GetMapping("/bills/{billNumber}")
    public String getBill(@PathVariable String billNumber) {
        Path filePath = Paths.get(billService.BILL_DIRECTORY + billNumber + ".txt");
        try {
            return Files.readString(filePath);
        } catch (IOException e) {
            e.printStackTrace();
            return "Error retrieving bill: " + e.getMessage();
        }
    }
}