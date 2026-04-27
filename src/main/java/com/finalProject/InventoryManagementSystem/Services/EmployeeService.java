package com.finalProject.InventoryManagementSystem.Services;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import com.finalProject.InventoryManagementSystem.Entities.EmployeeDet;
import com.finalProject.InventoryManagementSystem.Entities.Role;
import com.finalProject.InventoryManagementSystem.Entities.User;
import com.finalProject.InventoryManagementSystem.Repositories.EmployeeRepo;
import com.finalProject.InventoryManagementSystem.Repositories.UserRepository;

import java.util.HashSet;
import java.util.List;
import java.util.Optional;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class EmployeeService {
    
    @Autowired
    private EmployeeRepo employeeRepository;
    @Autowired
    private UserRepository userRepository;
    
    // Get all employees
    public List<EmployeeDet> getAllEmployees() {
        return employeeRepository.findAll();
    }

    // Add or update employee
    public EmployeeDet addEmployee(EmployeeDet employee) {
    	// Create user account for new employees
        User user = new User();
        user.setUsername(employee.getEmail());
        user.setEmail(employee.getEmail());
        //user.setPassword(employee.getPassword());
        
        Set<Role> roles = new HashSet<>();
        roles.add("Admin".equalsIgnoreCase(employee.getRole()) ? Role.ROLE_ADMIN : Role.ROLE_USER);
        user.setRoles(roles);
        
        User savedUser = userRepository.save(user);
        employee.setUser(savedUser);
        
        return employeeRepository.save(employee);
    }

    // Get employee by ID
    public EmployeeDet getEmployeeById(Long id) {
        Optional<EmployeeDet> employee = employeeRepository.findById(id);
        return employee.orElse(null); // Return null if not found
    }

    // Delete employee by ID
    public void deleteEmployee(Long id) {
        employeeRepository.deleteById(id);
    }

    public EmployeeDet updateEmployee(Long id, EmployeeDet updatedEmployee) {
        Optional<EmployeeDet> existingEmployee = employeeRepository.findById(id);

        if (existingEmployee.isPresent()) {
            EmployeeDet employee = existingEmployee.get();
            // Update user account
            User user = employee.getUser();
            user.setUsername(updatedEmployee.getEmail());
            user.setEmail(updatedEmployee.getEmail());
            //user.setPassword(updatedEmployee.getPassword());
            
            Set<Role> roles = new HashSet<>();
            roles.add("Admin".equalsIgnoreCase(updatedEmployee.getRole()) ? Role.ROLE_ADMIN : Role.ROLE_USER);
            user.setRoles(roles);
            
            userRepository.save(user);
            // Update fields
            employee.setName(updatedEmployee.getName());
            employee.setEmail(updatedEmployee.getEmail());
            employee.setContact(updatedEmployee.getContact());
            employee.setRole(updatedEmployee.getRole());
            employee.setAddress(updatedEmployee.getAddress());
            employee.setGender(updatedEmployee.getGender());
            //employee.setPassword(updatedEmployee.getPassword());

            return employeeRepository.save(employee); // Save updated employee
        } else {
            throw new RuntimeException("Employee with ID " + id + " not found");
        }
    }
 // Search employees by ID, name, role, or gender
    public List<EmployeeDet> searchEmployees(String query) {
        if (query == null || query.isEmpty()) {
            return getAllEmployees();
        }

        return employeeRepository.findAll().stream()
            .filter(employee -> 
                employee.getName().toLowerCase().contains(query.toLowerCase()) ||
                employee.getId().toString().contains(query) ||
                employee.getRole().toLowerCase().contains(query.toLowerCase()) ||
                employee.getGender().toLowerCase().contains(query.toLowerCase())
            )
            .collect(Collectors.toList());
    }
    public User getEmployeeUser(Long id) {
        return employeeRepository.findById(id)
            .map(EmployeeDet::getUser)
            .orElseThrow(() -> new RuntimeException("Employee not found"));
    }

}