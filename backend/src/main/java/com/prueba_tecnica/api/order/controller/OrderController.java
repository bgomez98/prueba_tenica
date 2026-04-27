package com.prueba_tecnica.api.order.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.prueba_tecnica.api.order.dto.OrderRequest;
import com.prueba_tecnica.api.order.dto.OrderResponse;
import com.prueba_tecnica.api.order.services.OrderService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;

    @GetMapping
    public ResponseEntity<List<OrderResponse>> findAll() {
        return ResponseEntity.ok(orderService.findAll());
    }

    @GetMapping("/user/{userUuid}")
    public ResponseEntity<List<OrderResponse>> findByUserUuid(@PathVariable String userUuid) {
        return ResponseEntity.ok(orderService.findByUserUuid(userUuid));
    }

    @GetMapping("/{uuid}")
    public ResponseEntity<OrderResponse> findByUuid(@PathVariable String uuid) {
        return ResponseEntity.ok(orderService.findByUuid(uuid));
    }

    @PostMapping("/user/{userUuid}")
    public ResponseEntity<OrderResponse> create(@PathVariable String userUuid, 
                                                @Valid @RequestBody OrderRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(orderService.create(userUuid, request));
    }

    @PatchMapping("/{uuid}/status")
    public ResponseEntity<OrderResponse> updateStatus(@PathVariable String uuid, 
                                                      @RequestParam String status) {
        return ResponseEntity.ok(orderService.updateStatus(uuid, status));
    }
}
