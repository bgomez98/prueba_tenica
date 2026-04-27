package com.prueba_tecnica.api.user.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

import java.time.LocalDateTime;

@Data
public class UserRequest {

    @NotBlank(message = "Name is required")
    @Size(max = 16, message = "Name must be at most 16 characters")
    private String name;

    @NotBlank(message = "Lastname is required")
    @Size(max = 16, message = "Lastname must be at most 16 characters")
    private String lastname;

    @NotBlank(message = "Email is required")
    @Email(message = "Invalid email format")
    private String email;

    @NotBlank(message = "Password is required")
    @Size(min = 8, message = "Password must be at least 8 characters")
    private String password;

    @NotBlank(message = "Address is required")
    private String address;

    @NotNull(message = "Birthdate is required")
    private LocalDateTime birthdate;

    @NotBlank(message = "Phone is required")
    @Pattern(regexp = "\\d{8,20}", message = "Phone must be between 8 and 20 digits")
    private String phone;

    @NotBlank(message = "Role is required")
    @Pattern(regexp = "USER|ADMIN", message = "Role must be either USER or ADMIN")
    private String role;
}
