package com.example.ecommercebackend.controller;

import com.example.ecommercebackend.dto.OrderRequest;

import com.example.ecommercebackend.service.OrderService;

import org.springframework.web.bind.annotation.*;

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

            @RequestBody OrderRequest request

    ) {

        return orderService.placeOrder(
                request,
                "bindu@gmail.com"
        );
    }
}