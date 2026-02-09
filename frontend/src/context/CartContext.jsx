import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => {
    return useContext(CartContext);
};

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([]);
    // Use environment variable for API URL or fallback to localhost
    const API_URL = 'http://localhost:5000/cart';

    useEffect(() => {
        fetchCart();
    }, []);

    const fetchCart = async () => {
        try {
            const response = await fetch(API_URL);
            const data = await response.json();
            setCart(data);
        } catch (error) {
            console.error('Error fetching cart:', error);
        }
    };

    const addToCart = async (product) => {
        try {
            // Check if item exists in cart to increment quantity
            const existingItem = cart.find((item) => item.productId._id === product._id);
            const quantity = existingItem ? existingItem.quantity + 1 : 1;

            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ productId: product._id, quantity }),
            });

            if (response.ok) {
                const updatedCart = await response.json();
                setCart(updatedCart);
            }
        } catch (error) {
            console.error('Error adding to cart:', error);
        }
    };

    const removeFromCart = async (productId) => {
        try {
            const response = await fetch(`${API_URL}/${productId}`, {
                method: 'DELETE',
            });

            if (response.ok) {
                const updatedCart = await response.json();
                setCart(updatedCart);
            }
        } catch (error) {
            console.error('Error removing from cart:', error);
        }
    };

    const updateQuantity = async (productId, quantity) => {
        if (quantity < 1) {
            return removeFromCart(productId);
        }
        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ productId, quantity }),
            });

            if (response.ok) {
                const updatedCart = await response.json();
                setCart(updatedCart);
            }
        } catch (error) {
            console.error('Error updating quantity:', error);
        }
    };

    const clearCart = () => {
        setCart([]);
        // Ideally call backend to clear
    };

    return (
        <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};
