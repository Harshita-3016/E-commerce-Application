import React from 'react';
import { useCart } from '../context/CartContext';

const Cart = () => {
    const { cart, removeFromCart, updateQuantity } = useCart();

    const calculateTotal = () => {
        return cart.reduce((total, item) => {
            // Ensure productId is populated
            if (item.productId && item.productId.price) {
                return total + item.productId.price * item.quantity;
            }
            return total;
        }, 0);
    };

    return (
        <div className="cart-page">
            <h2>Shopping Cart</h2>
            {cart.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <div className="cart-container">
                    {cart.map((item) => (
                        <div key={item._id || item.productId._id} className="cart-item">
                            {item.productId ? (
                                <>
                                    <img
                                        src={item.productId.image}
                                        alt={item.productId.name}
                                        className="cart-item-image"
                                    />
                                    <div className="item-details">
                                        <h4>{item.productId.name}</h4>
                                        <p>${item.productId.price}</p>
                                    </div>
                                    <div className="quantity-controls">
                                        <button onClick={() => updateQuantity(item.productId._id, item.quantity - 1)}>-</button>
                                        <span>{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.productId._id, item.quantity + 1)}>+</button>
                                    </div>
                                    <button
                                        className="remove-btn"
                                        onClick={() => removeFromCart(item.productId._id)}
                                    >
                                        Remove
                                    </button>
                                </>
                            ) : (
                                <p>Product not found</p>
                            )}
                        </div>
                    ))}
                    <div className="cart-total">
                        <h3>Total: ${calculateTotal().toFixed(2)}</h3>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;
