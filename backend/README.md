# Naksh Backend

This directory contains the Node.js and Express backend for the Naksh E-Commerce application. It provides the REST API for product management and cart operations.

## Table of Contents
- [Getting Started](#getting-started)
- [Environment Variables](#environment-variables)
- [API Endpoints](#api-endpoints)
- [Project Structure](#project-structure)

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (Local instance or Atlas URI)

### Installation
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally
1. Ensure your MongoDB instance is running or you have a valid connection URI.
   - **Note:** If a local MongoDB instance is not detected, the application will automatically fall back to using an **in-memory database**. This is great for quick testing but data will not persist after restart.
2. create a `.env` file in the `backend` directory (see [Environment Variables](#environment-variables)).
3. Start the server:
   ```bash
   # Production mode
   npm start
   
   # Development mode (with Nodemon for auto-restart)
   npm run dev
   ```
The server will start on port `5000` by default.

## Environment Variables

Create a `.env` file in the root of the `backend` directory with the following variables:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/naksh  # Or your MongoDB Atlas URI
NODE_ENV=development
```

## API Endpoints

### Products
- **GET /products**: Retrieve a list of all products.

### Cart
- **GET /cart**: Retrieve the current user's cart (Note: currently session-based or simplistic in-memory/db simulation depending on implementation).
- **POST /cart**: Add an item to the cart.
  - Body: `{ "productId": "...", "quantity": 1 }`
- **DELETE /cart/:id**: Remove a specific item from the cart by its ID.

## Project Structure

```
backend/
├── models/          # Mongoose schemas and models
├── routes/          # Express route definitions
├── index.js         # Entry point and server configuration
├── .env             # Environment variables (git-ignored)
└── package.json     # Project dependencies and scripts
```

## Database Seeding
On startup, the application checks if the database is empty. If so, it automatically seeds the `products` collection with sample data.
