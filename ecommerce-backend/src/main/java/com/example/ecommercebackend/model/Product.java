package com.example.ecommercebackend.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;

@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class Product {

   @Id
   @GeneratedValue(strategy = GenerationType.IDENTITY)
   private Long id;

   @NotBlank(message = "Product name is required")
   private String name;

   @NotBlank(message = "Description is required")
   private String description;

   @Positive(message = "Price must be positive")
   private double price;

   @Min(value = 0, message = "Quantity cannot be negative")
   private int quantity;

   @NotBlank(message = "Image URL is required")
   private String imageUrl;
}