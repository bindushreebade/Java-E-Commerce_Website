package com.example.ecommercebackend.service;

import com.example.ecommercebackend.model.CartItem;
import com.example.ecommercebackend.model.Product;

import com.example.ecommercebackend.repository.CartRepository;
import com.example.ecommercebackend.repository.ProductRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CartService {

    private final CartRepository cartRepository;

    private final ProductRepository productRepository;

    public CartService(

            CartRepository cartRepository,

            ProductRepository productRepository

    ) {

        this.cartRepository = cartRepository;

        this.productRepository = productRepository;
    }

    public String addToCart(

            Long productId,

            String userEmail

    ) {

        Product product =
                productRepository.findById(productId)
                        .orElseThrow();

        List<CartItem> cartItems = cartRepository.findByUserEmail(userEmail);

        for(CartItem item : cartItems){
            if(item.getProductId().equals(productId)){
                item.setQuantity(item.getQuantity()+1);
                cartRepository.save(item);

                return "Cart Updated";
            }
        }

        CartItem item = new CartItem();

        item.setUserEmail(userEmail);

        item.setProductId(product.getId());

        item.setProductName(product.getName());

        item.setPrice(product.getPrice());

        item.setQuantity(1);

        item.setImageUrl(product.getImageUrl());

        cartRepository.save(item);

        return "Added To Cart";
    }

    public List<CartItem> getCart(
            String userEmail
    ) {

        return cartRepository.findByUserEmail(
                userEmail
        );
    }
    public void updateQuantity(

            Long id,

            int quantity

    ) {

        CartItem item =
                cartRepository.findById(id)
                        .orElseThrow();

        if (quantity <= 0) {

            cartRepository.delete(item);

            return;
        }

        item.setQuantity(quantity);

        cartRepository.save(item);
    }

    public void removeFromCart(Long id) {

        cartRepository.deleteById(id);
    }
}
