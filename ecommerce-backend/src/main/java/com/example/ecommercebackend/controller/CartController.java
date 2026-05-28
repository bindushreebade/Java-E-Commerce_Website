package com.example.ecommercebackend.controller;

import com.example.ecommercebackend.model.CartItem;

import com.example.ecommercebackend.service.CartService;

import org.springframework.security.core.Authentication;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController

@RequestMapping("/api/cart")

@CrossOrigin("*")

public class CartController {

    private final CartService cartService;

    public CartController(
            CartService cartService
    ) {

        this.cartService = cartService;
    }

    @PostMapping("/{productId}")

    public String addToCart(

            @PathVariable Long productId,

            Authentication authentication

    ) {

        return cartService.addToCart(

                productId,

                authentication.getName()
        );
    }

    @GetMapping

    public List<CartItem> getCart(
            Authentication authentication
    ) {

        return cartService.getCart(
                authentication.getName()
        );
    }

    @DeleteMapping("/{id}")

    public void removeFromCart(
            @PathVariable Long id
    ) {

        cartService.removeFromCart(id);
    }
    @PutMapping("/{id}")

    public void updateQuantity(

            @PathVariable Long id,

            @RequestParam int quantity

    ) {

        cartService.updateQuantity(
                id,
                quantity
        );
    }
}