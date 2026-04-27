package com.prueba_tecnica.api.product.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.prueba_tecnica.api.product.ProductEntity;
import com.prueba_tecnica.api.product.ProductRepository;
import com.prueba_tecnica.api.product.dto.ProductResponse;
import com.prueba_tecnica.api.shared.exception.ResourceNotFoundException;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;

    public List<ProductResponse> finaAll() {
        return productRepository.findAll()
            .stream()
            .map(this::toResponse)
            .toList();
    }

    public ProductResponse findByUuid(String uuid) {
        return productRepository.findByUuid(uuid)
            .map(this::toResponse)
            .orElseThrow(() -> new ResourceNotFoundException("Product not found"));
    }

    private ProductResponse toResponse(ProductEntity product) {
        return ProductResponse.builder()
            .uuid(product.getUuid())
            .name(product.getName())
            .description(product.getDescription())
            .price(product.getPrice())
            .stock(product.getStock())
            .urlImage(product.getUrlImage())
            .createdAt(product.getCreatedAt())
            .build();
    }
}
