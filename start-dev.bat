@echo off
echo Starting Naksh E-Commerce Application...

echo Starting Backend Server on port 5000...
start "Naksh Backend" cmd /k "cd backend && npm run dev"

echo Starting Frontend Server...
start "Naksh Frontend" cmd /k "cd frontend && npm run dev"

echo All services started! Please check the opened terminal windows for logs.
echo Frontend will be available at http://localhost:5173
echo Backend API will be available at http://localhost:5000
pause
