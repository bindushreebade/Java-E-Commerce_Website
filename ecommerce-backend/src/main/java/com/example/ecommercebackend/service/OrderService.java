package com.example.ecommercebackend.service;

import com.example.ecommercebackend.dto.OrderRequest;

import com.example.ecommercebackend.model.OrderEntity;
import com.example.ecommercebackend.model.Product;

import com.example.ecommercebackend.repository.OrderRepository;
import com.example.ecommercebackend.repository.ProductRepository;

import org.springframework.stereotype.Service;

@Service
public class OrderService {

    private final OrderRepository orderRepository;

    private final ProductRepository productRepository;

    public OrderService(

            OrderRepository orderRepository,

            ProductRepository productRepository

    ) {

        this.orderRepository = orderRepository;

        this.productRepository = productRepository;
    }

    public String placeOrder(

            OrderRequest request,

            String userEmail

    ) {

        Product product =
                productRepository.findById(
                        request.getProductId()
                ).orElseThrow(
                        () -> new RuntimeException(
                                "Product Not Found"
                        )
                );

        if (
                product.getQuantity()
                        < request.getQuantity()
        ) {

            throw new RuntimeException(
                    "Insufficient Stock"
            );
        }

        product.setQuantity(

                product.getQuantity()
                        - request.getQuantity()
        );

        productRepository.save(product);

        OrderEntity order = new OrderEntity();

        order.setProductName(
                product.getName()
        );

        order.setQuantity(
                request.getQuantity()
        );

        order.setTotalPrice(

                product.getPrice()
                        * request.getQuantity()
        );

        order.setUserEmail(userEmail);

        orderRepository.save(order);

        return "Order Placed Successfully";
    }
}