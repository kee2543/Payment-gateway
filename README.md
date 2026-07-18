# 💳 Payment Gateway - Complete Project

A full-stack payment gateway system with **OAuth authentication**, **Razorpay integration**, and **microservices architecture**.

---

## 🏗️ Architecture

```
┌─────────────┐
│   Client    │ (React + Vite)
│  Port 5173  │
└──────┬──────┘
       │
┌──────▼──────────┐
│  API Gateway    │ (Express + OAuth)
│   Port 5000     │
└────┬────────┬───┘
     │        │
┌────▼─────┐ ┌▼──────────┐
│  Order   │ │  Payment  │
│ Service  │ │  Service  │
│ Port 3001│ │ Port 3002 │
└────┬─────┘ └─────┬─────┘
     │             │
     └──────┬──────┘
        ┌───▼────┐
        │ MongoDB│
        │ 27017  │
        └────────┘
```

---

## ✨ Features

### 🔐 Security
- **OAuth 2.0** authentication with JWT tokens
- **Password hashing** with bcrypt
- **Signature verification** for payments
- **Rate limiting** (100 req/min)
- **CORS & Helmet** security

### 💳 Payment
- **Razorpay integration**
- Order creation
- Payment verification
- Webhook handling
- Real-time status updates

### 🎨 Frontend
- Modern React UI
- User registration & login
- Payment interface
- Responsive design

---

## 🚀 Quick Start

### Prerequisites
- Node.js v18+
- MongoDB running on localhost:27017
- Razorpay account (test mode)

### 1. Install Dependencies

```bash
# API Gateway
cd api-gateway
npm install

# Order Service
cd ../order-service
npm install

# Payment Service
cd ../payment-service
npm install

# Client
cd ../client
npm install
```

### 2. Configure Environment Variables

**api-gateway/.env**
```env
PORT=5000
ORDER_SERVICE_URL=http://localhost:3001
PAYMENT_SERVICE_URL=http://localhost:3002
MONGODB_URI=mongodb://localhost:27017/payment-gateway
JWT_SECRET=your-super-secret-jwt-key-change-this
JWT_EXPIRES_IN=7d
```

**order-service/.env**
```env
PORT=3001
MONGODB_URI=mongodb://localhost:27017/payment-orders
RAZORPAY_KEY_ID=rzp_test_your_key_id
RAZORPAY_KEY_SECRET=your_key_secret
```

**payment-service/.env**
```env
PORT=3002
MONGODB_URI=mongodb://localhost:27017/payment-payments
RAZORPAY_KEY_SECRET=your_key_secret
RAZORPAY_WEBHOOK_SECRET=your_webhook_secret
```

**Update client/src/pages/Payment.jsx**
```javascript
const RAZORPAY_KEY_ID = 'rzp_test_your_key_id';
```

### 3. Start All Services

Open **4 terminals**:

```bash
# Terminal 1 - API Gateway
cd api-gateway
npm start

# Terminal 2 - Order Service
cd order-service
npm start

# Terminal 3 - Payment Service
cd payment-service
npm start

# Terminal 4 - Client
cd client
npm run dev
```

### 4. Access Application

Open browser: **http://localhost:5173**

---

## 📋 API Endpoints

### Authentication (Public)
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `GET /auth/me` - Get user profile (requires token)

### Orders (Protected - Requires JWT)
- `POST /orders/create` - Create new order
- `GET /orders/:orderId` - Get order details
- `PATCH /orders/:orderId/status` - Update order status

### Payments (Protected - Requires JWT)
- `POST /payments/verify` - Verify payment signature
- `GET /payments/:paymentId` - Get payment details
- `POST /payments/webhook` - Razorpay webhook

---

## 🧪 Testing the Complete Flow

### 1. Register a User

```bash
curl -X POST http://localhost:5000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123",
    "name": "Test User",
    "phone": "9876543210"
  }'
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "token": "eyJhbGc...",
    "user": { ... }
  }
}
```

### 2. Create an Order

```bash
curl -X POST http://localhost:5000/orders/create \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "amount": 500,
    "currency": "INR",
    "customerName": "Test User",
    "customerEmail": "test@example.com"
  }'
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "orderId": "...",
    "razorpayOrderId": "order_...",
    "amount": 50000,
    "currency": "INR"
  }
}
```

### 3. Use Frontend

1. Go to http://localhost:5173
2. Register/Login
3. Click "Make a Payment"
4. Enter amount
5. Complete payment in Razorpay modal
6. Payment verified automatically!

---

## 🔑 Get Razorpay Keys

1. Go to https://dashboard.razorpay.com
2. Sign up for free account
3. Enable **Test Mode**
4. Go to Settings → API Keys
5. Generate Test Keys
6. Copy and paste in `.env` files

---

## 🧾 Test Cards (Razorpay Test Mode)

**Success:**
- Card: `4111 1111 1111 1111`
- Expiry: Any future date
- CVV: Any 3 digits

**Failure:**
- Card: `4000 0000 0000 0002`

---

## 📂 Project Structure

```
payment-gateway/
├── api-gateway/          # Main gateway with OAuth
│   ├── src/
│   │   ├── routes/       # orderRoutes, paymentRoutes, authRoutes
│   │   ├── middlewares/  # auth, errorHandler
│   │   ├── models/       # User model
│   │   ├── config/       # Database connection
│   │   └── utils/        # Service client
│   ├── package.json
│   └── .env
│
├── order-service/        # Order management
│   ├── src/
│   │   ├── controllers/  # Order logic
│   │   ├── models/       # Order model
│   │   ├── services/     # Razorpay service
│   │   └── routes/
│   └── .env
│
├── payment-service/      # Payment verification
│   ├── src/
│   │   ├── controllers/  # Verify & webhook
│   │   ├── models/       # Payment model
│   │   ├── services/     # Signature verification
│   │   └── routes/
│   └── .env
│
└── client/              # React frontend
    ├── src/
    │   ├── pages/       # Login, Register, Home, Payment
    │   ├── App.jsx
    │   └── index.css
    ├── index.html
    └── vite.config.js
```

---

## 🔒 Security Features

1. **JWT Authentication**
   - Tokens expire after 7 days
   - Secure signature with secret key

2. **Password Security**
   - Bcrypt hashing (10 rounds)
   - Never stored in plain text

3. **Payment Verification**
   - HMAC SHA256 signature check
   - Webhook signature validation

4. **API Protection**
   - Rate limiting
   - CORS configuration
   - Helmet security headers

---

## 🐛 Troubleshooting

### MongoDB Connection Error
```bash
# Make sure MongoDB is running
mongod --version
# Or start MongoDB service
```

### Port Already in Use
```bash
# Find and kill process
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti :5000 | xargs kill -9
```

### Client Install Issues
```bash
cd client
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

### Razorpay Integration Not Working
1. Check if Razorpay script is loaded in index.html
2. Verify RAZORPAY_KEY_ID in Payment.jsx
3. Ensure test mode is enabled
4. Check browser console for errors

---

## 📊 Database Collections

### payment-gateway (API Gateway)
- `users` - User accounts with hashed passwords

### payment-orders (Order Service)
- `orders` - Order details with Razorpay IDs

### payment-payments (Payment Service)
- `payments` - Payment records with verification status

---

## 🎯 Features Implemented

✅ Microservices architecture  
✅ OAuth 2.0 authentication  
✅ JWT token-based auth  
✅ User registration & login  
✅ Password hashing  
✅ Order creation with Razorpay  
✅ Payment verification  
✅ Webhook handling  
✅ React frontend  
✅ Responsive UI  
✅ Error handling  
✅ Rate limiting  
✅ Security headers  

---

## 📝 Notes

- All services must be running simultaneously
- MongoDB must be started before services
- Use test mode keys from Razorpay
- Frontend uses proxy to avoid CORS issues
- Tokens are stored in localStorage
- All passwords are hashed before storage

---

## 🚀 Deployment

### Recommended Stack
- **Frontend:** Vercel/Netlify
- **Backend:** AWS EC2/Heroku/Railway
- **Database:** MongoDB Atlas
- **Environment:** Use production Razorpay keys

### 🐳 Docker Deployment

The project includes a multi-stage Dockerfile that can be used to build and run any of the services.

**1. Build the images:**
```bash
docker build --build-arg SERVICE=api-gateway -t payment-gateway-api .
docker build --build-arg SERVICE=order-service -t payment-gateway-order .
docker build --build-arg SERVICE=payment-service -t payment-gateway-payment .
docker build --build-arg SERVICE=client -t payment-gateway-client .
```

**2. Run the services:**
Make sure you have your `.env` files created for each service before running.
```bash
# API Gateway
docker run --rm -p 5000:5000 --env-file api-gateway/.env payment-gateway-api

# Order Service
docker run --rm -p 3001:3001 --env-file order-service/.env payment-gateway-order

# Payment Service
docker run --rm -p 3002:3002 --env-file payment-service/.env payment-gateway-payment

# Client
docker run --rm -p 5173:5173 --env-file client/.env payment-gateway-client
```

---

## 📧 Support

For issues or questions:
- Check the troubleshooting section
- Review Razorpay documentation
- Ensure all environment variables are set correctly

---

## 🎉 You're All Set!

Your complete payment gateway with OAuth authentication is ready!

**Start all services and visit http://localhost:5173**
