const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// GET all products
router.get('/', async (req, res, next) => {
    try {
        const products = await Product.find();
        res.json(products);
    } catch (err) {
        next(err);
    }
});

// Seed products (helper route)
router.post('/seed', async (req, res, next) => {
    try {
        const sampleProducts = [
            { name: 'Product 1', price: 100, description: 'Description 1', image: 'https://placehold.co/150' },
            { name: 'Product 2', price: 200, description: 'Description 2', image: 'https://placehold.co/150' },
            { name: 'Product 3', price: 300, description: 'Description 3', image: 'https://placehold.co/150' },
        ];
        await Product.deleteMany({});
        const createdProducts = await Product.insertMany(sampleProducts);
        res.json(createdProducts);
    } catch (err) {
        next(err);
    }
});

module.exports = router;
