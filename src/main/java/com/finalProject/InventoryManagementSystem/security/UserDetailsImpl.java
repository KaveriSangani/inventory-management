package com.finalProject.InventoryManagementSystem.security;

import com.finalProject.InventoryManagementSystem.Entities.User;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.stream.Collectors;

public class UserDetailsImpl implements UserDetails {
    private final User user;

    public UserDetailsImpl(User user) {
        this.user = user;
    }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return user.getRoles().stream()
                .map(role -> new SimpleGrantedAuthority(role.name()))
                .collect(Collectors.toList());
    }

    // Required methods from UserDetails interface
    @Override
    public String getPassword() {
        return user.getPassword();
    }

    @Override
    public String getUsername() {
        return user.getUsername();
    }
    public Long getId() {
        return user.getId();
    }

    public String getEmail() {
        return user.getEmail();
    }
    @Override
    public boolean isAccountNonExpired() {
        return true; // Modify based on your business logic
    }

    @Override
    public boolean isAccountNonLocked() {
        return true; // Modify based on your business logic
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true; // Modify based on your business logic
    }

    @Override
    public boolean isEnabled() {
        return true; // Modify based on your business logic
    }
}