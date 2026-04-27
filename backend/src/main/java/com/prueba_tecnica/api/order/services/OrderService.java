package com.prueba_tecnica.api.order.services;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.prueba_tecnica.api.order.domain.OrderEntity;
import com.prueba_tecnica.api.order.domain.OrderItemEntity;
import com.prueba_tecnica.api.order.dto.OrderItemResponse;
import com.prueba_tecnica.api.order.dto.OrderRequest;
import com.prueba_tecnica.api.order.dto.OrderResponse;
import com.prueba_tecnica.api.order.repository.OrderRepository;
import com.prueba_tecnica.api.product.ProductEntity;
import com.prueba_tecnica.api.product.ProductRepository;
import com.prueba_tecnica.api.shared.exception.ResourceNotFoundException;
import com.prueba_tecnica.api.user.UserEntity;
import com.prueba_tecnica.api.user.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;

    public List<OrderResponse> findAll() {
        return orderRepository.findAll()
            .stream()
            .map(this::toResponse)
            .toList();
    }

    public List<OrderResponse> findByUserUuid(String userUuid) {
        if (!isAdmin()) {
            assertOwnership(userUuid);
        }
        return orderRepository.findByUserUuid(userUuid)
            .stream()
            .map(this::toResponse)
            .toList();
    }

    public OrderResponse findByUuid(String uuid) {
        OrderEntity order = orderRepository.findByUuid(uuid)
            .orElseThrow(() -> new ResourceNotFoundException("Order not found"));

        if (!isAdmin()) {
            assertOwnership(order.getUser().getUuid());
        }

        return toResponse(order);
    }

    public OrderResponse create(String userUuid, OrderRequest request) {
        if (!isAdmin()) {
            assertOwnership(userUuid);
        }
        UserEntity user = userRepository.findByUuid(userUuid)
            .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        
        OrderEntity order = OrderEntity.builder()
            .user(user)
            .status("PENDING")
            .total(BigDecimal.ZERO)
            .build();

        List<OrderItemEntity> items = request.getItems().stream().map(itemRequest -> {
            ProductEntity product = productRepository.findByUuid(itemRequest.getProductUuid())
                .orElseThrow(() -> new ResourceNotFoundException("Product not found" + itemRequest.getProductUuid()));
            
            if (product.getStock() < itemRequest.getQuantity()) {
                throw new ResourceNotFoundException("Insufficient stock for product: " + product.getName());
            }

            product.setStock(product.getStock() - itemRequest.getQuantity());
            productRepository.save(product);

            return OrderItemEntity.builder()
                .order(order)
                .product(product)
                .quantity(itemRequest.getQuantity())
                .unitPrice(product.getPrice())
                .build();
        }).toList();

        order.setItems(items);
        order.setTotal(
            items.stream()
                .map(item -> item.getUnitPrice().multiply(BigDecimal.valueOf(item.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add)  
        );

        return toResponse(orderRepository.save(order));
    }

    public OrderResponse updateStatus(String uuid, String status) {
        OrderEntity order = orderRepository.findByUuid(uuid)
            .orElseThrow(() -> new ResourceNotFoundException("Order not found"));

        order.setStatus(status);

        return toResponse(orderRepository.save(order));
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

    private void assertOwnership(String ownerUuid) {
        UserEntity current = getAuthenticatedUser();
        if (!current.getUuid().equals(ownerUuid)) {
            throw new AccessDeniedException("Access denied");
        }
    }

    private OrderResponse toResponse(OrderEntity order) {
        List<OrderItemResponse> items = order.getItems().stream()
            .map(item -> OrderItemResponse.builder()
                .productUuid(item.getProduct().getUuid())
                .productName(item.getProduct().getName())
                .quantity(item.getQuantity())
                .unitPrice(item.getUnitPrice())
                .subtotal(item.getUnitPrice().multiply(BigDecimal.valueOf(item.getQuantity())))
                .build())
            .toList();
        
        return OrderResponse.builder()
            .uuid(order.getUuid())
            .userUuid(order.getUser().getUuid())
            .status(order.getStatus())
            .total(order.getTotal())
            .items(items)
            .createdAt(order.getCreatedAt())
            .build();
    }
}
