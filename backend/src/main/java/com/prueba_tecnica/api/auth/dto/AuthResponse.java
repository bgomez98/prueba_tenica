package com.prueba_tecnica.api.auth.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class AuthResponse {
    private String token;
    private String uuid;
    private String email;
    private String name;
    private String lastname;
    private String address;
    private String phone;
    private LocalDateTime birthdate;
    private String role;
}
