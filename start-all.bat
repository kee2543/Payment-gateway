@echo off
echo 🚀 Starting Payment Gateway Services...
echo.

echo Starting API Gateway (Port 5000)...
start "API Gateway" cmd /k "cd api-gateway && npm start"
timeout /t 3 /nobreak > nul

echo Starting Order Service (Port 3001)...
start "Order Service" cmd /k "cd order-service && npm start"
timeout /t 3 /nobreak > nul

echo Starting Payment Service (Port 3002)...
start "Payment Service" cmd /k "cd payment-service && npm start"
timeout /t 3 /nobreak > nul

echo Starting Client (Port 5173)...
start "Client" cmd /k "cd client && npm run dev"

echo.
echo ✅ All services started in separate windows!
echo.
echo 📊 Service Status:
echo    API Gateway:     http://localhost:5000
echo    Order Service:   http://localhost:3001
echo    Payment Service: http://localhost:3002
echo    Client:          http://localhost:5173
echo.
echo 🌐 Open your browser to: http://localhost:5173
echo.
pause
