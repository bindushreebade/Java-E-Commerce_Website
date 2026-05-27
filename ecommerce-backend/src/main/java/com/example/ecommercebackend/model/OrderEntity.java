package com.example.ecommercebackend.model;

import jakarta.persistence.*;

import lombok.*;

@Entity
@Table(name = "orders")

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class OrderEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String productName;

    private int quantity;

    private double totalPrice;

    private String userEmail;
}