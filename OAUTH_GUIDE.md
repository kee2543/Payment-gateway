# OAuth Payment Gateway - Test Guide

## 🔐 OAuth Authentication Flow

The payment gateway now uses **JWT (JSON Web Token)** based OAuth authentication.

---

## 📋 API Endpoints

### Public Endpoints (No Auth Required)
- `GET /` - Health check

### Authentication Endpoints
- `POST /auth/register` - Register new user
- `POST /auth/login` - Login user
- `GET /auth/me` - Get current user profile (requires token)

### Protected Endpoints (Require JWT Token)
- `POST /orders/create` - Create order
- `GET /orders/:orderId` - Get order details
- `POST /payments/verify` - Verify payment
- `POST /payments/webhook` - Payment webhook

---

## 🚀 How to Use

### Step 1: Register a New User

```bash
curl -X POST http://localhost:5000/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123",
    "name": "John Doe",
    "phone": "9876543210"
  }'
```

**Response:**
```json
{
  "status": "success",
  "message": "User registered successfully",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "email": "user@example.com",
      "name": "John Doe",
      "role": "user"
    }
  }
}
```

### Step 2: Login (if already registered)

```bash
curl -X POST http://localhost:5000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

**Response:**
```json
{
  "status": "success",
  "message": "Login successful",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": "507f1f77bcf86cd799439011",
      "email": "user@example.com",
      "name": "John Doe",
      "role": "user"
    }
  }
}
```

### Step 3: Use Token to Create Order

**Copy the token from registration/login response**

```bash
curl -X POST http://localhost:5000/orders/create \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -d '{
    "amount": 500,
    "currency": "INR",
    "customerName": "John Doe",
    "customerEmail": "user@example.com"
  }'
```

### Step 4: Get User Profile

```bash
curl -X GET http://localhost:5000/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 🔒 Security Features

1. **Password Hashing** - Passwords encrypted with bcrypt
2. **JWT Tokens** - Secure token-based authentication
3. **Token Expiration** - Tokens expire after 7 days
4. **Protected Routes** - Orders and payments require authentication
5. **Rate Limiting** - 100 requests per minute per IP
6. **Helmet** - Security headers
7. **CORS** - Cross-origin resource sharing

---

## 🧪 Testing Without Token (Should Fail)

```bash
curl -X POST http://localhost:5000/orders/create \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 500
  }'
```

**Response:**
```json
{
  "status": "error",
  "message": "No authentication token provided"
}
```

---

## 📝 Environment Variables

Update `api-gateway/.env`:

```env
PORT=5000

# Service URLs
ORDER_SERVICE_URL=http://localhost:3001
PAYMENT_SERVICE_URL=http://localhost:3002

# Database
MONGODB_URI=mongodb://localhost:27017/payment-gateway

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRES_IN=7d
```

---

## 🔑 Token Format

Tokens must be sent in the `Authorization` header:

```
Authorization: Bearer <your-jwt-token>
```

---

## 💡 Tips

1. **Save the token** after registration/login
2. **Include the token** in all protected API requests
3. **Tokens expire** after 7 days - login again to get a new one
4. **Keep JWT_SECRET secure** - change it in production

---

## ⚠️ Common Errors

**401 Unauthorized**
- No token provided
- Invalid token
- Expired token
- User account deactivated

**400 Bad Request**
- Missing required fields
- Invalid email format
- Password too short (min 6 chars)

**500 Internal Server Error**
- Database connection issue
- Server error
