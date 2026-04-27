package com.finalProject.InventoryManagementSystem.Controllers;


import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import com.finalProject.InventoryManagementSystem.Entities.EmployeeDet;
import com.finalProject.InventoryManagementSystem.Entities.Role;
import com.finalProject.InventoryManagementSystem.Entities.User;
import com.finalProject.InventoryManagementSystem.Repositories.EmployeeRepo;
import com.finalProject.InventoryManagementSystem.Repositories.UserRepository;
import com.finalProject.InventoryManagementSystem.dto.LoginRequest;
import com.finalProject.InventoryManagementSystem.security.JwtUtils;
import com.finalProject.InventoryManagementSystem.security.UserDetailsImpl;

import jakarta.validation.Valid;

import com.finalProject.InventoryManagementSystem.dto.JwtResponse;
import com.finalProject.InventoryManagementSystem.dto.SignUpRequest;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping("/api/auth")
public class AuthController {
    @Autowired
    AuthenticationManager authenticationManager;

    @Autowired
    UserRepository userRepository;

    @Autowired
    PasswordEncoder encoder;

    @Autowired
    JwtUtils jwtUtils;
    @Autowired
    EmployeeRepo employeeDetRepository;

    @PostMapping("/signin")
    public ResponseEntity<?> authenticateUser(@RequestBody LoginRequest loginRequest) {
        Authentication authentication = authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(loginRequest.getUsername(), loginRequest.getPassword()));

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = jwtUtils.generateJwtToken(authentication);
        
        UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();        
        List<String> roles = userDetails.getAuthorities().stream()
            .map(item -> item.getAuthority())
            .collect(Collectors.toList());

        return ResponseEntity.ok(new JwtResponse(
            jwt,
            userDetails.getId(),
            userDetails.getUsername(),
            userDetails.getEmail(),
            roles));
    }
    @PostMapping("/signup")
    public ResponseEntity<?> registerUser (@RequestBody SignUpRequest signUpRequest) {
        try {
            if (userRepository.existsByUsername(signUpRequest.getUsername())) {
                return ResponseEntity.badRequest().body("Error: Username is already taken!");
            }

            if (userRepository.existsByEmail(signUpRequest.getEmail())) {
                return ResponseEntity.badRequest().body("Error: Email is already in use!");
            }

            User user = new User();
            user.setUsername(signUpRequest.getUsername());
            user.setEmail(signUpRequest.getEmail());
            user.setPassword(encoder.encode(signUpRequest.getPassword()));

            Set<Role> roles = new HashSet<>();
            if (signUpRequest.getRoles() == null || signUpRequest.getRoles().isEmpty()) {
                return ResponseEntity.badRequest().body("Error: At least one role must be specified!");
            }
            signUpRequest.getRoles().forEach(role -> {
                if ("ROLE_ADMIN".equals(role)) {
                    roles.add(Role.ROLE_ADMIN);
                } else {
                    roles.add(Role.ROLE_USER);
                }
            });
            user.setRoles(roles);

            User savedUser  = userRepository.save(user);

            // Create minimal EmployeeDet record
            EmployeeDet employeeDet = new EmployeeDet();
            employeeDet.setName(signUpRequest.getUsername());
            employeeDet.setEmail(signUpRequest.getEmail());
            employeeDet.setRole(roles.contains(Role.ROLE_ADMIN) ? "Admin" : "Cashier");
            employeeDet.setUser (savedUser );
            employeeDetRepository.save(employeeDet);

            // Generate JWT token
            Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                    signUpRequest.getUsername(),
                    signUpRequest.getPassword()
                )
            );

            SecurityContextHolder.getContext().setAuthentication(authentication);
            String jwt = jwtUtils.generateJwtToken(authentication);

            UserDetailsImpl userDetails = (UserDetailsImpl) authentication.getPrincipal();        
            List<String> roleList = userDetails.getAuthorities().stream()
                .map(item -> item.getAuthority())
                .collect(Collectors.toList());

            return ResponseEntity.ok(new JwtResponse(
                jwt,
                userDetails.getId(),
                userDetails.getUsername(),
                userDetails.getEmail(),
                roleList
            ));
        } catch (Exception e) {
            // Log the exception
            e.printStackTrace(); // Log the error to the console
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Error: " + e.getMessage());
        }
    }
}  
   