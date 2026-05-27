package com.example.ecommercebackend.controller;

import com.example.ecommercebackend.dto.LoginRequest;
import com.example.ecommercebackend.dto.RegisterRequest;

import com.example.ecommercebackend.service.AuthService;

import org.springframework.web.bind.annotation.*;

@RestController

@RequestMapping("/api/auth")

@CrossOrigin("*")

public class AuthController {

    private final AuthService authService;

    public AuthController(
            AuthService authService
    ) {

        this.authService = authService;
    }

    @PostMapping("/register")

    public String register(
            @RequestBody RegisterRequest request
    ) {

        return authService.register(request);
    }

    @PostMapping("/login")

    public String login(
            @RequestBody LoginRequest request
    ) {

        return authService.login(request);
    }
}