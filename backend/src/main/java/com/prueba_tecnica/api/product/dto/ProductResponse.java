package com.prueba_tecnica.api.product.dto;

import java.math.BigDecimal;
import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class ProductResponse {
    private String uuid;
    private String name;
    private String description;
    private BigDecimal price;
    private Integer stock;
    private String urlImage;
    private LocalDateTime createdAt;
}
