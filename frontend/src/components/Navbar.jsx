import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = () => {
    const { cart } = useCart();

    const totalItems = cart.reduce((count, item) => count + item.quantity, 0);

    return (
        <nav className="navbar">
            <Link to="/" className="logo">MyShop</Link>
            <div className="nav-links">
                <Link to="/">Products</Link>
                <Link to="/cart" className="cart-link">
                    Cart <span className="cart-count">{totalItems}</span>
                </Link>
            </div>
        </nav>
    );
};

export default Navbar;
