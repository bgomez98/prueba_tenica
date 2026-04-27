package com.prueba_tecnica.api.user.service;

import java.util.List;

import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.prueba_tecnica.api.shared.exception.BadRequestException;
import com.prueba_tecnica.api.shared.exception.ResourceNotFoundException;
import com.prueba_tecnica.api.user.UserEntity;
import com.prueba_tecnica.api.user.UserRepository;
import com.prueba_tecnica.api.user.dto.UserRequest;
import com.prueba_tecnica.api.user.dto.UserResponse;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class UserService {
  
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public List<UserResponse> findAll() {
        UserEntity current = getAuthenticatedUser();

        if (!isAdmin()) {
            return List.of(toResponse(current));
        }

        return userRepository.findAll()
            .stream()
            .map(this::toResponse)
            .toList();
    }

    public UserResponse findByUuid(String uuid) {
        UserEntity target = userRepository.findByUuid(uuid)
            .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (!isAdmin()) {
            UserEntity current = getAuthenticatedUser();
            if (!current.getUuid().equals(target.getUuid())) {
                throw new AccessDeniedException("Access denied");
            }
        }

        return toResponse(target);
    }

    public UserResponse create(UserRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new BadRequestException("Email already in use");
        }

        UserEntity user = UserEntity.builder()
            .email(request.getEmail())
            .name(request.getName())
            .lastname(request.getLastname())
            .password(passwordEncoder.encode(request.getPassword()))
            .phone(request.getPhone())
            .address(request.getAddress())
            .birthdate(request.getBirthdate())
            .role(request.getRole())
            .build();

        return toResponse(userRepository.save(user));
    }
    
    public UserResponse update(String uuid, UserRequest request) {
        UserEntity user = userRepository.findByUuid(uuid)
            .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        user.setName(request.getName());
        user.setLastname(request.getLastname());
        user.setEmail(request.getEmail());
        if (request.getPassword() != null && !request.getPassword().isEmpty()) {
            user.setPassword(passwordEncoder.encode(request.getPassword()));
        }
        user.setRole(request.getRole());

        return toResponse(userRepository.save(user));
    }

    public void delete(String uuid) {
        UserEntity user = userRepository.findByUuid(uuid)
            .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        userRepository.delete(user);
    }

    private UserEntity getAuthenticatedUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email)
            .orElseThrow(() -> new ResourceNotFoundException("Authenticated user not found"));
    }

    private boolean isAdmin() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        return auth.getAuthorities().stream()
            .anyMatch(a -> a.getAuthority().equals("ADMIN"));
    }

    private UserResponse toResponse(UserEntity user) {
        return UserResponse.builder()
            .uuid(user.getUuid())
            .name(user.getName())
            .lastname(user.getLastname())
            .email(user.getEmail())
            .role(user.getRole())
            .createdAt(user.getCreatedAt())
            .build();
    }
}
