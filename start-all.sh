#!/bin/bash

echo "🚀 Starting Payment Gateway Services..."
echo ""

# Check if MongoDB is running
echo "Checking MongoDB..."
if ! pgrep -x "mongod" > /dev/null; then
    echo "⚠️  MongoDB is not running. Please start MongoDB first."
    exit 1
fi
echo "✅ MongoDB is running"
echo ""

# Start API Gateway
echo "Starting API Gateway (Port 5000)..."
cd api-gateway
npm start &
API_PID=$!
cd ..

sleep 2

# Start Order Service
echo "Starting Order Service (Port 3001)..."
cd order-service
npm start &
ORDER_PID=$!
cd ..

sleep 2

# Start Payment Service
echo "Starting Payment Service (Port 3002)..."
cd payment-service
npm start &
PAYMENT_PID=$!
cd ..

sleep 2

# Start Client
echo "Starting Client (Port 5173)..."
cd client
npm run dev &
CLIENT_PID=$!
cd ..

echo ""
echo "✅ All services started!"
echo ""
echo "📊 Service Status:"
echo "   API Gateway:     http://localhost:5000"
echo "   Order Service:   http://localhost:3001"
echo "   Payment Service: http://localhost:3002"
echo "   Client:          http://localhost:5173"
echo ""
echo "🌐 Open your browser to: http://localhost:5173"
echo ""
echo "Press Ctrl+C to stop all services"

# Wait for Ctrl+C
trap "kill $API_PID $ORDER_PID $PAYMENT_PID $CLIENT_PID; exit" SIGINT
wait
