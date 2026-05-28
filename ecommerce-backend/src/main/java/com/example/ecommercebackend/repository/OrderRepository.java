package com.example.ecommercebackend.repository;

import com.example.ecommercebackend.model.OrderEntity;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OrderRepository
        extends JpaRepository<OrderEntity, Long> {
    List<OrderEntity> findByUserEmail(String userEmail);
}
