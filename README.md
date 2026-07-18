# 💳 Payment Gateway - Complete Project

A full-stack, microservices-based payment gateway system featuring **OAuth Authentication** and **Razorpay Integration**.

---

## 🏗️ Architecture

The system is built on a modern microservices architecture, ensuring scalability and separation of concerns.

```text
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

## ✨ Key Features

- **🔐 Robust Security**: OAuth 2.0 with JWT tokens, bcrypt password hashing, rate limiting, and Helmet/CORS protection.
- **💳 Seamless Payments**: End-to-end Razorpay integration including order creation, signature verification, and webhooks.
- **🎨 Modern Frontend**: A responsive, Vite-powered React UI for user registration, login, and payments.
- **🧩 Microservices**: Independent API Gateway, Order, and Payment services.

---

## 🚀 Quick Start

You can run this project easily using **Docker Compose (Recommended)** or manually set it up on your local machine.

### Prerequisites (For Both Methods)
You will need a Razorpay account in **Test Mode**.
1. Go to the [Razorpay Dashboard](https://dashboard.razorpay.com).
2. Enable **Test Mode**.
3. Navigate to **Settings → API Keys** and generate your Test Keys.

### 📝 Step 1: Configure Environment Variables

Create `.env` files for each service based on these templates:

**`api-gateway/.env`**
```env
PORT=5000
ORDER_SERVICE_URL=http://order-service:3001   # Change to http://localhost:3001 if running manually
PAYMENT_SERVICE_URL=http://payment-service:3002 # Change to http://localhost:3002 if running manually
MONGODB_URI=mongodb://mongodb:27017/payment-gateway # Change to mongodb://localhost:27017/... if running manually
JWT_SECRET=your-super-secret-jwt-key-change-this
JWT_EXPIRES_IN=7d
```

**`order-service/.env`**
```env
PORT=3001
MONGODB_URI=mongodb://mongodb:27017/payment-orders # Change to localhost if running manually
RAZORPAY_KEY_ID=rzp_test_your_key_id
RAZORPAY_KEY_SECRET=your_key_secret
```

**`payment-service/.env`**
```env
PORT=3002
MONGODB_URI=mongodb://mongodb:27017/payment-payments # Change to localhost if running manually
RAZORPAY_KEY_SECRET=your_key_secret
RAZORPAY_WEBHOOK_SECRET=your_webhook_secret
```

**Update `client/src/pages/Payment.jsx`**
```javascript
const RAZORPAY_KEY_ID = 'rzp_test_your_key_id'; // Insert your key here
```

### 🐳 Step 2: Run with Docker Compose (Recommended)

Make sure you have Docker installed. This will automatically spin up MongoDB and all 4 services.

```bash
docker-compose up --build
```

That's it! The app is now running at **http://localhost:5173**.

---

### 💻 Alternative: Run Manually (Local Setup)

If you prefer not to use Docker, ensure you have **Node.js v18+** and a local **MongoDB** instance running on port 27017.

1. **Install dependencies** in all 4 folders (`api-gateway`, `order-service`, `payment-service`, `client`) by running `npm install` in each.
2. **Ensure your `.env` URLs point to `localhost`** instead of the Docker service names (see comments in Step 1).
3. **Start each service** in a separate terminal:
   - API Gateway: `cd api-gateway && npm start`
   - Order Service: `cd order-service && npm start`
   - Payment Service: `cd payment-service && npm start`
   - Client: `cd client && npm run dev`

---

## 🧪 Testing the Complete Flow

1. Open your browser and go to **http://localhost:5173**.
2. **Register/Login** to create an account and receive a JWT token.
3. Click **"Make a Payment"** and enter an amount.
4. Complete the payment in the Razorpay modal using these **Test Cards**:
   - **Success Card**: `4111 1111 1111 1111` (Any future expiry date, any 3-digit CVV)
   - **Failure Card**: `4000 0000 0000 0002`
5. The payment will be verified automatically in the background!

---

## 📋 API Endpoints Overview

| Service | Endpoint | Method | Description | Auth Required |
|---------|----------|--------|-------------|---------------|
| **Auth** | `/auth/register` | `POST` | Register a new user | No |
| **Auth** | `/auth/login` | `POST` | Login user | No |
| **Auth** | `/auth/me` | `GET` | Get user profile | Yes |
| **Order** | `/orders/create` | `POST` | Create a new order | Yes |
| **Order** | `/orders/:orderId` | `GET` | Get order details | Yes |
| **Payment**| `/payments/verify` | `POST` | Verify payment signature | Yes |
| **Payment**| `/payments/webhook`| `POST` | Razorpay webhook receiver | No |

---

## 📂 Project Structure

```text
payment-gateway/
├── api-gateway/          # Main gateway handling routing and OAuth
├── order-service/        # Manages order creation with Razorpay
├── payment-service/      # Handles payment verification and webhooks
├── client/               # React (Vite) frontend application
├── Dockerfile            # Multi-stage Dockerfile for all services
└── docker-compose.yml    # Orchestrates the entire stack
```

---

## 🐛 Troubleshooting

- **MongoDB Connection Error**: Ensure MongoDB is running locally (if not using Docker), or check your `.env` connection strings.
- **Port Already in Use**: If ports 5000, 3001, 3002, or 5173 are taken, find and kill the conflicting process (e.g., `lsof -ti :5000 | xargs kill -9` on Mac/Linux).
- **Razorpay Integration Not Working**: Verify your `RAZORPAY_KEY_ID` in `Payment.jsx` and ensure your test mode keys are correctly placed in the `.env` files.

---

## 🎉 You're All Set!

Your complete payment gateway with OAuth authentication is ready. Start building and customizing!
