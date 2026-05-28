package com.example.ecommercebackend.controller;

import com.example.ecommercebackend.dto.OrderRequest;

import com.example.ecommercebackend.model.OrderEntity;

import com.example.ecommercebackend.service.OrderService;

import org.springframework.security.core.Authentication;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController

@RequestMapping("/api/orders")

@CrossOrigin("*")

public class OrderController {

    private final OrderService orderService;

    public OrderController(
            OrderService orderService
    ) {

        this.orderService = orderService;
    }

    @PostMapping

    public String placeOrder(

            @RequestBody OrderRequest request,

            Authentication authentication

    ) {

        return orderService.placeOrder(
                request,
                authentication.getName()
        );
    }

    @PostMapping("/cart")

    public String placeCartOrder(
            Authentication authentication
    ) {

        return orderService.placeCartOrder(
                authentication.getName()
        );
    }
    @GetMapping("/my-orders")

    public List<OrderEntity> getMyOrders(
            Authentication authentication
    ) {

        return orderService.getMyOrders(
                authentication.getName()
        );
    }
}
