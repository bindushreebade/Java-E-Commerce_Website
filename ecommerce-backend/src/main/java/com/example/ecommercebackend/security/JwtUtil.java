package com.example.ecommercebackend.security;

import io.jsonwebtoken.*;
import io.jsonwebtoken.security.Keys;

import javax.crypto.SecretKey;

import java.util.Date;

public class JwtUtil {

    private static final SecretKey SECRET_KEY =

            Keys.hmacShaKeyFor(
                    "mysecretkeymysecretkeymysecretkey12"
                            .getBytes()
            );

    public static String generateToken(
            String email,
            String role
    ) {

        return Jwts.builder()

                .setSubject(email)

                .claim("role", role)

                .setIssuedAt(new Date())

                .setExpiration(
                        new Date(
                                System.currentTimeMillis()
                                        + 1000 * 60 * 60
                        )
                )

                .signWith(SECRET_KEY)

                .compact();
    }

    public static String extractEmail(
            String token
    ) {

        return Jwts.parserBuilder()

                .setSigningKey(SECRET_KEY)

                .build()

                .parseClaimsJws(token)

                .getBody()

                .getSubject();
    }

    public static boolean validateToken(
            String token
    ) {

        try {

            Jwts.parserBuilder()

                    .setSigningKey(SECRET_KEY)

                    .build()

                    .parseClaimsJws(token);

            return true;

        } catch (Exception e) {

            return false;
        }
    }
}
