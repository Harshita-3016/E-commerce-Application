# Naksh Frontend

This directory contains the React frontend for the Naksh E-Commerce application, built with [Vite](https://vitejs.dev/).

## Table of Contents
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Scripts](#scripts)
- [Dependencies](#dependencies)

## Getting Started

### Prerequisites
- Node.js (v14 or higher recommended)
- npm or yarn

### Installation
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally
To start the development server:
```bash
npm run dev
```
The application will be available at `http://localhost:5173` (default Vite port).

### Building for Production
To build the application for production:
```bash
npm run build
```
The build artifacts will be stored in the `dist/` directory.

To preview the production build locally:
```bash
npm run preview
```

### Docker Setup
For instructions on running the application with Docker (including Nginx configuration), please refer to the [root README](../README.md).

## Project Structure

```
frontend/
├── public/              # Static assets
├── src/
│   ├── components/      # Reusable UI components
│   ├── context/         # React Context (e.g., CartContext)
│   ├── pages/           # Page components (Home, Cart, etc.)
│   ├── App.jsx          # Main application component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── .eslintrc.cjs        # ESLint configuration
├── index.html           # HTML entry point
├── vite.config.js       # Vite configuration
└── package.json         # Project dependencies and scripts
```

## Scripts

- `npm run dev`: Starts the development server with Hot Module Replacement (HMR).
- `npm run build`: Compiles the application for production.
- `npm run lint`: Runs ESLint to check for code quality issues.
- `npm run preview`: Previews the built production application locally.

## Dependencies

- **React**: UI library
- **React Router DOM**: Client-side routing
- **Vite**: Build tool and development server
