package com.example.ecommercebackend.repository;

import com.example.ecommercebackend.model.CartItem;

import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CartRepository
        extends JpaRepository<CartItem, Long> {

    List<CartItem> findByUserEmail(String userEmail);
}