package com.prueba_tecnica.api.user.dto;

import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class UserResponse {
    private String uuid;
    private String name;
    private String lastname;
    private String email;
    private String role;
    private LocalDateTime createdAt;
}
