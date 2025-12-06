// src/app.js
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import orderRoutes from './routes/orderRoutes.js';
import paymentRoutes from './routes/paymentRoutes.js';
import authRoutes from './routes/authRoutes.js';
import { auth } from './middlewares/authMiddleware.js';
import { errorHandler } from './middlewares/errorHandler.js';
import dotenv from 'dotenv';

dotenv.config();

const app = express();

// Security Middlewares
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('combined'));

// Rate limiting (prevents DDOS)
app.use(
  rateLimit({
    windowMs: 1 * 60 * 1000, // 1 minute
    max: 100, // 100 requests per minute
  })
);

// Health check
app.get('/', (req, res) => {
  res.json({
    status: 'success',
    message: '🚀 Payment Gateway API is running',
    version: '1.0.0',
    endpoints: {
      auth: '/auth (register, login, me)',
      orders: '/orders (protected)',
      payments: '/payments (protected)'
    }
  });
});

// Public Routes
app.use('/auth', authRoutes);

// Protected Routes (require authentication)
app.use('/orders', auth, orderRoutes);
app.use('/payments', auth, paymentRoutes);

// Global error handler
app.use(errorHandler);

export default app;
