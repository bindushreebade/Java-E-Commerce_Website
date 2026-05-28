package com.example.ecommercebackend.service;

import com.example.ecommercebackend.dto.LoginRequest;
import com.example.ecommercebackend.dto.RegisterRequest;

import com.example.ecommercebackend.model.User;

import com.example.ecommercebackend.repository.UserRepository;

import com.example.ecommercebackend.security.JwtUtil;

import org.springframework.security.crypto.password.PasswordEncoder;

import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;

    private final PasswordEncoder passwordEncoder;

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder
    ) {

        this.userRepository = userRepository;

        this.passwordEncoder = passwordEncoder;
    }

    public String register(
            RegisterRequest request
    ) {

        User user = new User();

        user.setName(request.getName());

        user.setEmail(request.getEmail());

        user.setPassword(
                passwordEncoder.encode(
                        request.getPassword()
                )
        );

        user.setRole("USER");

        userRepository.save(user);

        return "User Registered Successfully";
    }

    public String login(
            LoginRequest request
    ) {

        User user = userRepository
                .findByEmail(request.getEmail())
                .orElseThrow(
                        () -> new RuntimeException(
                                "User Not Found"
                        )
                );

        boolean passwordMatches =
                passwordEncoder.matches(
                        request.getPassword(),
                        user.getPassword()
                );

        if (!passwordMatches) {

            throw new RuntimeException(
                    "Invalid Password"
            );
        }

        return JwtUtil.generateToken(
                user.getEmail(),
                user.getRole()
        );
    }
}
