# Payment Gateway - Setup Checklist

## ✅ Before Starting

### 1. Prerequisites Installed
- [ ] Node.js v18+ installed
- [ ] MongoDB installed and running
- [ ] Git installed (optional)

### 2. Razorpay Account Setup
- [ ] Created Razorpay account at https://dashboard.razorpay.com
- [ ] Enabled Test Mode
- [ ] Generated Test API Keys
- [ ] Noted down:
  - `RAZORPAY_KEY_ID`: ___________________________
  - `RAZORPAY_KEY_SECRET`: ___________________________

### 3. Dependencies Installed
```bash
# Run in each directory:
cd api-gateway && npm install
cd ../order-service && npm install
cd ../payment-service && npm install
cd ../client && npm install
```

- [ ] API Gateway dependencies installed
- [ ] Order Service dependencies installed
- [ ] Payment Service dependencies installed
- [ ] Client dependencies installed

### 4. Environment Variables Configured

#### api-gateway/.env
- [ ] `PORT=5000`
- [ ] `ORDER_SERVICE_URL=http://localhost:3001`
- [ ] `PAYMENT_SERVICE_URL=http://localhost:3002`
- [ ] `MONGODB_URI=mongodb://localhost:27017/payment-gateway`
- [ ] `JWT_SECRET` (set unique value)
- [ ] `JWT_EXPIRES_IN=7d`

#### order-service/.env
- [ ] `PORT=3001`
- [ ] `MONGODB_URI=mongodb://localhost:27017/payment-orders`
- [ ] `RAZORPAY_KEY_ID` (your test key)
- [ ] `RAZORPAY_KEY_SECRET` (your test secret)

#### payment-service/.env
- [ ] `PORT=3002`
- [ ] `MONGODB_URI=mongodb://localhost:27017/payment-payments`
- [ ] `RAZORPAY_KEY_SECRET` (same as above)

#### client/src/pages/Payment.jsx
- [ ] Updated `RAZORPAY_KEY_ID` constant with your test key

### 5. MongoDB Running
```bash
# Check if MongoDB is running
mongod --version
# Or check service status
```
- [ ] MongoDB service is running

---

## 🚀 Starting the Application

### Option 1: Use Start Script (Windows)
```bash
# Double-click or run:
start-all.bat
```

### Option 2: Manual Start (4 Terminals)

Terminal 1 - API Gateway:
```bash
cd api-gateway
npm start
```
- [ ] API Gateway running on port 5000

Terminal 2 - Order Service:
```bash
cd order-service
npm start
```
- [ ] Order Service running on port 3001

Terminal 3 - Payment Service:
```bash
cd payment-service
npm start
```
- [ ] Payment Service running on port 3002

Terminal 4 - Client:
```bash
cd client
npm run dev
```
- [ ] Client running on port 5173

---

## 🧪 Testing

### 1. Access Application
- [ ] Open http://localhost:5173 in browser

### 2. Register & Login
- [ ] Register a new account
- [ ] Login with credentials
- [ ] Token stored in localStorage

### 3. Test Payment Flow
- [ ] Navigate to payment page
- [ ] Enter amount (e.g., 500)
- [ ] Click "Pay" button
- [ ] Razorpay modal opens
- [ ] Use test card: `4111 1111 1111 1111`
- [ ] Complete payment
- [ ] See success message

### 4. Verify Backend
```bash
# Check order was created
curl http://localhost:3001/orders/ORDER_ID

# Check payment was verified
curl http://localhost:3002/payments/PAYMENT_ID
```

---

## 🐛 Common Issues

### Port Already in Use
```bash
# Find process using port
netstat -ano | findstr :5000
# Kill the process
taskkill /PID <PID> /F
```

### MongoDB Not Running
```bash
# Start MongoDB service (Windows)
net start MongoDB

# Or run mongod manually
mongod --dbpath C:\data\db
```

### Cannot Connect to Services
- [ ] Check all 4 services are running
- [ ] Verify ports in .env files
- [ ] Check firewall settings

### Razorpay Not Loading
- [ ] Check Razorpay script in index.html
- [ ] Verify RAZORPAY_KEY_ID is correct
- [ ] Ensure test mode is enabled
- [ ] Check browser console for errors

---

## ✨ Success Indicators

You'll know everything is working when:
- ✅ All 4 services start without errors
- ✅ MongoDB connections show "✅ MongoDB connected"
- ✅ Client opens at http://localhost:5173
- ✅ You can register/login
- ✅ Razorpay modal opens on payment
- ✅ Payment completes successfully
- ✅ Success message displayed

---

## 📝 Notes

- Keep all 4 terminal windows open
- Don't close MongoDB
- Use test mode keys only
- Test cards won't charge real money
- Check console logs for debugging

---

## 🎉 Ready to Go!

Once all checkboxes are ticked, your payment gateway is fully operational!

Visit: **http://localhost:5173**
