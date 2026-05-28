package com.example.ecommercebackend.service;

import com.example.ecommercebackend.dto.OrderRequest;

import com.example.ecommercebackend.model.CartItem;
import com.example.ecommercebackend.model.OrderEntity;
import com.example.ecommercebackend.model.Product;

import com.example.ecommercebackend.repository.CartRepository;
import com.example.ecommercebackend.repository.OrderRepository;
import com.example.ecommercebackend.repository.ProductRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
@Service
public class OrderService {

    private final OrderRepository orderRepository;

    private final ProductRepository productRepository;

    private final CartRepository cartRepository;

    public OrderService(

            OrderRepository orderRepository,

            ProductRepository productRepository,

            CartRepository cartRepository

    ) {

        this.orderRepository = orderRepository;

        this.productRepository = productRepository;

        this.cartRepository = cartRepository;
    }

    @Transactional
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

    @Transactional
    public String placeCartOrder(
            String userEmail
    ) {

        List<CartItem> cartItems =
                cartRepository.findByUserEmail(userEmail);

        if (cartItems.isEmpty()) {

            throw new RuntimeException(
                    "Cart Is Empty"
            );
        }

        Map<Long, Product> productsById =
                new HashMap<>();

        for (CartItem item : cartItems) {

            Product product =
                    productRepository.findById(
                            item.getProductId()
                    ).orElseThrow(
                            () -> new RuntimeException(
                                    "Product Not Found"
                            )
                    );

            if (product.getQuantity() < item.getQuantity()) {

                throw new RuntimeException(
                        "Insufficient Stock"
                );
            }

            productsById.put(
                    item.getProductId(),
                    product
            );
        }

        for (CartItem item : cartItems) {

            Product product =
                    productsById.get(
                            item.getProductId()
                    );

            product.setQuantity(
                    product.getQuantity()
                            - item.getQuantity()
            );

            productRepository.save(product);

            OrderEntity order = new OrderEntity();

            order.setProductName(
                    product.getName()
            );

            order.setQuantity(
                    item.getQuantity()
            );

            order.setTotalPrice(
                    product.getPrice()
                            * item.getQuantity()
            );

            order.setUserEmail(userEmail);

            orderRepository.save(order);
        }

        cartRepository.deleteAll(cartItems);

        return "Order Placed Successfully";
    }

    public List<OrderEntity> getMyOrders(
            String email
    ) {

        return orderRepository.findByUserEmail(
                email
        );
    }
}
