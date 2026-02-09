# Naksh E-Commerce Module

A full-stack mini e-commerce application built with React, Node.js, Express, and MongoDB, fully dockerized.

## Features

### Frontend (React + Vite)
- **Product Listing**: View a list of products fetched from the backend.
- **Cart Management**: Add items, update quantities, and remove items.
- **State Management**: Uses React Context API for global cart state.
- **Responsive Design**: Mobile-friendly layout using Vanilla CSS (Grid & Flexbox).

### Backend (Node.js + Express)
- **RESTful API**: Endpoints for products and cart management.
- **Database**: MongoDB for persistent data storage.
- **Containerization**: Docker support for easy deployment.

## Project Structure

```
naksh/
├── backend/                 # Express Server & API
│   ├── models/              # Mongoose Models (Product, Cart)
│   ├── routes/              # API Routes
│   ├── index.js             # Server Entry Point
│   └── Dockerfile           # Backend Container Config
├── frontend/                # React Client
│   ├── src/
│   │   ├── components/      # Reusable UI Components
│   │   ├── context/         # Cart Context Provider
│   │   ├── pages/           # Page Components (Home, Cart)
│   │   └── index.css        # Global Styles
│   ├── Dockerfile           # Frontend Container Config
│   └── nginx.conf           # Nginx Config for Serving Frontend
└── docker-compose.yml       # Orchestration for Frontend, Backend, & MongoDB
```

## Getting Started

### Prerequisites

- [Docker](https://www.docker.com/products/docker-desktop) and Docker Compose installed.

### Running the Project (Mandatory)

1. Open a terminal in the project root directory (`naksh`).
2. Run the following command:

   ```bash
   docker-compose up
   ```
   *(Or `docker-compose up --build` to force a rebuild)*

3. Access the application:
   - **Frontend**: [http://localhost:3000](http://localhost:3000)
   - **Backend API**: [http://localhost:5000](http://localhost:5000)

### Running Manually with Batch Script (Windows)

If you don't have Docker installed or just want to run locally quickly:

1.  **Ensure MongoDB is installed and running** on your machine.
    -   You can verify this by running `mongo --version` or checking if the service is active.
2.  Double-click the `start-dev.bat` file in the project root.
    -   This will open two terminal windows: one for the backend and one for the frontend.
3.  Access the application:
    -   **Frontend**: [http://localhost:5173](http://localhost:5173)
    -   **Backend API**: [http://localhost:5000](http://localhost:5000)

### Manual Setup (Without Docker or Batch Script)

**Backend:**
1. Navigate to `backend` directory: `cd backend`
2. Install dependencies: `npm install`
3. Create `.env` file with `MONGO_URI` (local mongo instance required).
4. Start server: `npm run dev`

**Frontend:**
1. Navigate to `frontend` directory: `cd frontend`
2. Install dependencies: `npm install`
3. Start dev server: `npm run dev`

## API Endpoints

- `GET /products`: Fetch all products
- `GET /cart`: Fetch current cart
- `POST /cart`: Add item or update quantity `{ productId, quantity }`
- `DELETE /cart/:id`: Remove item from cart
