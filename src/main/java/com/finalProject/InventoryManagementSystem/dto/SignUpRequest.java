package com.finalProject.InventoryManagementSystem.dto;

import java.util.List;
import java.util.Set;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotEmpty;

public class SignUpRequest {
	@NotEmpty
	private String username;
	@NotEmpty
    @Email
    private String email;
	@NotEmpty
    private String password;
    @NotEmpty
    private List<String> roles;
	public String getUsername() {
		return username;
	}
	public void setUsername(String username) {
		this.username = username;
	}
	public String getEmail() {
		return email;
	}
	public void setEmail(String email) {
		this.email = email;
	}
	public String getPassword() {
		return password;
	}
	public void setPassword(String password) {
		this.password = password;
	}
	public @NotEmpty List<String> getRoles() {
		return roles;
	}
	public void setRoles(@NotEmpty List<String> roles) {
		this.roles = roles;
	}

}
