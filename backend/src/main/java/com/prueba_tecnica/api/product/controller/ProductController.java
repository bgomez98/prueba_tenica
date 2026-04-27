package com.prueba_tecnica.api.product.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.prueba_tecnica.api.product.dto.ProductResponse;
import com.prueba_tecnica.api.product.service.ProductService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/products")
@RequiredArgsConstructor
public class ProductController {

    private final ProductService productService;

    @GetMapping
    public ResponseEntity<List<ProductResponse>> findAll() {
        return ResponseEntity.ok(productService.finaAll());
    }

    @GetMapping("/{uuid}")
    public ResponseEntity<ProductResponse> findByUuid(@PathVariable String uuid) {
        return ResponseEntity.ok(productService.findByUuid(uuid));
    }

}
