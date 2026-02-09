const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');

// Middleware to get or create a cart (Singleton for simplicity)
const getCart = async (req, res, next) => {
    let cart = await Cart.findOne();  // In a real app, find by user ID/session
    if (!cart) {
        cart = new Cart();
        await cart.save();
    }
    req.cart = cart;
    next();
};

// GET Cart items
router.get('/', getCart, async (req, res, next) => {
    try {
        const populatedCart = await Cart.findById(req.cart._id).populate('items.productId');
        res.json(populatedCart.items);
    } catch (err) {
        next(err);
    }
});

// POST /cart - Add or update item quantity
router.post('/', getCart, async (req, res, next) => {
    const { productId, quantity } = req.body;

    if (!productId || quantity === undefined) {
        return res.status(400).json({ message: 'Product ID and quantity are required' });
    }

    try {
        const itemIndex = req.cart.items.findIndex(item => item.productId.toString() === productId);

        if (itemIndex > -1) {
            // Update quantity
            if (quantity <= 0) {
                req.cart.items.splice(itemIndex, 1);
            } else {
                req.cart.items[itemIndex].quantity = quantity;
            }
        } else if (quantity > 0) {
            // Add new item
            req.cart.items.push({ productId, quantity });
        }

        await req.cart.save();
        const populatedCart = await Cart.findById(req.cart._id).populate('items.productId');
        res.json(populatedCart.items);
    } catch (err) {
        next(err);
    }
});

// DELETE /cart/:productId - Remove item
router.delete('/:productId', getCart, async (req, res, next) => {
    try {
        const { productId } = req.params;
        req.cart.items = req.cart.items.filter(item => item.productId.toString() !== productId);

        await req.cart.save();
        const populatedCart = await Cart.findById(req.cart._id).populate('items.productId');
        res.json(populatedCart.items);
    } catch (err) {
        next(err);
    }
});

module.exports = router;
