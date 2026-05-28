package com.example.ecommercebackend.model;

import jakarta.persistence.*;

import lombok.*;

@Entity
@Table(name = "cart_items")

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class CartItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String userEmail;

    private Long productId;

    private String productName;

    private double price;

    private int quantity;

    private String imageUrl;
}
