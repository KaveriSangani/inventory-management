package com.finalProject.InventoryManagementSystem.Controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.finalProject.InventoryManagementSystem.Entities.EmployeeDet;
import com.finalProject.InventoryManagementSystem.Entities.User;
import com.finalProject.InventoryManagementSystem.Services.EmployeeService;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:5173")
@RequestMapping("/api")
public class EmployeeController {

    @Autowired
    private EmployeeService employeeService;

    // ✅ GET all employees
    @GetMapping("/employees")
    public List<EmployeeDet> getAllEmployees() {
        return employeeService.getAllEmployees();
    }

    @PostMapping("/employees")
    public EmployeeDet saveEmployee(@RequestBody EmployeeDet employee) {
        return employeeService.addEmployee(employee);
    }

    @PutMapping("/employees/{id}")
    public EmployeeDet updateEmployee(@PathVariable Long id, @RequestBody EmployeeDet updatedEmployee) {
        return employeeService.updateEmployee(id, updatedEmployee);
    }

    // ✅ DELETE an employee
    @DeleteMapping("/employees/{id}")
    public ResponseEntity<?> deleteEmployee(@PathVariable Long id) {
        employeeService.deleteEmployee(id);
        return ResponseEntity.ok().build();
    }
 // New search endpoint
    @GetMapping("/employees/search")
    public List<EmployeeDet> searchEmployees(
            @RequestParam(required = false) String query) {
        return employeeService.searchEmployees(query);
    }
    @GetMapping("/employees/roles")
    public List<String> getAvailableRoles() {
        return List.of("Admin", "Cashier", "Manager");
    }

    @GetMapping("/employees/{id}/user")
    public ResponseEntity<User> getEmployeeUser(@PathVariable Long id) {
        return ResponseEntity.ok(employeeService.getEmployeeUser(id));
    }

}