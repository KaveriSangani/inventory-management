
package com.finalProject.InventoryManagementSystem.security;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.finalProject.InventoryManagementSystem.Entities.*; // Adjust the import based on your User model
import com.finalProject.InventoryManagementSystem.Repositories.*; // Adjust the import based on your User repository

@Service
public class CustomUserDetailsService implements UserDetailsService {

    @Autowired
    private UserRepository userRepository; // Assuming you have a UserRepository to fetch user data

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        Optional<User> optionalUser = userRepository.findByUsername(username); // Adjust this method based on your repository
        // Check if the user exists
        if (!optionalUser .isPresent()) {
            throw new UsernameNotFoundException("User  not found with username: " + username);
        }
        
        // Get the User object from the Optional
        User user = optionalUser .get();
        return new UserDetailsImpl(user); // Assuming you have a UserDetailsImpl class
    }
}