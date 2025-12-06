import express from 'express';
import cors from 'cors';
import orderRoutes from './routes/orderRoutes.js';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/', (req, res) => {
  res.json({
    status: 'success',
    message: '📦 Order Service is running',
    version: '1.0.0'
  });
});

// Routes
app.use('/orders', orderRoutes);

// Error handler
app.use((err, req, res, next) => {
  console.error('❌ Order Service Error:', err.message);
  res.status(500).json({
    status: 'error',
    message: err.message || 'Internal Server Error'
  });
});

export default app;
