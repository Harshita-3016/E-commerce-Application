const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Import Routes
const productsRoute = require('./routes/productRoutes');
const cartRoute = require('./routes/cartRoutes');

// Use Routes
app.use('/products', productsRoute);
app.use('/cart', cartRoute);

// Database Connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log('MongoDB Connected to ' + process.env.MONGO_URI);
  } catch (err) {
    console.error('Local MongoDB connect failed. Attempting to start in-memory database...');
    try {
      const { MongoMemoryServer } = require('mongodb-memory-server');
      const mongod = await MongoMemoryServer.create();
      const uri = mongod.getUri();
      await mongoose.connect(uri);
      console.log('MongoDB Memory Server Connected to ' + uri);
    } catch (memErr) {
      console.error('Could not connect to any MongoDB:', memErr);
    }
  }

  // Seed Database
  try {
    const Product = require('./models/Product');
    const count = await Product.countDocuments();
    if (count === 0) {
      const sampleProducts = [
        {
          name: 'Wireless Headphones',
          price: 99.99,
          description: 'High-quality wireless headphones with noise cancellation.',
          image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60'
        },
        {
          name: 'Smart Watch',
          price: 199.99,
          description: 'Track your fitness and stay connected.',
          image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&auto=format&fit=crop&q=60'
        },
        {
          name: 'Laptop Backpack',
          price: 49.99,
          description: 'Durable, water-resistant backpack.',
          image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&auto=format&fit=crop&q=60'
        },
        {
          name: 'Mechanical Keyboard',
          price: 129.99,
          description: 'Responsive mechanical switches.',
          image: 'https://images.unsplash.com/photo-1587829741301-dc798b91add1?w=500&auto=format&fit=crop&q=60'
        }
      ];
      await Product.insertMany(sampleProducts);
      console.log('Database seeded with initial products');
    }
  } catch (seedErr) {
    console.error("Seeding error:", seedErr);
  }
};

connectDB();

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    message: err.message || 'Something went wrong!',
    error: process.env.NODE_ENV === 'production' ? {} : err
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
