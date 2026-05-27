package com.example.ecommercebackend.controller;
import jakarta.validation.Valid;
import com.example.ecommercebackend.model.Product;
import com.example.ecommercebackend.service.ProductService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
@CrossOrigin("*")

public class ProductController {

    private final ProductService service;

    public ProductController(ProductService service) {
        this.service = service;
    }

    @GetMapping
    public List<Product> getProducts() {
        return service.getAllProducts();
    }

    @PostMapping("/add")
    public Product addProduct(@Valid @RequestBody Product product) {
        return service.addProduct(product);
    }
    @DeleteMapping("/{id}")

    public void deleteProduct(
            @PathVariable Long id
    ) {

        service.deleteProduct(id);
    }
}