package com.prueba_tecnica.api.auth.service;

import com.prueba_tecnica.api.user.dto.UserRequest;
import com.prueba_tecnica.api.user.dto.UserResponse;
import com.prueba_tecnica.api.user.service.UserService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.stereotype.Service;

import com.prueba_tecnica.api.auth.dto.AuthResponse;
import com.prueba_tecnica.api.auth.dto.LoginRequest;
import com.prueba_tecnica.api.auth.security.JwtUtil;
import com.prueba_tecnica.api.shared.exception.ResourceNotFoundException;
import com.prueba_tecnica.api.user.UserEntity;
import com.prueba_tecnica.api.user.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final AuthenticationManager authenticationManager;
    private final UserService userService;
    private final JwtUtil jwtUtil;

    public AuthResponse login(LoginRequest request) {
        authenticationManager.authenticate(
            new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
        );

        UserEntity user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        
        String token = jwtUtil.generateToken(user.getEmail());

        return AuthResponse.builder()
            .token(token)
            .uuid(user.getUuid())
            .email(user.getEmail())
            .name(user.getName())
            .lastname(user.getLastname())
            .phone(user.getPhone())
            .address(user.getAddress())
            .birthdate(user.getBirthdate())
            .role(user.getRole())
            .build();
    }

    public UserResponse register(UserRequest request) {
        request.setRole("USER");
        return userService.create(request);
    }
}
